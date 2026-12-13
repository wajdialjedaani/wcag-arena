/* Draws the UI screen mock-ups used by the UI challenge as inline SVG. */
(function () {
  const FONT = "IBM Plex Sans, Segoe UI, Arial, sans-serif";
  let uid = 0;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function T(x, y, txt, o = {}) {
    return `<text x="${x}" y="${y}" font-size="${o.s || 12}" font-weight="${o.w || 400}" fill="${o.f || "#1f2328"}" text-anchor="${o.a || "start"}"${o.d ? ` text-decoration="${o.d}"` : ""}>${esc(txt)}</text>`;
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

  window.renderMock = function (ui, label) {
    const fn = R_[ui.k];
    return fn ? frame(fn(ui), label, { noChrome: ui.k === "reflow" }) : "";
  };
})();
