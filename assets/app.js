/* WCAG Arena app: routing, quiz engine, leaderboard, library and bilingual UI. */
(function () {
  "use strict";

  const CFG = window.A11Y_CONFIG || {};
  const N = CFG.questionsPerRound || 10;
  const PTS = CFG.pointsPerCorrect || 10;
  const HAS_DB = !!(CFG.supabaseUrl && CFG.supabaseKey);
  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  Object.assign(STR.en, { newTab: "(opens in a new tab)", fixLabel: "How to fix it", correctMark: "Correct answer", yourMark: "Your answer", currentPlayer: "Playing as {name}.", backToQuiz: "Back to the quiz" });
  Object.assign(STR.ar, { newTab: "(يفتح في علامة تبويب جديدة)", fixLabel: "طريقة الإصلاح", correctMark: "الإجابة الصحيحة", yourMark: "إجابتك", currentPlayer: "تلعب باسم {name}.", backToQuiz: "العودة إلى الاختبار" });
  Object.assign(STR.en, {
    pickTitle: "Code challenge: choose a category",
    pickIntro: "WCAG is built on four principles, known as POUR: Perceivable, Operable, Understandable and Robust. Pick one to focus on, or mix all four. Each category has its own leaderboard.",
    principleN: "Principle {n}", catStats: "{q} questions · {s} success criteria", helpsMost: "Helps most",
    mixed: "All four principles", mixedText: "A balanced round with questions from Perceivable, Operable, Understandable and Robust.",
    chooseCat: "Choose a category", otherCat: "Choose another category", whoHelps: "Who this helps", allCats: "All categories",
    themeLight: "Light mode", themeDark: "Dark mode", themeOnLight: "Light mode on", themeOnDark: "Dark mode on",
    modeCodeText: "Read HTML and CSS snippets, grouped by the four POUR principles. Choose the accessible one, or name the success criterion a snippet fails."
  });
  Object.assign(STR.ar, {
    pickTitle: "تحدّي الشيفرة: اختر فئة",
    pickIntro: "تقوم WCAG على أربعة مبادئ تُعرف اختصارًا بـ POUR: قابل للإدراك، وقابل للتشغيل، وقابل للفهم، ومتين. اختر مبدأً للتركيز عليه أو امزج المبادئ الأربعة. لكل فئة لوحة متصدرين خاصة بها.",
    principleN: "المبدأ {n}", catStats: "{q} سؤالًا · {s} معيار نجاح", helpsMost: "يفيد خصوصًا",
    mixed: "المبادئ الأربعة معًا", mixedText: "جولة متوازنة بأسئلة من المبادئ الأربعة: قابل للإدراك، وقابل للتشغيل، وقابل للفهم، ومتين.",
    chooseCat: "اختر فئة", otherCat: "اختر فئة أخرى", whoHelps: "من يستفيد", allCats: "كل الفئات",
    themeLight: "الوضع الفاتح", themeDark: "الوضع الداكن", themeOnLight: "تم تفعيل الوضع الفاتح", themeOnDark: "تم تفعيل الوضع الداكن",
    modeCodeText: "اقرأ مقتطفات HTML وCSS مصنّفة حسب مبادئ POUR الأربعة. اختر المقتطف المتاح للجميع، أو حدّد معيار النجاح الذي يخفق فيه المقتطف."
  });

  Object.assign(STR.en, {
    pickTitleUI: "UI screens challenge: choose a category",
    pickIntroUI: "Compare screen designs, grouped by the four POUR principles: Perceivable, Operable, Understandable and Robust. Pick one to focus on, or mix all four. Each category has its own leaderboard.",
    modeUIText: "Compare screen designs, grouped by the four POUR principles, and pick the one that meets the success criterion."
  });
  Object.assign(STR.ar, {
    pickTitleUI: "تحدّي الواجهات: اختر فئة",
    pickIntroUI: "قارن تصاميم الشاشات مصنّفة حسب مبادئ POUR الأربعة: قابل للإدراك، وقابل للتشغيل، وقابل للفهم، ومتين. اختر مبدأً للتركيز عليه أو امزج المبادئ الأربعة. لكل فئة لوحة متصدرين خاصة بها.",
    modeUIText: "قارن تصاميم الشاشات المصنّفة حسب مبادئ POUR الأربعة، واختر التصميم الذي يحقق معيار النجاح."
  });

  /* Categories: mode "code" / "ui" mixes all four principles; "code-p", "ui-o" etc. use one principle. */
  const CAT_NUM = {};
  Object.keys(PRINCIPLES).forEach((n) => { CAT_NUM[PRINCIPLES[n].key] = n; });
  const modesFor = (kind) => [kind, ...Object.keys(CAT_NUM).map((k) => kind + "-" + k)];
  const CODE_MODES = modesFor("code");
  const UI_MODES = modesFor("ui");
  const MODES = [...CODE_MODES, ...UI_MODES];
  const isMode = (m) => MODES.includes(m);
  const isCode = (m) => CODE_MODES.includes(m);
  const isUI = (m) => UI_MODES.includes(m);
  const kindOf = (m) => (isUI(m) ? "ui" : "code");
  const poolOf = (m) => (isUI(m) ? UI_QUESTIONS : CODE_QUESTIONS);
  const catOf = (m) => { const x = /^(?:code|ui)-([a-z])$/.exec(m || ""); return x ? CAT_NUM[x[1]] || null : null; };

  /* ---------- storage (never throws) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  const state = {
    lang: store.get("wa.lang", (navigator.language || "en").toLowerCase().startsWith("ar") ? "ar" : "en"),
    player: store.get("wa.player", null),
    quiz: null,
    lastResult: null,
    lib: { mode: "all", principle: "all", level: "all", dis: "all", q: "" },
    firstRender: true
  };

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = (k, v = {}) => String((STR[state.lang] && STR[state.lang][k]) ?? STR.en[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");
  const L = (o) => (o ? o[state.lang] || o.en : "");
  const scName = (n) => `${n} ${L(SC[n])}`;
  const modeName = (m) => {
    const base = isUI(m) ? t("modeUI") : t("modeCode");
    const c = catOf(m);
    return c ? `${base} · ${L(PRINCIPLES[c])}` : base;
  };
  const fmtTime = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const fmtNum = (n) => new Intl.NumberFormat(state.lang === "ar" ? "ar-SA-u-nu-latn" : "en").format(n);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function announce(msg) { const el = $("#announcer"); el.textContent = ""; setTimeout(() => { el.textContent = msg; }, 60); }
  const extLink = (href, text) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(text)} <span class="sr-only">${esc(t("newTab"))}</span><span aria-hidden="true">↗</span></a>`;

  /* Syntax highlighting: tokenise raw code, escape each piece. */
  function hl(code) {
    const css = !code.trim().startsWith("<") && code.includes("{");
    const re = css
      ? /(\/\*[\s\S]*?\*\/)|("[^"\n]*")|([a-z-]+)(?=\s*:[^{;\n]*;)|(^[^\s{}][^{}\n]*?)(?=\s*\{)/gm
      : /(<!--[\s\S]*?-->)|("[^"\n]*")|(<\/?[a-zA-Z][\w-]*|\/?>)|([a-zA-Z_:@][\w:.-]*)(?==)/g;
    let out = "", last = 0, m;
    while ((m = re.exec(code))) {
      if (m[0] === "") { re.lastIndex++; continue; }
      out += esc(code.slice(last, m.index));
      const cls = m[1] ? "tok-com" : m[2] ? "tok-str" : css ? (m[3] ? "tok-attr" : "tok-tag") : (m[3] ? "tok-tag" : "tok-attr");
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    return out + esc(code.slice(last));
  }
  const codeBlock = (code) => `<span class="code">${hl(code)}</span>`;

  /* hideSc: for "name the criterion" questions before they are answered, don't give the answer away. */
  function chipsFor(q, hideSc) {
    const sc = SC[q.sc];
    const p = PRINCIPLES[q.sc[0]];
    let h = `<ul class="chips">${hideSc ? "" : `<li class="chip chip-sc">${esc(scName(q.sc))}</li><li class="chip">${esc(t("level", { l: sc.lvl }))}</li><li class="chip">${esc(L(p))}</li>`}`;
    if (sc.isNew && !hideSc) h += `<li class="chip chip-new">${esc(t("newBadge"))}</li>`;
    q.dis.forEach((d) => { h += `<li class="chip chip-dis">${esc(L(DISABILITIES[d]))}</li>`; });
    return h + "</ul>";
  }

  /* "Who this helps": the affected groups plus how this success criterion helps them. */
  function whoHelpsHTML(q, headingTag = "h3") {
    const sc = SC[q.sc];
    const groups = q.dis.map((d) => `<li class="chip chip-dis">${esc(L(DISABILITIES[d]))}</li>`).join("");
    return `<div class="helps">
      <${headingTag} class="helps-label">${esc(t("whoHelps"))}</${headingTag}>
      <ul class="chips">${groups}</ul>
      ${sc.help ? `<p>${esc(L(sc.help))}</p>` : ""}
    </div>`;
  }

  /* ---------- backend ---------- */
  async function rpc(fn, body) {
    const headers = { "Content-Type": "application/json", apikey: CFG.supabaseKey };
    if (CFG.supabaseKey.startsWith("eyJ")) headers.Authorization = "Bearer " + CFG.supabaseKey;
    const res = await fetch(CFG.supabaseUrl.replace(/\/$/, "") + "/rest/v1/rpc/" + fn, { method: "POST", headers, body: JSON.stringify(body) });
    const txt = await res.text();
    let data = null; try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
    if (!res.ok) throw new Error((data && (data.message || data.hint)) || res.statusText || "Request failed");
    return data;
  }
  const api = {
    async register(p) {
      if (!HAS_DB) return "local:" + p.email.toLowerCase();
      return rpc("register_player", { p_name: p.name, p_email: p.email, p_phone: p.phone });
    },
    async submit(r) {
      if (!HAS_DB) {
        const all = store.get("wa.scores", []);
        all.push({ pid: state.player.id, name: state.player.name, mode: r.mode, score: r.correct * PTS, ms: r.ms, at: Date.now() });
        store.set("wa.scores", all);
        return;
      }
      await rpc("submit_score", { p_player: state.player.id, p_mode: r.mode, p_correct: r.correct, p_total: r.total, p_duration_ms: r.ms });
    },
    async board(mode) {
      const me = state.player && state.player.id;
      if (HAS_DB) {
        const rows = await rpc("get_leaderboard", { p_mode: mode, p_me: me && !String(me).startsWith("local:") ? me : null, p_limit: 100 });
        return (rows || []).map((r) => ({ rank: r.rank, name: r.display_name, score: r.best_score, ms: r.best_time_ms, attempts: r.attempts, me: !!r.is_me }));
      }
      const all = store.get("wa.scores", []).filter((s) => s.mode === mode);
      const by = {};
      all.forEach((s) => {
        const b = by[s.pid] || (by[s.pid] = { name: s.name, score: -1, ms: 0, attempts: 0, me: s.pid === me });
        b.attempts++; b.name = s.name;
        if (s.score > b.score || (s.score === b.score && s.ms < b.ms)) { b.score = s.score; b.ms = s.ms; }
      });
      const rows = Object.values(by).sort((a, b) => b.score - a.score || a.ms - b.ms);
      rows.forEach((r, i) => { r.rank = i && rows[i - 1].score === r.score && rows[i - 1].ms === r.ms ? rows[i - 1].rank : i + 1; });
      return rows;
    }
  };

  /* ---------- chrome: language, nav, title ---------- */
  function applyChrome(route) {
    const html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $("#skip-link").textContent = t("skip");
    $("#main-nav").setAttribute("aria-label", state.lang === "ar" ? "التنقل الرئيسي" : "Main");
    updateThemeButton();
    const lb = $("#lang-btn");
    lb.textContent = t("langSwitch");
    lb.lang = t("langSwitchCode");
    document.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.dataset.nav === route) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const chip = $("#player-chip");
    if (state.player) {
      chip.innerHTML = `<span class="avatar" aria-hidden="true">${esc(state.player.name.trim().charAt(0).toUpperCase())}</span><span>${esc(t("hi", { name: state.player.name }))}</span>`;
    } else chip.innerHTML = `<span>${esc(t("join"))}</span>`;
    const demo = $("#demo-banner");
    demo.hidden = HAS_DB;
    if (!HAS_DB) demo.innerHTML = `<div class="wrap"><p>${esc(t("demo"))}</p></div>`;
    $("#footer-text").innerHTML = `${esc(t("footer"))} ${extLink("https://www.w3.org/TR/WCAG22/", "WCAG 2.2")}`;
  }
  const setTitle = (page) => { document.title = `${page} – ${t("siteName")}`; };

  function focusHeading() {
    if (state.firstRender) { state.firstRender = false; return; }
    const h = $("#main h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: false }); }
    window.scrollTo(0, 0);
  }

  /* ---------- router ---------- */
  function parse() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, query] = raw.split("?");
    const parts = path.split("/").filter(Boolean);
    return { parts, query: new URLSearchParams(query || "") };
  }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

  function render() {
    const { parts, query } = parse();
    const main = $("#main");
    const [p0, p1] = parts;
    if (!p0) { applyChrome("home"); viewHome(main); }
    else if (p0 === "library") { applyChrome("library"); viewLibrary(main); }
    else if (p0 === "leaderboard" && isMode(p1)) { applyChrome("leaderboard"); viewBoard(main, p1); }
    else if (p0 === "join") { applyChrome("join"); viewJoin(main, query.get("next")); }
    else if ((p0 === "code" || p0 === "ui") && !p1) { applyChrome(p0); viewPicker(main, p0); }
    else if (p0 === "play" && isMode(p1)) {
      if (!state.player) { go(`#/join?next=play/${p1}`); return; }
      applyChrome("play");
      if (!state.quiz || state.quiz.mode !== p1 || state.quiz.done) startQuiz(p1);
      viewQuestion(main);
    }
    else if (p0 === "result" && state.lastResult) { applyChrome("result"); viewResult(main); }
    else { applyChrome(""); setTitle(t("notFound")); main.innerHTML = `<h1>${esc(t("notFound"))}</h1><p><a href="#/">${esc(t("goHome"))}</a></p>`; }
    focusHeading();
  }

  /* ---------- views: home ---------- */
  function viewHome(main) {
    setTitle(t("pageHome"));
    const card = (mode, num, text, href, label) => `
      <article class="card mode-card">
        <span class="mode-num" aria-hidden="true">${num}</span>
        <h2>${esc(modeName(mode))}</h2>
        <p>${esc(text)}</p>
        <p class="meta">${esc(t("questionsInRound", { n: N }))}</p>
        <div class="btn-row">
          <a class="btn" href="${href || `#/play/${mode}`}">${esc(label || t("play", { mode: modeName(mode) }))}</a>
          <a class="btn btn-ghost" href="#/leaderboard/${mode}">${esc(t("viewBoard"))}<span class="sr-only">: ${esc(modeName(mode))}</span></a>
        </div>
      </article>`;
    main.innerHTML = `
      <section class="hero">
        <div>
          <p class="eyebrow">WCAG 2.2 · A / AA</p>
          <h1>${esc(t("heroTitle"))}</h1>
          <p class="lead">${esc(t("heroText", { pts: PTS }))}</p>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="tile t1"><span class="verdict verdict-fail">✗ ${esc(t("failing"))}</span>${codeBlock('<img src="logo.png">')}</div>
          <div class="tile t2"><span class="verdict verdict-pass">✓ ${esc(t("passing"))}</span>${codeBlock('<img src="logo.png"\n     alt="Acme Corp logo">')}</div>
        </div>
      </section>
      <section class="modes" aria-label="${esc(t("tagline"))}">
        ${card("code", "01 / </>", t("modeCodeText"), "#/code", t("chooseCat"))}
        ${card("ui", "02 / ▦", t("modeUIText"), "#/ui", t("chooseCat"))}
      </section>
      <section class="how" aria-labelledby="how-h">
        <h2 id="how-h">${esc(t("howTitle"))}</h2>
        <ol>
          <li>${esc(t("how1"))}</li><li>${esc(t("how2", { n: N }))}</li><li>${esc(t("how3"))}</li><li>${esc(t("how4"))}</li>
        </ol>
        <p style="margin-top:20px"><a href="#/library">${esc(t("libTitle"))} →</a></p>
      </section>`;
  }

  /* ---------- code challenge: category picker ---------- */
  function catInfo(n, pool) {
    const qs = pool.filter((q) => q.sc[0] === n);
    const scs = new Set(qs.map((q) => q.sc));
    const count = {};
    qs.forEach((q) => q.dis.forEach((d) => { count[d] = (count[d] || 0) + 1; }));
    const top = Object.keys(count).sort((a, b) => count[b] - count[a]).slice(0, 4);
    return { q: qs.length, s: scs.size, top };
  }
  function viewPicker(main, kind) {
    const pool = kind === "ui" ? UI_QUESTIONS : CODE_QUESTIONS;
    const title = t(kind === "ui" ? "pickTitleUI" : "pickTitle"), intro = t(kind === "ui" ? "pickIntroUI" : "pickIntro");
    setTitle(title);
    const actions = (mode) => `<div class="btn-row">
        <a class="btn" href="#/play/${mode}">${esc(t("play", { mode: catOf(mode) ? L(PRINCIPLES[catOf(mode)]) : t("mixed") }))}</a>
        <a class="btn btn-ghost" href="#/leaderboard/${mode}">${esc(t("viewBoard"))}<span class="sr-only">: ${esc(modeName(mode))}</span></a>
      </div>`;
    const cards = Object.keys(PRINCIPLES).map((n) => {
      const P = PRINCIPLES[n], info = catInfo(n, pool), mode = kind + "-" + P.key;
      return `<article class="card cat-card cat-${P.key}">
        <p class="cat-letter" aria-hidden="true">${esc(P.en.charAt(0))}</p>
        <p class="eyebrow">${esc(t("principleN", { n }))}</p>
        <h2>${esc(L(P))}</h2>
        <p>${esc(L(P.desc))}</p>
        <p class="meta">${esc(t("catStats", { q: fmtNum(info.q), s: fmtNum(info.s) }))}</p>
        <h3 class="helps-label">${esc(t("helpsMost"))}</h3>
        <ul class="chips">${info.top.map((d) => `<li class="chip chip-dis">${esc(L(DISABILITIES[d]))}</li>`).join("")}</ul>
        ${actions(mode)}
      </article>`;
    }).join("");
    main.innerHTML = `
      <h1>${esc(title)}</h1>
      <p class="lead" style="max-width:70ch">${esc(intro)}</p>
      <section class="cats" aria-label="${esc(title)}">${cards}</section>
      <article class="card cat-card cat-mixed" style="margin-top:20px">
        <h2>${esc(t("mixed"))}</h2>
        <p>${esc(t("mixedText"))}</p>
        <p class="meta">${esc(t("catStats", { q: fmtNum(pool.length), s: fmtNum(new Set(pool.map((q) => q.sc)).size) }))}</p>
        ${actions(kind)}
      </article>`;
  }

  /* Pick a varied round: different success criteria first; the mixed round rotates through the four principles. */
  function variedOrder(list) {
    const seen = new Set(), first = [], rest = [];
    shuffle(list).forEach((q) => { (seen.has(q.sc) ? rest : first).push(q); seen.add(q.sc); });
    return first.concat(rest);
  }
  function pickRound(mode) {
    const pool = poolOf(mode), cat = catOf(mode);
    if (cat) return shuffle(variedOrder(pool.filter((q) => q.sc[0] === cat)).slice(0, N));
    const lists = shuffle(Object.keys(PRINCIPLES)).map((n) => variedOrder(pool.filter((q) => q.sc[0] === n)));
    const out = [];
    for (let i = 0; out.length < N && lists.some((l) => l.length); i = (i + 1) % lists.length) {
      if (lists[i].length) out.push(lists[i].shift());
    }
    return shuffle(out);
  }

  /* ---------- quiz ---------- */
  function normalise(q, mode) {
    if (isUI(mode)) return { ...q, kind: "ui", opts: q.options.map((o) => ({ ok: !!o.ok, ui: o.ui, d: o.d })) };
    if (q.type === "identify") {
      // In a one-principle round, wrong choices come from the same principle where possible,
      // so the category itself doesn't give the answer away. Others are topped up from the authored choices.
      let choices = q.choices;
      if (catOf(mode)) {
        const same = shuffle(Object.keys(SC).filter((k) => k[0] === q.sc[0] && k !== q.sc)).slice(0, 4);
        const extra = q.choices.filter((c) => c !== q.sc && !same.includes(c));
        choices = [q.sc, ...same, ...extra].slice(0, 5);
      }
      // Always offer five choices: top up with criteria from other principles.
      if (choices.length < 5) {
        const more = shuffle(Object.keys(SC).filter((k) => !choices.includes(k) && k[0] !== q.sc[0]));
        choices = choices.concat(more.slice(0, 5 - choices.length));
      }
      return { ...q, kind: "identify", opts: choices.map((c) => ({ ok: c === q.sc, sc: c })) };
    }
    return { ...q, kind: "code", opts: q.options.map((o) => ({ ok: !!o.ok, code: o.code })) };
  }
  function startQuiz(mode) {
    const qs = pickRound(mode).map((q) => {
      const n = normalise(q, mode);
      n.opts = shuffle(n.opts);
      n.answer = null;
      return n;
    });
    state.quiz = { mode, qs, i: 0, correct: 0, start: Date.now(), done: false };
  }

  function optionBody(q, o, i) {
    if (q.kind === "ui") return `<span class="mock-wrap">${renderMock(o.ui, `${t("option", { letter: LETTERS[i] })}: ${L(o.d)}`)}</span>`;
    if (q.kind === "identify") return `<span class="opt-text"><span class="sc-num">${esc(o.sc)}</span>${esc(L(SC[o.sc]))}</span>`;
    return codeBlock(o.code);
  }

  function viewQuestion(main) {
    const Z = state.quiz, q = Z.qs[Z.i], total = Z.qs.length;
    setTitle(t("pageQuiz", { mode: modeName(Z.mode), i: Z.i + 1 }));
    const answered = q.answer != null;
    const prompt = q.kind === "identify" ? t("identifyPrompt") : L(q.prompt);
    const opts = q.opts.map((o, i) => {
      let cls = "opt", status = "";
      if (answered) {
        if (o.ok) { cls += " is-correct"; status = `✓ ${t("correctMark")}`; }
        else if (q.answer === i) { cls += " is-wrong"; status = `✗ ${t("yourMark")}`; }
      }
      const desc = q.kind === "ui" ? `<details class="describe"><summary>${esc(t("describe"))}</summary><p>${esc(L(o.d))}</p></details>` : "";
      return `<div class="${cls}">
        <input type="radio" name="ans" id="ans-${i}" value="${i}"${answered ? " disabled" : ""}${q.answer === i ? " checked" : ""}>
        <label class="opt-box" for="ans-${i}">
          <span class="opt-head"><span class="opt-letter" aria-hidden="true">${LETTERS[i]}</span><span class="sr-only">${esc(t("option", { letter: LETTERS[i] }))}${q.kind === "code" ? ":" : ""}</span>${status ? `<span class="opt-status">${esc(status)}</span>` : ""}</span>
          ${optionBody(q, o, i)}
        </label>${desc}
      </div>`;
    }).join("");
    const pct = Math.round(((Z.i + (answered ? 1 : 0)) / total) * 100);
    main.innerHTML = `
      <div class="quiz-top">
        <div class="progress-wrap">
          <div class="progress-label"><span>${esc(t("qOf", { i: Z.i + 1, n: total }))}</span><span>${esc(modeName(Z.mode))}</span></div>
          <div class="progress"><span style="width:${pct}%"></span></div>
        </div>
        <span class="score-pill">${esc(t("score"))}: ${fmtNum(Z.correct * PTS)}</span>
        <button type="button" class="btn btn-ghost btn-sm" id="quit">${esc(t("quit"))}</button>
      </div>
      <div class="q-head">${chipsFor(q, q.kind === "identify" && !answered)}<h1 id="q-title">${esc(prompt)}</h1></div>
      ${q.kind === "identify" ? `<div class="card" style="padding:14px">${codeBlock(q.code)}</div>` : ""}
      <form id="qform" novalidate>
        <fieldset aria-labelledby="q-title">
          <div class="options ${q.kind === "ui" ? "ui" : q.kind === "identify" ? "text" : "snippets"}">${opts}</div>
        </fieldset>
        ${answered ? "" : `<div class="quiz-actions"><p class="inline-error" id="pick-err"></p><button type="submit" class="btn">${esc(t("check"))}</button></div>`}
      </form>
      <div id="feedback">${answered ? feedbackHTML(q) : ""}</div>`;

    $("#quit").addEventListener("click", () => {
      if (window.confirm(t("quitConfirm"))) { state.quiz = null; go("#/"); }
    });
    const form = $("#qform");
    if (!answered) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const sel = form.querySelector("input[name=ans]:checked");
        const err = $("#pick-err");
        if (!sel) {
          err.textContent = t("pickFirst");
          form.querySelector("input[name=ans]").focus();
          announce(t("pickFirst"));
          return;
        }
        const i = Number(sel.value);
        q.answer = i;
        q.right = !!q.opts[i].ok;
        if (q.right) Z.correct++;
        viewQuestion(main);
        const h = $("#fb-h"); if (h) h.focus();
      });
      form.addEventListener("change", () => { const err = $("#pick-err"); if (err) err.textContent = ""; });
    } else bindNext();
  }

  function feedbackHTML(q) {
    const Z = state.quiz, last = Z.i === Z.qs.length - 1;
    const ci = q.opts.findIndex((o) => o.ok);
    const sc = SC[q.sc];
    let fix = "";
    if (q.kind === "identify" && q.fix) fix = `<div class="fix"><p class="fix-label">${esc(t("fixLabel"))}</p>${codeBlock(q.fix)}</div>`;
    return `<section class="feedback ${q.right ? "good" : "bad"}" aria-labelledby="fb-h">
      <h2 id="fb-h" tabindex="-1"><span class="icon" aria-hidden="true">${q.right ? "✓" : "✗"}</span>${esc(q.right ? t("correct", { pts: PTS }) : t("wrong"))}</h2>
      ${q.right ? "" : `<p><strong>${esc(t("correctAnswerIs", { letter: LETTERS[ci] }))}</strong></p>`}
      <p>${esc(L(q.explain))}</p>
      ${fix}
      ${whoHelpsHTML(q)}
      <p>${extLink(sc.url, t("understanding", { sc: scName(q.sc) }))}</p>
      <div class="btn-row"><button type="button" class="btn" id="next">${esc(last ? t("finish") : t("next"))}</button></div>
    </section>`;
  }

  function bindNext() {
    const b = $("#next");
    if (!b) return;
    b.addEventListener("click", () => {
      const Z = state.quiz;
      if (Z.i < Z.qs.length - 1) {
        Z.i++;
        viewQuestion($("#main"));
        $("#q-title").setAttribute("tabindex", "-1");
        $("#q-title").focus();
        window.scrollTo(0, 0);
      } else finishQuiz();
    });
  }

  function finishQuiz() {
    const Z = state.quiz;
    Z.done = true;
    state.lastResult = {
      mode: Z.mode, correct: Z.correct, total: Z.qs.length, ms: Date.now() - Z.start,
      qs: Z.qs, saved: false, saving: false, error: null, rank: null, of: null
    };
    go("#/result");
  }

  /* ---------- results ---------- */
  async function saveResult() {
    const r = state.lastResult;
    if (r.saved || r.saving) return;
    r.saving = true; r.error = null; updateSaveStatus();
    try {
      await api.submit(r);
      r.saved = true;
      const rows = await api.board(r.mode);
      const mine = rows.find((x) => x.me);
      if (mine) { r.rank = mine.rank; r.of = rows.length; }
    } catch (e) { r.error = e.message || String(e); }
    r.saving = false;
    updateSaveStatus();
  }
  function updateSaveStatus() {
    const el = $("#save-status"); if (!el) return;
    const r = state.lastResult;
    if (r.saving) { el.className = "status-msg"; el.innerHTML = esc(t("saving")); return; }
    if (r.error) {
      el.className = "status-msg err";
      el.innerHTML = `${esc(t("saveFail", { e: r.error }))} <button type="button" class="btn btn-sm" id="retry">${esc(t("retry"))}</button>`;
      $("#retry").addEventListener("click", saveResult);
      return;
    }
    if (r.saved) {
      el.className = "status-msg";
      el.innerHTML = r.rank ? `<strong>${esc(t("rankIs", { r: fmtNum(r.rank), n: fmtNum(r.of), mode: modeName(r.mode) }))}</strong> ${esc(t("bestKept"))}` : esc(t("bestKept"));
    }
  }

  function viewResult(main) {
    const r = state.lastResult;
    setTitle(t("pageResult"));
    const pct = Math.round((r.correct / r.total) * 100);
    const review = r.qs.map((q, n) => {
      const ok = q.right;
      const label = (o) => q.kind === "ui" ? L(o.d) : q.kind === "identify" ? scName(o.sc) : "";
      const ci = q.opts.findIndex((o) => o.ok);
      const prompt = q.kind === "identify" ? t("identifyPrompt") : L(q.prompt);
      let detail = `${t("yourAnswer", { a: LETTERS[q.answer] })}${label(q.opts[q.answer]) ? " – " + label(q.opts[q.answer]) : ""}`;
      if (!ok) detail += ` · ${t("rightAnswer", { a: LETTERS[ci] })}${label(q.opts[ci]) ? " – " + label(q.opts[ci]) : ""}`;
      return `<li><span class="mark ${ok ? "ok" : "no"}" aria-hidden="true">${ok ? "✓" : "✗"}</span>
        <div><span class="sr-only">${esc(ok ? t("correct", { pts: PTS }) : t("wrong"))}</span><strong>${n + 1}. ${esc(scName(q.sc))}</strong><br>${esc(prompt)}<br><span class="muted">${esc(detail)}</span></div></li>`;
    }).join("");
    main.innerHTML = `
      <section class="card result-hero">
        <div class="big-score" style="--p:${pct}" aria-hidden="true"><span>${fmtNum(r.correct * PTS)}<small>${esc(t("score"))}</small></span></div>
        <div>
          <p class="eyebrow">${esc(modeName(r.mode))}</p>
          <h1>${esc(t("resultTitle"))}</h1>
          <p style="font-size:1.25rem"><strong>${esc(t("points", { n: fmtNum(r.correct * PTS) }))}</strong> · ${esc(t("resultScore", { c: r.correct, n: r.total }))} · ${esc(t("resultTime", { t: fmtTime(r.ms) }))}</p>
          <div id="save-status" class="status-msg" role="status"></div>
          <div class="btn-row" style="margin-top:16px">
            <a class="btn" href="#/play/${r.mode}">${esc(t("playAgain"))}</a>
            <a class="btn btn-ghost" href="#/leaderboard/${r.mode}">${esc(t("seeBoard"))}</a>
            <a class="btn btn-ghost" href="#/${kindOf(r.mode)}">${esc(t("otherCat"))}</a>
          </div>
        </div>
      </section>
      <section style="margin-top:32px" aria-labelledby="rev-h">
        <h2 id="rev-h">${esc(t("review"))}</h2>
        <ol class="review">${review}</ol>
      </section>`;
    updateSaveStatus();
    saveResult();
  }

  /* ---------- leaderboard ---------- */
  function viewBoard(main, mode) {
    setTitle(t("pageBoard", { mode: modeName(mode) }));
    main.innerHTML = `
      <h1>${esc(t("boardTitle"))}</h1>
      <p class="muted">${esc(t("boardIntro"))}</p>
      <nav class="tabs" aria-label="${esc(t("boardTitle"))}">
        <a href="#/leaderboard/code"${isCode(mode) ? ' aria-current="true"' : ""}>${esc(t("modeCode"))}</a>
        <a href="#/leaderboard/ui"${isUI(mode) ? ' aria-current="true"' : ""}>${esc(t("modeUI"))}</a>
      </nav>
      <nav class="tabs subtabs" aria-label="${esc(t(isUI(mode) ? "modeUI" : "modeCode"))}">
        ${(isUI(mode) ? UI_MODES : CODE_MODES).map((m) => `<a href="#/leaderboard/${m}"${m === mode ? ' aria-current="page"' : ""}>${esc(catOf(m) ? L(PRINCIPLES[catOf(m)]) : t("allCats"))}</a>`).join("")}
      </nav>
      <div id="board" aria-live="polite"><p>${esc(t("loading"))}</p></div>
      <div class="btn-row" style="margin-top:20px">
        <button type="button" class="btn btn-ghost" id="refresh">${esc(t("refresh"))}</button>
        <a class="btn" href="#/play/${mode}">${esc(t("play", { mode: modeName(mode) }))}</a>
      </div>`;
    $("#refresh").addEventListener("click", () => loadBoard(mode));
    loadBoard(mode);
  }
  async function loadBoard(mode) {
    const box = $("#board");
    box.innerHTML = `<p>${esc(t("loading"))}</p>`;
    let rows;
    try { rows = await api.board(mode); }
    catch (e) { box.innerHTML = `<p class="status-msg err">${esc(t("boardError", { e: e.message }))}</p>`; return; }
    if (!$("#board")) return;
    if (!rows.length) { box.innerHTML = `<p class="status-msg">${esc(t("boardEmpty"))}</p>`; return; }
    const top = rows.slice(0, 3);
    const places = ["🥇", "🥈", "🥉"];
    const podium = `<ol class="podium" aria-label="Top 3">${top.map((r, i) => `
      <li class="p${i + 1}"><div class="place"><span aria-hidden="true">${places[i]}</span> #${fmtNum(r.rank)}</div>
        <div class="pname">${esc(r.name)}${r.me ? `<span class="you-tag">${esc(t("you"))}</span>` : ""}</div>
        <div class="pscore">${fmtNum(r.score)}</div><div class="muted">${esc(t("time"))}: ${fmtTime(r.ms)}</div></li>`).join("")}</ol>`;
    const table = `<div class="table-wrap"><table>
      <caption>${esc(t("pageBoard", { mode: modeName(mode) }))}</caption>
      <thead><tr><th scope="col">${esc(t("rank"))}</th><th scope="col">${esc(t("player"))}</th><th scope="col">${esc(t("best"))}</th><th scope="col">${esc(t("time"))}</th><th scope="col">${esc(t("attempts"))}</th></tr></thead>
      <tbody>${rows.map((r) => `<tr${r.me ? ' class="me"' : ""}><td>${fmtNum(r.rank)}</td><th scope="row">${esc(r.name)}${r.me ? `<span class="you-tag">${esc(t("you"))}</span>` : ""}</th><td>${fmtNum(r.score)}</td><td>${fmtTime(r.ms)}</td><td>${fmtNum(r.attempts)}</td></tr>`).join("")}</tbody>
    </table></div>`;
    box.innerHTML = podium + table;
  }

  /* ---------- library ---------- */
  function allExamples() {
    return [
      ...CODE_QUESTIONS.map((q) => ({ mode: "code", q })),
      ...UI_QUESTIONS.map((q) => ({ mode: "ui", q }))
    ];
  }
  function viewLibrary(main) {
    setTitle(t("pageLib"));
    const F = state.lib;
    const opt = (v, label, cur) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(label)}</option>`;
    main.innerHTML = `
      <h1>${esc(t("libTitle"))}</h1>
      <p class="muted" style="max-width:70ch">${esc(t("libIntro"))}</p>
      <form class="filters" id="filters" role="search" onsubmit="return false">
        <div class="field"><label for="f-mode">${esc(t("filterMode"))}</label><select id="f-mode">${opt("all", t("all"), F.mode)}${opt("code", modeName("code"), F.mode)}${opt("ui", modeName("ui"), F.mode)}</select></div>
        <div class="field"><label for="f-principle">${esc(t("filterPrinciple"))}</label><select id="f-principle">${opt("all", t("all"), F.principle)}${Object.keys(PRINCIPLES).map((k) => opt(k, `${k}. ${L(PRINCIPLES[k])}`, F.principle)).join("")}</select></div>
        <div class="field"><label for="f-level">${esc(t("filterLevel"))}</label><select id="f-level">${opt("all", t("all"), F.level)}${opt("A", "A", F.level)}${opt("AA", "AA", F.level)}${opt("new", t("newIn22"), F.level)}</select></div>
        <div class="field"><label for="f-dis">${esc(t("filterDis"))}</label><select id="f-dis">${opt("all", t("all"), F.dis)}${Object.keys(DISABILITIES).map((k) => opt(k, L(DISABILITIES[k]), F.dis)).join("")}</select></div>
        <div class="field"><label for="f-q">${esc(t("filterSearch"))}</label><input type="search" id="f-q" value="${esc(F.q)}" placeholder="1.4.3, alt, contrast…"></div>
      </form>
      <p id="lib-count" role="status" class="muted"></p>
      <div class="lib-list" id="lib-list"></div>`;
    const upd = () => {
      F.mode = $("#f-mode").value; F.principle = $("#f-principle").value; F.level = $("#f-level").value; F.dis = $("#f-dis").value; F.q = $("#f-q").value;
      renderLibList();
    };
    ["#f-mode", "#f-principle", "#f-level", "#f-dis"].forEach((s) => $(s).addEventListener("change", upd));
    $("#f-q").addEventListener("input", upd);
    renderLibList();
  }
  function renderLibList() {
    const F = state.lib;
    const q = F.q.trim().toLowerCase();
    const items = allExamples().filter(({ mode, q: x }) => {
      const sc = SC[x.sc];
      if (F.mode !== "all" && F.mode !== mode) return false;
      if (F.principle !== "all" && x.sc[0] !== F.principle) return false;
      if (F.level === "new" ? !sc.isNew : F.level !== "all" && sc.lvl !== F.level) return false;
      if (F.dis !== "all" && !x.dis.includes(F.dis)) return false;
      if (q) {
        const hay = [x.sc, sc.en, sc.ar, x.prompt && x.prompt.en, x.prompt && x.prompt.ar, x.explain.en, x.explain.ar, x.code || "", ...(x.options || []).map((o) => o.code || "")].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    $("#lib-count").textContent = items.length ? t("results", { n: fmtNum(items.length) }) : t("noResults");
    $("#lib-list").innerHTML = items.map(({ mode, q: x }) => libItem(mode, x)).join("");
  }
  function libItem(mode, x) {
    const sc = SC[x.sc];
    const ex = (pass, body, cap) => `<div class="lib-ex ${pass ? "pass" : "fail"}"><p class="tag"><span aria-hidden="true">${pass ? "✓" : "✗"}</span>${esc(pass ? t("passingEx") : t("failingEx"))}</p>${body}${cap ? `<p class="cap">${esc(cap)}</p>` : ""}</div>`;
    let fails = [], passes = [];
    if (mode === "ui") {
      x.options.forEach((o) => (o.ok ? passes : fails).push(ex(o.ok, `<div class="mock-wrap">${renderMock(o.ui, L(o.d))}</div>`, L(o.d))));
    } else if (x.type === "identify") {
      fails.push(ex(false, codeBlock(x.code)));
      passes.push(ex(true, codeBlock(x.fix)));
    } else {
      x.options.forEach((o) => (o.ok ? passes : fails).push(ex(o.ok, codeBlock(o.code))));
    }
    const title = x.type === "identify" ? t("identifyPrompt") : L(x.prompt);
    const grid = mode === "ui"
      ? `<div class="lib-grid ui">${passes.join("")}${fails.join("")}</div>`
      : `<div class="lib-grid"><div class="lib-col"><h3><span aria-hidden="true">✗</span>${esc(t("failing"))}</h3><div class="stack">${fails.join("")}</div></div><div class="lib-col"><h3><span aria-hidden="true">✓</span>${esc(t("passing"))}</h3><div class="stack">${passes.join("")}</div></div></div>`;
    return `<article class="card lib-item">
      ${chipsFor(x)}
      <h2>${esc(scName(x.sc))} <span class="muted" style="font-weight:400">· ${esc(modeName(mode))}</span></h2>
      <p>${esc(title)}</p>
      ${grid}
      <p style="margin-top:14px">${esc(L(x.explain))}</p>
      ${whoHelpsHTML(x)}
      <p style="margin:0">${extLink(sc.url, t("understanding", { sc: scName(x.sc) }))}</p>
    </article>`;
  }

  /* ---------- join ---------- */
  function viewJoin(main, next) {
    setTitle(t("pageJoin"));
    const p = state.player || { name: "", email: "", phone: "" };
    main.innerHTML = `
      <div class="card form-card">
        <h1>${esc(t("joinTitle"))}</h1>
        ${state.player ? `<p><strong>${esc(t("currentPlayer", { name: state.player.name }))}</strong></p>` : ""}
        <p class="muted">${esc(t("joinIntro"))}</p>
        <div id="err-box"></div>
        <form id="join" novalidate>
          <div class="field"><label for="j-name">${esc(t("name"))} <span class="req">(${esc(t("required"))})</span></label>
            <p class="hint" id="j-name-hint">${esc(t("nameHint"))}</p><p class="err" id="j-name-err"></p>
            <input type="text" id="j-name" name="name" autocomplete="nickname" maxlength="40" required aria-describedby="j-name-hint j-name-err" value="${esc(p.name)}"></div>
          <div class="field"><label for="j-email">${esc(t("email"))} <span class="req">(${esc(t("required"))})</span></label>
            <p class="err" id="j-email-err"></p>
            <input type="email" id="j-email" name="email" autocomplete="email" required aria-describedby="j-email-err" dir="ltr" value="${esc(p.email)}"></div>
          <div class="field"><label for="j-phone">${esc(t("phone"))} <span class="req">(${esc(t("required"))})</span></label>
            <p class="hint" id="j-phone-hint">${esc(t("phoneHint"))}</p><p class="err" id="j-phone-err"></p>
            <input type="tel" id="j-phone" name="phone" autocomplete="tel" required aria-describedby="j-phone-hint j-phone-err" dir="ltr" value="${esc(p.phone)}"></div>
          <div class="field"><p class="err" id="j-consent-err"></p>
            <div class="check"><input type="checkbox" id="j-consent" aria-describedby="j-consent-err"${state.player ? " checked" : ""}><label for="j-consent">${esc(t("consent"))}</label></div></div>
          <button type="submit" class="btn" id="j-submit">${esc(t("joinBtn"))}</button>
        </form>
      </div>`;
    $("#join").addEventListener("submit", async (e) => {
      e.preventDefault();
      const v = { name: $("#j-name").value.trim(), email: $("#j-email").value.trim(), phone: $("#j-phone").value.trim() };
      const errs = [];
      const digits = v.phone.replace(/\D/g, "");
      if (v.name.length < 2 || v.name.length > 40) errs.push(["j-name", t("errName")]);
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) errs.push(["j-email", t("errEmail")]);
      if (digits.length < 7 || digits.length > 15 || !/^\+?[\d\s()-]+$/.test(v.phone)) errs.push(["j-phone", t("errPhone")]);
      if (!$("#j-consent").checked) errs.push(["j-consent", t("errConsent")]);
      ["j-name", "j-email", "j-phone", "j-consent"].forEach((id) => { $("#" + id + "-err").textContent = ""; $("#" + id).removeAttribute("aria-invalid"); });
      if (errs.length) {
        errs.forEach(([id, m]) => { $("#" + id + "-err").textContent = m; $("#" + id).setAttribute("aria-invalid", "true"); });
        showErrors(errs.map(([id, m]) => `<li><a href="#${id}" data-focus="${id}">${esc(m)}</a></li>`).join(""));
        return;
      }
      const btn = $("#j-submit");
      btn.disabled = true; btn.textContent = t("joining");
      try {
        const id = await api.register(v);
        state.player = { id: typeof id === "string" ? id : String(id), ...v };
        store.set("wa.player", state.player);
        go("#/" + (next && /^(play\/(code|ui)(-[pour])?|leaderboard\/(code|ui)(-[pour])?|library|code|ui)$/.test(next) ? next : ""));
      } catch (err) {
        btn.disabled = false; btn.textContent = t("joinBtn");
        showErrors(`<li>${esc(t("errServer", { e: err.message }))}</li>`);
      }
    });
  }
  function showErrors(items) {
    const box = $("#err-box");
    box.innerHTML = `<div class="err-summary" tabindex="-1" id="err-sum" aria-labelledby="err-h"><h2 id="err-h">${esc(t("errSummary"))}</h2><ul>${items}</ul></div>`;
    box.querySelectorAll("[data-focus]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); $("#" + a.dataset.focus).focus(); }));
    $("#err-sum").focus();
  }

  /* ---------- boot ---------- */
  /* ---------- theme: light / dark ---------- */
  const darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const currentTheme = () => document.documentElement.dataset.theme || (darkQuery && darkQuery.matches ? "dark" : "light");
  function updateThemeButton() {
    const b = $("#theme-btn"); if (!b) return;
    const next = currentTheme() === "dark" ? "light" : "dark";
    b.querySelector(".theme-icon").textContent = next === "light" ? "☀" : "☾";
    b.querySelector(".theme-text").textContent = t(next === "light" ? "themeLight" : "themeDark");
  }
  $("#theme-btn").addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    store.set("wa.theme", next);
    updateThemeButton();
    announce(t(next === "light" ? "themeOnLight" : "themeOnDark"));
  });
  if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener("change", updateThemeButton);

  $("#lang-btn").addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    store.set("wa.lang", state.lang);
    const keep = document.activeElement && document.activeElement.id === "lang-btn";
    state.firstRender = true; // don't move focus away from the toggle
    render();
    if (keep) $("#lang-btn").focus();
    announce(state.lang === "ar" ? "تم التبديل إلى العربية" : "Switched to English");
  });
  $("#skip-link").addEventListener("click", (e) => {
    e.preventDefault();
    const m = $("#main"); m.focus(); m.scrollIntoView();
  });
  window.addEventListener("hashchange", render);
  render();
})();
