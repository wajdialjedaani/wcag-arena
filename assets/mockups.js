/* Draws the UI screen mock-ups used by the UI challenge as inline SVG. */
(function () {
  const FONT = "IBM Plex Sans, Segoe UI, Arial, sans-serif";
  let uid = 0;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function T(x, y, txt, o = {}) {
    return `<text x="${x}" y="${y}" font-size="${o.s || 12}" font-weight="${o.w || 400}" fill="${o.f || "#1f2328"}" text-anchor="${o.a || "start"}"${o.d ? ` text-decoration="${o.d}"` : ""}${o.ls ? ` letter-spacing="${o.ls}" word-spacing="${o.ws || 0}"` : ""}>${esc(txt)}</text>`;
  }
  const R = (x, y, w, h, o = {}) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 5}" fill="${o.fill || "none"}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1}"` : ""}${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;

  function frame(inner, label, o = {}) {
    const bg = o.bg || "#ffffff";
    const chrome = o.noChrome ? "" :
      `<path d="M10.5 .5h299a10 10 0 0 1 10 10v12H.5v-12a10 10 0 0 1 10-10z" fill="#eef0f3"/>
       <circle cx="13" cy="11.5" r="3" fill="#ff6058"/><circle cx="23" cy="11.5" r="3" fill="#ffbd2e"/><circle cx="33" cy="11.5" r="3" fill="#28c840"/>
       ${R(60, 6, 200, 11, { rx: 5.5, fill: "#ffffff" })}`;
    return `<svg class="mock" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" direction="ltr" role="img" aria-label="${esc(label)}" font-family="${FONT}">
      <rect x=".5" y=".5" width="319" height="199" rx="10" fill="${bg}"/>
      ${chrome}${inner}
      <rect x=".5" y=".5" width="319" height="199" rx="10" fill="none" stroke="#b9bfc8"/></svg>`;
  }
  const page = (bg) => `<path d="M1 23h318v167a9 9 0 0 1-9 9H10a9 9 0 0 1-9-9z" fill="${bg}"/>`;
  const btn = (x, y, w, h, txt, fill, color, stroke) =>
    R(x, y, w, h, { rx: 6, fill, stroke }) + T(x + w / 2, y + h / 2 + 4.5, txt, { s: 12, w: 600, f: color, a: "middle" });
  const hidden = (x, y, w, h, color, txt) =>
    R(x, y, w, h, { rx: 4, stroke: color, sw: 2, dash: "5 3" }) + T(x + w / 2, y + h / 2 + 4, txt, { s: 10, w: 600, f: color, a: "middle" });

  const R_ = {
    contrast(v) {
      return page(v.bg) +
        T(24, 56, "Welcome back", { s: 18, w: 700, f: v.head }) +
        T(24, 80, "Sign in to see your orders, saved", { f: v.fg }) +
        T(24, 96, "items and delivery updates.", { f: v.fg }) +
        R(24, 110, 272, 30, { fill: "#ffffff", stroke: "#6b7280" }) +
        T(34, 129, "name@example.com", { s: 11, f: "#5b616b" }) +
        btn(24, 154, 120, 32, "Sign in", v.btnBg, v.btnFg);
    },
    error(v) {
      const red = "#d1242f";
      const border = v.variant === "borderOnly" || v.variant === "textIcon";
      let s = page("#ffffff") +
        T(24, 52, "Create account", { s: 16, w: 700 }) +
        T(24, 80, "Email address", { w: 600, f: v.variant === "labelRed" ? red : "#1f2328" }) +
        R(24, 88, 272, 34, { fill: v.variant === "bgTint" ? "#fde2e2" : "#ffffff", stroke: border ? red : "#6b7280", sw: border ? 2 : 1 }) +
        T(34, 110, "maria@example", {});
      if (v.variant === "textIcon") {
        s += `<circle cx="31" cy="137" r="7" fill="#b3261e"/>` + T(31, 141, "!", { s: 11, w: 700, f: "#ffffff", a: "middle" }) +
          T(44, 141, "Error: enter a complete email address", { s: 11, w: 600, f: "#b3261e" });
      }
      return s + btn(24, 156, 110, 30, "Continue", "#1f5fbf", "#ffffff");
    },
    targets(v) {
      const icons = ["B", "I", "U", "S", "≡", "⋯"];
      let s = page("#ffffff") + T(24, 50, "Notes", { s: 15, w: 700 }) + R(20, 62, 280, 44, { rx: 6, fill: "#f3f4f6" });
      icons.forEach((ic, i) => {
        const x = 32 + i * (v.s + v.g), y = 84 - v.s / 2;
        s += R(x, y, v.s, v.s, { rx: 2, fill: "#ffffff", stroke: "#8a919c" }) +
          T(x + v.s / 2, y + v.s * 0.72, ic, { s: Math.max(7, v.s * 0.62), w: 700, a: "middle" });
      });
      const ax = 32 + 6 * (v.s + v.g) + 10;
      s += T(ax, 88, `${v.s}×${v.s} px, ${v.g} px gap`, { s: 10.5, w: 600, f: "#4b5157" });
      return s + R(24, 122, 260, 8, { rx: 4, fill: "#e3e6ea" }) + R(24, 140, 230, 8, { rx: 4, fill: "#e3e6ea" }) + R(24, 158, 250, 8, { rx: 4, fill: "#e3e6ea" });
    },
    focus(v) {
      let s = page("#ffffff") + T(24, 52, "Edit post", { s: 16, w: 700 }) +
        R(24, 64, 272, 8, { rx: 4, fill: "#e3e6ea" }) + R(24, 80, 240, 8, { rx: 4, fill: "#e3e6ea" }) + R(24, 96, 200, 8, { rx: 4, fill: "#e3e6ea" }) +
        btn(24, 120, 80, 32, "Cancel", "#f3f4f6", "#1f2328", "#8a919c") +
        btn(114, 120, 96, 32, "Save draft", v.variant === "tint" ? "#fff8d6" : "#f3f4f6", "#1f2328", "#8a919c") +
        btn(220, 120, 76, 32, "Publish", "#1f5fbf", "#ffffff");
      if (v.variant === "faint") s += R(110, 116, 104, 40, { rx: 8, stroke: "#e4e6ea", sw: 1 });
      if (v.variant === "strong") s += R(109, 115, 106, 42, { rx: 8, stroke: "#1a56db", sw: 3 });
      return s + T(162, 178, "▲ keyboard focus is on “Save draft”", { s: 10.5, f: "#4b5157", a: "middle" });
    },
    obscured(v) {
      const rows = ["Basic – 9 SAR / month", "Pro – 29 SAR / month", "Team – 79 SAR / month"];
      let s = page("#ffffff") + R(1, 23, 318, 26, { rx: 0, fill: "#f3f4f6" }) + T(16, 40, "Acme", { s: 12, w: 700 }) +
        T(24, 70, "Plans", { s: 16, w: 700 });
      rows.forEach((r, i) => { s += R(24, 82 + i * 30, 272, 24, { rx: 4, fill: "#f3f4f6" }) + T(34, 98 + i * 30, r, { s: 11.5, f: "#1f5fbf", d: "underline" }); });
      s += btn(196, 172, 100, 22, "Contact sales", "#ffffff", "#1f5fbf", "#1f5fbf").replace('font-size="12"', 'font-size="10.5"');
      if (v.variant === "visible") {
        s += R(21, 109, 278, 30, { rx: 6, stroke: "#1a56db", sw: 3 });
        s += R(1, 160, 318, 39, { rx: 0, fill: "#22262b" }) + T(16, 184, "We use cookies.", { s: 11, f: "#ffffff" }) + btn(240, 168, 56, 24, "OK", "#ffffff", "#22262b");
        s += `<path d="M1 189v1a9 9 0 0 0 9 9h300a9 9 0 0 0 9-9v-1" fill="#22262b"/>`;
      } else if (v.variant === "cookie") {
        s += R(1, 104, 318, 95, { rx: 0, fill: "#22262b" }) + `<path d="M1 189v1a9 9 0 0 0 9 9h300a9 9 0 0 0 9-9v-1" fill="#22262b"/>` +
          T(16, 124, "We value your privacy", { s: 12, w: 700, f: "#ffffff" }) + T(16, 140, "Accept cookies to continue browsing.", { s: 10.5, f: "#e6e8eb" }) +
          hidden(22, 146, 276, 26, "#ffd166", "keyboard focus (“Team”) is hidden under here");
      } else if (v.variant === "header") {
        s += R(1, 23, 318, 70, { rx: 0, fill: "#1f2328" }) + T(16, 46, "Acme", { s: 14, w: 700, f: "#ffffff" }) +
          T(150, 46, "Products   Pricing   Support", { s: 11, f: "#e6e8eb" }) +
          hidden(22, 60, 276, 26, "#ffd166", "keyboard focus (“Basic”) is hidden under here");
      } else if (v.variant === "chat") {
        s += R(150, 96, 160, 98, { rx: 8, fill: "#ffffff", stroke: "#8a919c" }) + R(150, 96, 160, 24, { rx: 8, fill: "#1f5fbf" }) +
          T(160, 112, "Chat with us", { s: 11, w: 700, f: "#ffffff" }) + T(160, 138, "Hi! How can we help?", { s: 10.5 }) +
          hidden(194, 166, 104, 24, "#b54708", "focus hidden here");
      }
      return s;
    },
    nontext(v) {
      return page("#ffffff") + T(24, 50, "Sign up", { s: 16, w: 700 }) +
        T(24, 74, "Name", { w: 600 }) + R(24, 80, 272, 30, { fill: "#ffffff", stroke: v.b, sw: 1.5 }) +
        T(24, 128, "Email", { w: 600 }) + R(24, 134, 272, 30, { fill: "#ffffff", stroke: v.b, sw: 1.5 }) +
        R(24, 174, 16, 16, { rx: 3, fill: "#ffffff", stroke: v.b, sw: 1.5 }) + T(48, 187, "Keep me signed in", {});
    },
    labels(v) {
      const lab = ["Full name", "Email", "Phone"], val = ["Maria Lopez", "maria@example.com", "050 123 4567"];
      let s = page("#ffffff") + T(24, 50, "Your details", { s: 16, w: 700 });
      for (let i = 0; i < 3; i++) {
        const y = 76 + i * 42;
        if (v.variant === "visible") s += T(24, y - 6, lab[i], { s: 11, w: 600 });
        s += R(24, y, 272, 26, { fill: "#ffffff", stroke: "#6b7280" });
        if (v.variant === "visible" || v.variant === "filled") s += T(34, y + 17, val[i], { s: 11.5 });
        if (v.variant === "icons") {
          const ic = [
            `<circle cx="38" cy="${y + 10}" r="4" fill="none" stroke="#4b5157" stroke-width="1.5"/><path d="M31 ${y + 21}a7 6 0 0 1 14 0" fill="none" stroke="#4b5157" stroke-width="1.5"/>`,
            R(31, y + 7, 15, 12, { rx: 1, stroke: "#4b5157", sw: 1.5 }) + `<path d="M31 ${y + 8}l7.5 6 7.5-6" fill="none" stroke="#4b5157" stroke-width="1.5"/>`,
            T(38, y + 18, "#", { s: 14, w: 700, f: "#4b5157", a: "middle" })
          ];
          s += ic[i];
        }
      }
      return s;
    },
    dragging(v) {
      const cap = {
        dragOnly: "Drag a card to another column.",
        keyboard: "Drag a card, or press Space and use arrow keys.",
        longPress: "Press and hold a card, then drag it.",
        menu: "Drag a card, or select Move to pick a column."
      }[v.variant];
      const card = (x, y, txt) => {
        let c = R(x, y, 124, 30, { rx: 4, fill: "#ffffff", stroke: "#b9bfc8" });
        if (v.variant !== "menu") {
          for (let r = 0; r < 3; r++) c += `<circle cx="${x + 9}" cy="${y + 9 + r * 6}" r="1.4" fill="#6b7280"/><circle cx="${x + 14}" cy="${y + 9 + r * 6}" r="1.4" fill="#6b7280"/>`;
          c += T(x + 22, y + 19, txt, { s: 11 });
        } else {
          c += T(x + 8, y + 19, txt, { s: 11 }) + R(x + 82, y + 6, 36, 18, { rx: 4, fill: "#eef4ff", stroke: "#1f5fbf" }) + T(x + 100, y + 18.5, "Move", { s: 9.5, w: 600, f: "#1f5fbf", a: "middle" });
        }
        return c;
      };
      return page("#ffffff") +
        T(24, 46, "To do", { s: 12, w: 700 }) + T(172, 46, "Done", { s: 12, w: 700 }) +
        R(16, 54, 140, 112, { rx: 6, fill: "#f3f4f6" }) + R(164, 54, 140, 112, { rx: 6, fill: "#f3f4f6" }) +
        card(24, 62, "Write report") + card(24, 100, "Review PR") + card(172, 62, "Book venue") +
        T(160, 186, cap, { s: 10.5, w: 600, f: "#4b5157", a: "middle" });
    },
    help(v) {
      const pill = (x, y) => R(x, y, 34, 14, { rx: 7, fill: "#1f5fbf" }) + T(x + 17, y + 10.5, "Help", { s: 9, w: 700, f: "#ffffff", a: "middle" });
      const mini = (x, title, pos) => {
        const y = 30;
        let s = R(x, y, 142, 162, { rx: 6, fill: "#ffffff", stroke: "#b9bfc8" }) +
          R(x + 1, y + 1, 140, 22, { rx: 5, fill: "#eef0f3" }) + R(x + 1, y + 139, 140, 22, { rx: 5, fill: "#eef0f3" }) +
          T(x + 8, y + 44, title, { s: 11, w: 700 }) +
          R(x + 8, y + 52, 120, 6, { rx: 3, fill: "#e3e6ea" }) + R(x + 8, y + 64, 100, 6, { rx: 3, fill: "#e3e6ea" }) +
          R(x + 8, y + 98, 120, 6, { rx: 3, fill: "#e3e6ea" }) + R(x + 8, y + 110, 90, 6, { rx: 3, fill: "#e3e6ea" });
        if (pos === "beforeLogo") s += pill(x + 6, y + 5) + T(x + 46, y + 16, "Acme", { s: 10, w: 700 });
        else s += T(x + 8, y + 16, "Acme", { s: 10, w: 700 });
        if (pos === "header") s += pill(x + 100, y + 5);
        if (pos === "footer") s += pill(x + 8, y + 143);
        if (pos === "middle") s += pill(x + 8, y + 78);
        return s;
      };
      return page("#f6f7f9") + mini(10, "1 · Cart", "header") + mini(168, "2 · Payment", v.p2);
    },
    reflow(v) {
      const id = "clip" + (++uid);
      let s = page("#eef0f3") + T(20, 96, "Viewport", { s: 10.5, f: "#4b5157" }) + T(20, 110, "320 CSS px", { s: 10.5, w: 700, f: "#4b5157" }) +
        R(104, 30, 116, 164, { rx: 14, fill: "#1f2328" }) + R(110, 42, 104, 140, { rx: 3, fill: "#ffffff" }) +
        `<clipPath id="${id}"><rect x="110" y="42" width="104" height="140"/></clipPath><g clip-path="url(#${id})">`;
      if (v.variant === "wrap") {
        s += T(116, 62, "Free delivery", { s: 12, w: 700 }) +
          ["On all orders over", "200 SAR. Order by", "8 pm for next-day", "delivery."].map((l, i) => T(116, 80 + i * 14, l, { s: 10 })).join("") +
          btn(116, 144, 70, 24, "Shop now", "#1f5fbf", "#ffffff").replace('font-size="12"', 'font-size="10"');
      } else if (v.variant === "hscroll") {
        s += T(116, 62, "Free delivery on all orders today", { s: 12, w: 700 }) +
          ["On all orders over 200 SAR. Order by 8 pm", "for next-day delivery across the kingdom."].map((l, i) => T(116, 82 + i * 14, l, { s: 10 })).join("") +
          R(112, 176, 40, 3, { rx: 1.5, fill: "#6b7280" });
      } else if (v.variant === "zoomedOut") {
        s += T(114, 52, "ACME   Products  Pricing  Support  Contact", { s: 4.5, w: 700 });
        for (let c = 0; c < 3; c++) {
          s += R(114 + c * 33, 58, 30, 20, { rx: 1, fill: "#e3e6ea" });
          for (let l = 0; l < 6; l++) s += T(114 + c * 33, 86 + l * 6, "Lorem ipsum dolor sit", { s: 3.5 });
        }
      } else if (v.variant === "overlap") {
        s += T(116, 62, "Free delivery", { s: 12, w: 700 }) +
          ["On all orders over", "200 SAR. Order by", "8 pm for delivery."].map((l, i) => T(116, 80 + i * 14, l, { s: 10 })).join("") +
          ["Returns are free", "within 30 days of", "purchase."].map((l, i) => T(150, 84 + i * 14, l, { s: 10, f: "#7a2e0e" })).join("");
      }
      return s + "</g>";
    },
    sensory(v) {
      return page("#ffffff") + T(24, 54, "Step 2 of 3", { s: 11, f: "#4b5157" }) + T(24, 76, "Confirm your order", { s: 16, w: 700 }) +
        R(24, 92, 272, 34, { rx: 6, fill: "#eef4ff" }) + T(34, 113, v.text, { s: 11.5 }) +
        btn(24, 150, 80, 32, "Back", "#f3f4f6", "#1f2328", "#8a919c") +
        `<circle cx="268" cy="166" r="24" fill="#1a7f37"/>` + T(268, 170, "Next", { s: 11.5, w: 700, f: "#ffffff", a: "middle" });
    },
    auth(v) {
      let s = page("#ffffff") + T(24, 46, "Sign in", { s: 16, w: 700 }) +
        T(24, 66, "Email", { s: 10.5, w: 600 }) + R(24, 70, 272, 24, { fill: "#ffffff", stroke: "#6b7280" }) + T(32, 86, "maria@example.com", { s: 10.5 }) +
        T(24, 110, "Password", { s: 10.5, w: 600 }) + R(24, 114, 272, 24, { fill: "#ffffff", stroke: "#6b7280" }) + T(32, 131, "••••••••••", { s: 11 });
      if (v.variant === "captcha") {
        s += R(24, 148, 96, 40, { rx: 4, fill: "#e9e4d8" }) +
          `<path d="M28 172q12-14 24 0t24 0 24 0 18-6" fill="none" stroke="#6b5e45" stroke-width="1.5"/>` +
          [["x", -12], ["7", 10], ["K", -6], ["p", 14], ["2", -9]].map(([ch, r], i) => `<text x="${36 + i * 16}" y="${174 - (i % 2) * 6}" font-size="18" font-style="italic" font-weight="700" fill="#4a4031" transform="rotate(${r} ${36 + i * 16} 168)">${ch}</text>`).join("") +
          T(130, 158, "Type the characters", { s: 10.5, w: 600 }) + R(130, 164, 166, 24, { fill: "#ffffff", stroke: "#6b7280" });
      } else if (v.variant === "math") {
        s += T(24, 160, "Security check: what is 17 × 6 − 9?", { s: 11, w: 600 }) + R(24, 166, 120, 24, { fill: "#ffffff", stroke: "#6b7280" }) +
          btn(156, 166, 80, 24, "Sign in", "#1f5fbf", "#ffffff");
      } else if (v.variant === "paste") {
        s += T(24, 156, "⚠ Pasting is disabled. Type your password.", { s: 10.5, w: 600, f: "#9a3412" }) +
          btn(24, 166, 90, 26, "Sign in", "#1f5fbf", "#ffffff");
      } else if (v.variant === "passkey") {
        s += T(286, 131, "Show", { s: 10, w: 600, f: "#1f5fbf", a: "end" }) +
          `<circle cx="244" cy="126" r="4" fill="none" stroke="#4b5157" stroke-width="1.5"/><path d="M248 126h9v4" fill="none" stroke="#4b5157" stroke-width="1.5"/>` +
          btn(24, 148, 90, 26, "Sign in", "#1f5fbf", "#ffffff") + btn(122, 148, 120, 26, "Use a passkey", "#ffffff", "#1f5fbf", "#1f5fbf") +
          T(24, 192, "Email me a sign-in link instead", { s: 10.5, f: "#1f5fbf", d: "underline" });
      }
      return s;
    }
  };


  /* ---------- kit: screens described as data (auto-layout top to bottom) ----------
   * ui: { k: "kit", items: [...], sr: "what the screen reader says", note: "caption", bg }
   * Item types: h, t, small, field, btn, row, link, chip, check, toggle, img, box, bar, slider,
   * tabs, nav, skel, gap, video, pages (two mini pages side by side), dialog (overlay).
   * Any item may carry focus: true | "faint" (focus ring), n: 1.. (focus-order badge), mark: "hidden" (dashed). */
  const BLUE = "#1f5fbf", INK = "#1f2328", GREY = "#4b5157", LINE = "#6b7280";
  const tw = (txt, s) => String(txt).length * s * 0.56;
  function ring(x, y, w, h, f) {
    if (!f) return "";
    return f === "faint" ? R(x - 3, y - 3, w + 6, h + 6, { rx: 7, stroke: "#e4e6ea", sw: 1 }) : R(x - 4, y - 4, w + 8, h + 8, { rx: 8, stroke: "#1a56db", sw: 3 });
  }
  const badge = (x, y, n) => `<circle cx="${x}" cy="${y}" r="8" fill="#b54708"/>` + T(x, y + 3.5, String(n), { s: 10, w: 700, f: "#ffffff", a: "middle" });

  /* Draw one inline item (used in rows and as blocks). Returns [svg, width, height]. */
  function inline(it, x, y, maxW) {
    if (it.btn != null) {
      const s = it.s || 11.5, w = it.w || Math.max(56, tw(it.btn, s) + 26), h = it.h || 26;
      let o = R(x, y, w, h, { rx: 6, fill: it.bg || BLUE, stroke: it.b }) + T(x + w / 2, y + h / 2 + s * 0.36, it.btn, { s, w: 600, f: it.fg || "#ffffff", a: "middle" });
      return [o + ring(x, y, w, h, it.focus), w, h];
    }
    if (it.link != null) {
      const s = it.s || 11, w = tw(it.link, s);
      return [T(x, y + 13, it.link, { s, f: it.f || BLUE, d: "underline" }) + ring(x, y + 1, w, 16, it.focus), w, 18];
    }
    if (it.chip != null) {
      const s = 10, w = tw(it.chip, s) + 18;
      return [R(x, y + 2, w, 18, { rx: 9, fill: it.bg || "#eef0f3", stroke: it.b }) + T(x + w / 2, y + 14.5, it.chip, { s, w: 600, f: it.fg || INK, a: "middle" }) + ring(x, y + 2, w, 18, it.focus), w, 22];
    }
    if (it.check != null) {
      let o = R(x, y + 3, 16, 16, { rx: 3, fill: it.on ? BLUE : "#ffffff", stroke: it.on ? BLUE : LINE, sw: 1.5 });
      if (it.on) o += `<path d="M${x + 4} ${y + 11}l3 3 6-7" fill="none" stroke="#ffffff" stroke-width="2"/>`;
      o += T(x + 22, y + 15, it.check, { s: it.s || 11 });
      return [o + ring(x, y + 3, 16, 16, it.focus), 22 + tw(it.check, it.s || 11), 22];
    }
    if (it.toggle != null) {
      let o = T(x, y + 15, it.toggle, { s: 11.5, w: 600 });
      const tx = x + (it.tw || tw(it.toggle, 11.5) + 12);
      o += R(tx, y + 3, 36, 18, { rx: 9, fill: it.on ? BLUE : "#c4c9d0" }) + `<circle cx="${it.on ? tx + 27 : tx + 9}" cy="${y + 12}" r="7" fill="#ffffff"/>`;
      if (it.state) o += T(tx + 44, y + 16, it.state, { s: 10.5, w: 600, f: GREY });
      return [o + ring(tx, y + 3, 36, 18, it.focus), tx - x + 40 + (it.state ? 30 : 0), 24];
    }
    if (it.icon != null) {
      const w = it.w || 28;
      let o = R(x, y, w, w, { rx: 6, fill: it.bg || "#f3f4f6", stroke: it.b || "#8a919c" }) + T(x + w / 2, y + w / 2 + 5, it.icon, { s: it.s || 14, w: 700, f: it.fg || INK, a: "middle" });
      return [o + ring(x, y, w, w, it.focus), w, w];
    }
    if (it.field != null) {
      const w = it.w || 160;
      let o = R(x, y, w, 24, { fill: it.bg || "#ffffff", stroke: it.b || LINE, sw: it.bw || 1 });
      if (it.v) o += T(x + 8, y + 16, it.v, { s: 11 }); else if (it.ph) o += T(x + 8, y + 16, it.ph, { s: 11, f: "#8a919c" });
      return [o + ring(x, y, w, 24, it.focus), w, 24];
    }
    if (it.t != null) {
      const s = it.s || 11;
      return [T(x, y + s + 1, it.t, { s, w: it.wt || 400, f: it.f || INK }), tw(it.t, s), s + 5];
    }
    return ["", 0, 0];
  }

  function block(it, x, y, W) {
    let o = "", h = 0;
    if (it.gap != null) return ["", it.gap];
    if (it.h != null) { o = T(x, y + 15, it.h, { s: it.s || 15, w: 700, f: it.f || INK }); h = 20; }
    else if (it.small != null) { o = T(x, y + 11, it.small, { s: 10, f: it.f || GREY }); h = 14; }
    else if (it.lines) { it.lines.forEach((l, i) => { o += T(x, y + 12 + i * 14, l, { s: it.s || 11, f: it.f || INK, w: it.wt || 400 }); }); h = it.lines.length * 14 + 2; }
    else if (it.field != null) {
      const w = it.w || W;
      if (it.field) { o += T(x, y + 11, it.field, { s: 10.5, w: 600, f: it.lf || INK }); h = 15; }
      o += R(x, y + h, w, 24, { fill: it.bg || "#ffffff", stroke: it.b || LINE, sw: it.bw || 1 });
      if (it.v) o += T(x + 8, y + h + 16, it.v, { s: 11 });
      else if (it.ph) o += T(x + 8, y + h + 16, it.ph, { s: 11, f: it.phc || "#8a919c" });
      if (it.after) o += T(x + w + 6, y + h + 16, it.after, { s: 10, f: GREY });
      o += ring(x, y + h, w, 24, it.focus);
      if (it.n) o += badge(x + w - 2, y + h, it.n);
      h += 24;
    }
    else if (it.row) {
      let cx = x;
      it.row.forEach((r) => {
        const [s, w, hh] = inline(r, cx, y, W);
        o += s; if (r.n) o += badge(cx + w - 2, y, r.n);
        cx += w + (it.rg ?? 8); h = Math.max(h, hh);
      });
    }
    else if (it.img != null) {
      const w = it.w || 110, hh = it.ih || 64;
      o = R(x, y, w, hh, { rx: 4, fill: it.bg || "#dfe7ef" }) +
        `<path d="M${x + 10} ${y + hh - 8}l${w * 0.25} -${hh * 0.45} ${w * 0.18} ${hh * 0.25} ${w * 0.17} -${hh * 0.15} ${w * 0.3} ${hh * 0.35}z" fill="${it.fg || "#9fb3c8"}"/>` +
        `<circle cx="${x + w - 18}" cy="${y + 14}" r="6" fill="#f2c35b"/>`;
      if (it.img) o += T(x + w + 10, y + 16, it.img, { s: 11, w: 600 });
      if (it.sub) o += T(x + w + 10, y + 32, it.sub, { s: 10.5, f: GREY });
      h = hh;
    }
    else if (it.box != null) {
      const w = it.w || W, lines = [].concat(it.box), lh = it.lh || 14, hh = it.bh || lines.length * lh + 12;
      o = R(x, y, w, hh, { rx: 6, fill: it.bg || "#eef4ff", stroke: it.b });
      let tx = x + 10;
      if (it.icon) { o += `<circle cx="${x + 15}" cy="${y + hh / 2}" r="7" fill="${it.ic || "#b3261e"}"/>` + T(x + 15, y + hh / 2 + 3.8, it.icon, { s: 10, w: 700, f: "#ffffff", a: "middle" }); tx = x + 28; }
      lines.forEach((l, i) => { o += T(tx, y + 17 + i * lh, l, { s: it.s || 11, w: it.w2 || 400, f: it.f || INK, ls: it.ls, ws: it.ws }); });
      if (it.btn2) o += inline({ btn: it.btn2, bg: it.bbg, fg: it.bfg, b: it.bb, s: 10.5, h: 22, focus: it.bfocus }, x + w - (it.bw2 || 70) - 8, y + (hh - 22) / 2, 0)[0];
      o += ring(x, y, w, hh, it.focus);
      h = hh;
    }
    else if (it.bar != null) {
      const w = it.w || W;
      o = R(x, y + 2, w, 10, { rx: 5, fill: "#e3e6ea" }) + R(x, y + 2, w * it.bar / 100, 10, { rx: 5, fill: BLUE });
      if (it.label) o += T(x + w + 6, y + 11, it.label, { s: 10, w: 600, f: GREY });
      h = 14;
    }
    else if (it.slider != null) {
      const w = it.w || 180, lx = it.label ? x + tw(it.label, 11) + 12 : x;
      if (it.label) o += T(x, y + 14, it.label, { s: 11, w: 600 });
      o += R(lx, y + 8, w, 4, { rx: 2, fill: "#c4c9d0" }) + R(lx, y + 8, w * it.slider / 100, 4, { rx: 2, fill: BLUE }) +
        `<circle cx="${lx + w * it.slider / 100}" cy="${y + 10}" r="7" fill="#ffffff" stroke="${BLUE}" stroke-width="2"/>`;
      o += ring(lx + w * it.slider / 100 - 7, y + 3, 14, 14, it.focus);
      h = 20;
    }
    else if (it.tabs) {
      let cx = x;
      it.tabs.forEach((tb, i) => {
        const w = tw(tb, 11) + 24, on = i === it.sel;
        o += R(cx, y, w, 24, { rx: 0, fill: on ? "#ffffff" : "#f3f4f6", stroke: "#b9bfc8" }) + T(cx + w / 2, y + 16, tb, { s: 11, w: on ? 700 : 400, a: "middle" });
        if (on) o += R(cx, y + 21, w, 3, { rx: 0, fill: BLUE });
        cx += w;
      });
      o += R(x, y + 24, W, it.ph || 30, { rx: 0, fill: "#ffffff", stroke: "#b9bfc8" });
      if (it.body) o += T(x + 10, y + 42, it.body, { s: 10.5, f: GREY });
      h = 24 + (it.ph || 30);
    }
    else if (it.nav) {
      const nx = it.full ? 1 : x, nw = it.full ? 318 : W;
      o = R(nx, y, nw, 24, { rx: it.full ? 0 : 4, fill: it.bg || "#f3f4f6" });
      let cx = nx + 10;
      it.nav.forEach((n) => {
        const item = typeof n === "string" ? { t: n } : n;
        if (item.t != null) { o += T(cx, y + 16, item.t, { s: 10.5, w: item.w || 600, f: it.f || INK }); o += ring(cx, y + 4, tw(item.t, 10.5), 16, item.focus); if (item.n) o += badge(cx + tw(item.t, 10.5), y + 4, item.n); cx += tw(item.t, 10.5) + 14; }
        else { const [s, w] = inline(item, cx, y + 3, W); o += s; cx += w + 10; }
      });
      h = 24;
    }
    else if (it.skel) { for (let i = 0; i < it.skel; i++) o += R(x, y + i * 12, (it.w || W) - (i % 2) * 40, 6, { rx: 3, fill: "#e3e6ea" }); h = it.skel * 12 - 6; }
    else if (it.video) {
      const w = it.w || W, hh = it.vh || 86;
      o = R(x, y, w, hh, { rx: 4, fill: "#1f2328" }) + `<path d="M${x + w / 2 - 8} ${y + hh / 2 - 18}l18 10-18 10z" fill="#ffffff" opacity=".85"/>` +
        R(x, y + hh - 16, w, 16, { rx: 0, fill: "#000000" }) + `<path d="M${x + 8} ${y + hh - 12}l7 4-7 4z" fill="#ffffff"/>` + R(x + 24, y + hh - 9, w - 80, 3, { rx: 1.5, fill: "#6b7280" }) + R(x + 24, y + hh - 9, (w - 80) * 0.35, 3, { rx: 1.5, fill: "#ffffff" });
      if (it.ccBtn) o += R(x + w - 48, y + hh - 14, 20, 12, { rx: 2, fill: it.ccOn ? "#ffffff" : "none", stroke: "#ffffff" }) + T(x + w - 38, y + hh - 5, "CC", { s: 7.5, w: 700, f: it.ccOn ? "#000000" : "#ffffff", a: "middle" });
      if (it.cap) {
        [].concat(it.cap).forEach((c, i, arr) => {
          const cw = tw(c, 10) + 12, cy = y + hh - 22 - (arr.length - i) * 15;
          o += R(x + w / 2 - cw / 2, cy, cw, 14, { rx: 2, fill: "rgba(0,0,0,.85)" }) + T(x + w / 2, cy + 10.5, c, { s: 10, f: "#ffffff", a: "middle" });
        });
      }
      h = hh;
    }
    else if (it.pages) {
      const pw = (W - 8) / 2;
      it.pages.forEach((p, i) => {
        const px = x + i * (pw + 8);
        o += R(px, y, pw, it.ph || 118, { rx: 6, fill: "#ffffff", stroke: "#b9bfc8" }) + T(px + 8, y + 14, p.title, { s: 10, w: 700, f: GREY });
        o += layout(p.items, px + 8, y + 20, pw - 16);
      });
      h = it.ph || 118;
    }
    else { const [s, , hh] = inline(it, x, y, W); o = s; h = hh; if (it.n) o += badge(x + (it.w || 60), y, it.n); }
    if (it.mark === "hidden") o += R(x - 2, y - 2, (it.w || W) + 4, h + 4, { rx: 4, stroke: "#b54708", sw: 2, dash: "5 3" });
    return [o, h];
  }

  function layout(items, x, y, W) {
    let o = "";
    (items || []).forEach((it) => {
      if (it.at != null) y = it.at;
      const [s, h] = block(it, it.x ?? x, y, it.W ?? W);
      o += s; y += h + (it.sp ?? 8);
    });
    return o;
  }

  function srPanel(text) {
    const lines = [].concat(text);
    const top = 199 - 22 - lines.length * 13;
    let o = `<path d="M1 ${top}h318v${199 - top - 9}a9 9 0 0 1-9 9H10a9 9 0 0 1-9-9z" fill="#22262b"/>` +
      `<path d="M14 ${top + 11}h4l5-4v12l-5-4h-4z" fill="#f2c35b"/><path d="M26 ${top + 9}q3 4 0 8" fill="none" stroke="#f2c35b" stroke-width="1.5"/>` +
      T(34, top + 15, "Screen reader says:", { s: 9.5, w: 700, f: "#f2c35b" });
    lines.forEach((l, i) => { o += T(14, top + 30 + i * 13, l, { s: 11, w: 600, f: "#ffffff" }); });
    return o;
  }

  R_.kit = function (v) {
    let s = page(v.bg || "#ffffff") + layout(v.items, v.x || 20, v.y || 34, v.w || 280);
    if (v.dialog) {
      const d = v.dialog;
      s += `<rect x="1" y="23" width="318" height="176" fill="rgba(15,17,20,.55)"/>` + R(50, 52, 220, d.h || 96, { rx: 8, fill: "#ffffff" }) +
        layout(d.items, 64, 62, 192);
    }
    if (v.note) s += T(160, v.sr ? 140 : 192, v.note, { s: 10, w: 600, f: GREY, a: "middle" });
    if (v.sr) s += srPanel(v.sr);
    return s;
  };

  /* A line chart; variants differ in how series are told apart. */
  R_.chart = function (v) {
    let s = page("#ffffff") + T(20, 44, "Monthly sales", { s: 13, w: 700 }) +
      `<path d="M40 150h250M40 60v90" stroke="#8a919c"/>`;
    const a = "M40 135L90 120L140 110L190 90L240 80L290 66", b = "M40 140L90 138L140 128L190 130L240 122L290 118";
    const ca = v.ca || "#d1242f", cb = v.cb || "#1a7f37";
    s += `<path d="${a}" fill="none" stroke="${ca}" stroke-width="2.5"${v.dash ? "" : ""}/>` +
      `<path d="${b}" fill="none" stroke="${cb}" stroke-width="2.5"${v.dash ? ' stroke-dasharray="6 4"' : ""}/>`;
    if (v.marks) s += [[90, 120], [190, 90], [290, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${ca}"/>`).join("") +
      [[90, 138], [190, 130], [290, 118]].map(([x, y]) => `<rect x="${x - 3.5}" y="${y - 3.5}" width="7" height="7" fill="${cb}"/>`).join("");
    if (v.direct) s += T(250, 60, "Online", { s: 10.5, w: 700, f: INK }) + T(250, 112, "In store", { s: 10.5, w: 700, f: INK });
    if (v.legend === "dots") s += `<circle cx="60" cy="176" r="5" fill="${ca}"/><circle cx="90" cy="176" r="5" fill="${cb}"/>`;
    if (v.legend === "text") s += R(54, 170, 14, 4, { rx: 0, fill: ca }) + T(72, 176, "Online", { s: 10 }) + R(120, 170, 14, 4, { rx: 0, fill: cb }) + T(138, 176, "In store", { s: 10 });
    if (v.note) s += T(160, 192, v.note, { s: 10, w: 600, f: GREY, a: "middle" });
    return s;
  };

  /* A phone, upright or turned on its side. */
  R_.orient = function (v) {
    let s = page("#eef0f3");
    if (v.land) {
      s += R(70, 50, 180, 110, { rx: 12, fill: "#1f2328" }) + R(80, 58, 160, 94, { rx: 3, fill: "#ffffff" });
      if (v.variant === "lock") s += T(160, 100, "↻", { s: 22, w: 700, f: GREY, a: "middle" }) + T(160, 122, "Please rotate your device", { s: 10.5, w: 600, a: "middle" });
      else if (v.variant === "sideways") s += `<g transform="rotate(-90 160 105)">` + T(160, 90, "Your boarding pass", { s: 9, w: 700, a: "middle" }) + R(130, 98, 60, 30, { rx: 2, fill: "#e3e6ea" }) + `</g>`;
      else if (v.variant === "cut") s += T(88, 76, "Your boarding pass", { s: 11, w: 700 }) + R(88, 84, 144, 120, { rx: 2, fill: "#e3e6ea" }) + R(80, 140, 160, 12, { rx: 0, fill: "#ffffff" }) + T(160, 149, "(no scrolling)", { s: 8, f: GREY, a: "middle" });
      else if (v.variant === "blank") s += T(160, 108, "Landscape not supported", { s: 10.5, w: 600, f: "#b3261e", a: "middle" });
      else s += T(88, 76, "Your boarding pass", { s: 11, w: 700 }) + R(88, 84, 70, 56, { rx: 2, fill: "#e3e6ea" }) + T(166, 98, "Flight SV 1021", { s: 9.5, w: 600 }) + T(166, 112, "Gate 14 · 09:40", { s: 9.5 }) + T(166, 126, "Seat 22A", { s: 9.5 });
    }
    if (v.note) s += T(160, 186, v.note, { s: 10, w: 600, f: GREY, a: "middle" });
    return s;
  };

  window.renderMock = function (ui, label) {
    const fn = R_[ui.k];
    return fn ? frame(fn(ui), label, { noChrome: ui.k === "reflow" }) : "";
  };
})();
