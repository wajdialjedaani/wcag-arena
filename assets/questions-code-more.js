/*
 * More code challenge content:
 *  1. a fifth (failing) option for every original "choose" question;
 *  2. new five-option questions, three per POUR principle.
 */
(function () {
  const fifth = {
    "c-img-alt": `<img src="logo.png" alt="image">`,
    "c-label": `<input type="email" name="email"\n       placeholder="Email">`,
    "c-button": `<button type="button" tabindex="-1"\n        onclick="save()">Save</button>`,
    "c-focus": `button:focus {\n  outline: 1px dotted #f0f0f0; /* on white */\n}`,
    "c-icon-btn": `<button type="button">\n  <img src="close.svg" alt="">\n</button>`,
    "c-lang": `<html lang="">`,
    "c-contrast": `p {\n  color: #8a8a8a; /* 3.4:1 */\n  background: #ffffff;\n}`,
    "c-link": `<a href="/report-2026.pdf">PDF</a>`,
    "c-error": `<input id="phone" type="tel">\n<span class="icon-error"></span>`,
    "c-captions": `<video src="intro.mp4" controls>\n  <track kind="chapters" src="intro.vtt">\n</video>`,
    "c-target": `.toolbar { display: flex; gap: 1px; }\n.toolbar button {\n  width: 20px; height: 20px;\n}`,
    "c-obscured": `.chat-widget {\n  position: fixed; bottom: 0; right: 0;\n  width: 360px; height: 480px;\n}\n/* always open, covers focused links */`,
    "c-auth": `<label for="pw">Password</label>\n<input type="password" id="pw">\n<label for="sum">What is 17 × 6 − 9?</label>\n<input id="sum">`,
    "c-drag": `<li draggable="true">\n  Write report\n  <!-- touch: long-press, then drag -->\n</li>`,
    "c-autocomplete": `<label for="fn">First name</label>\n<input id="fn" name="fname"\n       autocomplete="fname">`,
    "c-zoom": `<meta name="viewport"\n  content="width=device-width, maximum-scale=1.5">`,
    "c-flash": `.hero-cta { animation: flash 0.25s infinite; }\n/* a third of the screen, red/white 4×/s */`,
    "p-transcript": `<audio controls src="ep12.mp3"></audio>\n<p>Transcripts are available on request.</p>`,
    "p-reflow": `.sidebar { position: absolute; width: 400px; }\n.main { margin-left: 400px; width: 800px; }`,
    "p-input-border": `input {\n  border: 1px solid #c4c4c4; /* 1.7:1 */\n}`,
    "p-tooltip": `.info:hover::after {\n  content: attr(data-tip);\n}\n/* mouse only; gone when the pointer moves */`,
    "o-skip": `<nav>…40 links…</nav>\n<a class="skip-link" href="#main">Skip to main content</a>\n<main id="main">…</main>`,
    "o-focus-order": `<input id="email" tabindex="2">\n<input id="pw" type="password" tabindex="1">\n<button tabindex="3">Sign in</button>`,
    "o-headings": `<h2>Info</h2>`,
    "o-timeout": `// 10 seconds before: warn\nsetTimeout(() => showDialog(\n  "Signing out in 10 seconds…",\n  { button: "Stay signed in" }\n), 20 * 60 * 1000 - 10 * 1000);`,
    "o-carousel": `setInterval(nextSlide, 4000);\nslider.onmouseenter = stopSlides; // mouse only`,
    "u-lang-parts": `<p lang="ar">We say أهلًا وسهلًا to every visitor.</p>`,
    "u-on-input": `<label>\n  <input type="checkbox" onchange="this.form.submit()">\n  In stock only\n</label>`,
    "u-consistent-id": `<!-- Home -->\n<button aria-label="Search">🔍</button>\n<!-- Help centre -->\n<button aria-label="Look up">🔎</button>`,
    "u-consistent-help": `<!-- Home -->\n<header>… <a>Call us</a> <button>Chat</button></header>\n<!-- Checkout -->\n<main>… <button>Chat</button></main>\n<footer><a>Call us</a></footer>`,
    "u-error-suggestion": `<p id="dob-err">Please try again.</p>`,
    "u-error-prevention": `<label><input type="checkbox" checked> I am sure</label>\n<button onclick="sendTransfer()">Send</button>`,
    "r-checkbox": `<img src="checked.svg" onclick="toggle(this)">\nSubscribe to newsletter`,
    "r-toggle": `<button type="button" aria-pressed="true">🔇</button>`,
    "r-tabs": `<div role="tablist">\n  <button role="tab">Details</button>\n  <button role="tab">Reviews</button>\n</div>`,
    "r-switch": `<button type="button" role="switch"\n        aria-checked="true">\n  <span class="knob"></span>\n</button>`,
    "r-cart": `<div role="status" hidden>Added to cart</div>`,
    "r-autosave": `<p aria-live="polite">\n  <img src="saved-tick.svg">\n</p>`,
    "r-alert": `<div role="alert"></div>\n<!-- the message text is never added -->`
  };
  window.CODE_QUESTIONS.forEach((q) => {
    if (q.type === "choose" && fifth[q.id] && q.options.length === 4) q.options.push({ code: fifth[q.id] });
  });

  window.CODE_QUESTIONS.push(
    /* ---------- Perceivable ---------- */
    {
      id: "p-headings", type: "choose", sc: "1.3.1", dis: ["blind", "cognitive"],
      prompt: { en: "“Delivery” is shown as a large, bold section title. Which markup gives it real heading structure?",
                ar: "تظهر «Delivery» عنوانَ قسم كبيرًا وعريضًا. أي ترميز يمنحه بنية عنوان حقيقية؟" },
      options: [
        { code: `<p class="h2">Delivery</p>` },
        { code: `<div style="font-size: 24px;\n            font-weight: 700">Delivery</div>` },
        { ok: true, code: `<h2>Delivery</h2>` },
        { code: `<b>Delivery</b>` },
        { code: `<span role="text">Delivery</span>` }
      ],
      explain: {
        en: "Information conveyed by presentation must be available in code. A styled <p>, <div>, <b> or <span> looks like a heading but isn't one, so screen reader users can't list or jump to it. Use a real heading element (<h2>).",
        ar: "المعلومات التي يُعبَّر عنها بالتنسيق يجب أن تكون متاحة في الشيفرة. العناصر <p> أو <div> أو <b> أو <span> المنسقة تبدو كعنوان لكنها ليست عنوانًا، فلا يستطيع مستخدمو قارئ الشاشة عرضها أو القفز إليها. استخدم عنصر عنوان حقيقيًا (<h2>)."
      }
    },
    {
      id: "p-link-color", type: "choose", sc: "1.4.1", dis: ["colorblind", "lowvision"],
      prompt: { en: "Links sit inside paragraphs of dark grey text. Which style makes them distinguishable without relying on colour?",
                ar: "توجد روابط داخل فقرات بنص رمادي داكن. أي تنسيق يجعلها مميّزة دون الاعتماد على اللون؟" },
      options: [
        { code: `p a {\n  color: #1f5fbf;\n  text-decoration: none;\n}` },
        { code: `p a { text-decoration: none; }\np a:hover { text-decoration: underline; }` },
        { ok: true, code: `p a {\n  color: #1f5fbf;\n  text-decoration: underline;\n}` },
        { code: `p a {\n  color: #d1242f;\n  text-decoration: none;\n}` },
        { code: `p a {\n  color: #3a3a3a; /* body text is #333 */\n  text-decoration: none;\n}` }
      ],
      explain: {
        en: "If colour is the only difference, people with colour vision deficiency or low vision can't find the links. An underline (or another non-colour cue) works for everyone. Underlining only on hover doesn't help touch or keyboard users.",
        ar: "إذا كان اللون هو الفرق الوحيد فلن يجد المصابون بعمى الألوان أو ضعف البصر الروابط. الخط السفلي (أو أي إشارة غير لونية) يناسب الجميع. أما إظهار الخط عند التمرير فقط فلا يفيد مستخدمي اللمس أو لوحة المفاتيح."
      }
    },
    {
      id: "p-decorative", type: "choose", sc: "1.1.1", dis: ["blind"],
      prompt: { en: "A purely decorative swirl sits between two sections. Which markup is right for screen reader users?",
                ar: "زخرفة دوّامية بحتة تقع بين قسمين. أي ترميز صحيح لمستخدمي قارئ الشاشة؟" },
      options: [
        { code: `<img src="swirl.png">` },
        { code: `<img src="swirl.png" alt="swirl.png">` },
        { ok: true, code: `<img src="swirl.png" alt="">` },
        { code: `<img src="swirl.png" alt="Decorative swirl image graphic">` },
        { code: `<img src="swirl.png" alt=" ">` }
      ],
      explain: {
        en: "Decorative images should be ignored by assistive technology: give them an empty alt=\"\" (no space). Missing alt makes screen readers announce the file name; a description of decoration is just noise.",
        ar: "يجب أن تتجاهل التقنيات المساعدة الصور الزخرفية: أعطها alt=\"\" فارغًا (بلا مسافة). غياب alt يجعل قارئ الشاشة يعلن اسم الملف، ووصف الزخرفة مجرد ضجيج."
      }
    },

    /* ---------- Operable ---------- */
    {
      id: "o-title", type: "choose", sc: "2.4.2", dis: ["blind", "cognitive"],
      prompt: { en: "Which page title best describes the payment step of Acme's checkout?",
                ar: "أي عنوان صفحة يصف خطوة الدفع في متجر Acme أفضل وصف؟" },
      options: [
        { code: `<title>Untitled</title>` },
        { code: `<title>Acme</title>\n<!-- same on every page -->` },
        { ok: true, code: `<title>Payment – Checkout – Acme</title>` },
        { code: `<title>page2.html</title>` },
        { code: `<title></title>` }
      ],
      explain: {
        en: "Each page needs a title that describes its topic or purpose. It's the first thing a screen reader announces and the label on browser tabs. Put the most specific part first: “Payment – Checkout – Acme”.",
        ar: "تحتاج كل صفحة إلى عنوان يصف موضوعها أو غرضها. إنه أول ما يعلنه قارئ الشاشة والتسمية الظاهرة على علامات تبويب المتصفح. ضع الجزء الأكثر تحديدًا أولًا: «Payment – Checkout – Acme»."
      }
    },
    {
      id: "o-link-purpose", type: "choose", sc: "2.4.4", dis: ["blind", "cognitive"],
      prompt: { en: "Each product card ends with a link to its page. Which link text tells people where it goes?",
                ar: "تنتهي كل بطاقة منتج برابط إلى صفحته. أي نص رابط يخبر المستخدم إلى أين يقود؟" },
      options: [
        { code: `<a href="/p/trail-runner">More</a>` },
        { code: `<a href="/p/trail-runner">→</a>` },
        { ok: true, code: `<a href="/p/trail-runner">Trail runner: details</a>` },
        { code: `<a href="/p/trail-runner">Learn more</a>\n<!-- same text on all 24 cards -->` },
        { code: `<a href="/p/trail-runner" aria-label="">View</a>` }
      ],
      explain: {
        en: "The purpose of each link must be clear from its text (or text plus context). A list of 24 identical “Learn more” or “More” links is useless to someone navigating by links. An empty aria-label removes the name entirely.",
        ar: "يجب أن يتضح غرض كل رابط من نصه (أو من نصه مع سياقه). قائمة من 24 رابطًا متطابقًا مثل «Learn more» أو «More» عديمة الفائدة لمن يتنقل بالروابط. و aria-label الفارغ يزيل الاسم كليًا."
      }
    },
    {
      id: "o-hover-menu", type: "choose", sc: "2.1.1", dis: ["motor", "blind"],
      prompt: { en: "A “Products” menu shows sub-links. Which version can be opened with the keyboard?",
                ar: "تعرض قائمة «Products» روابط فرعية. أي نسخة يمكن فتحها بلوحة المفاتيح؟" },
      options: [
        { code: `.menu ul { display: none; }\n.menu:hover ul { display: block; }` },
        { code: `<div class="menu"\n     onmouseover="openMenu()">Products</div>` },
        { ok: true, code: `<button type="button" aria-expanded="false"\n        aria-controls="prod-menu">Products</button>\n<ul id="prod-menu" hidden>…</ul>` },
        { code: `<span class="menu" onclick="openMenu()">\n  Products\n</span>` },
        { code: `<a class="menu" tabindex="-1"\n   onclick="openMenu()">Products</a>` }
      ],
      explain: {
        en: "Everything must work from a keyboard. A hover-only menu, or a click handler on an element that can't take focus, locks out keyboard and switch users. A real <button> with aria-expanded opens with Enter or Space and tells screen readers its state.",
        ar: "يجب أن يعمل كل شيء من لوحة المفاتيح. القائمة التي تُفتح بالتمرير فقط، أو معالج نقر على عنصر لا يستقبل التركيز، يُقصي مستخدمي لوحة المفاتيح والمفاتيح البديلة. أما <button> حقيقي مع aria-expanded فيُفتح بـ Enter أو Space ويخبر قارئ الشاشة بحالته."
      }
    },

    /* ---------- Understandable ---------- */
    {
      id: "u-instructions", type: "choose", sc: "3.3.2", dis: ["cognitive", "blind"],
      prompt: { en: "A new password must have at least 12 characters. Which field explains that before people type?",
                ar: "يجب أن تتكون كلمة المرور الجديدة من 12 حرفًا على الأقل. أي حقل يوضح ذلك قبل أن يبدأ المستخدم الكتابة؟" },
      options: [
        { code: `<input type="password"\n       placeholder="New password">` },
        { code: `<label for="pw">New password</label>\n<input type="password" id="pw">\n<!-- rule shown only after an error -->` },
        { ok: true, code: `<label for="pw">New password</label>\n<p id="pw-hint">At least 12 characters.</p>\n<input type="password" id="pw"\n       aria-describedby="pw-hint">` },
        { code: `<label for="pw">New password</label>\n<input type="password" id="pw"\n       title="At least 12 characters">` },
        { code: `<label for="pw">New password *</label>\n<input type="password" id="pw">` }
      ],
      explain: {
        en: "When input has rules, give labels or instructions up front. A visible hint linked with aria-describedby is read with the field. A placeholder disappears, a title tooltip is mouse-only, and showing the rule only after an error makes people fail first.",
        ar: "عندما يكون للإدخال قواعد، قدّم التسميات أو التعليمات مسبقًا. التلميح الظاهر المرتبط بـ aria-describedby يُقرأ مع الحقل. أما النص المؤقت فيختفي، وتلميح title يعمل بالفأرة فقط، وإظهار القاعدة بعد الخطأ يجعل المستخدم يفشل أولًا."
      }
    },
    {
      id: "u-redundant", type: "choose", sc: "3.3.7", dis: ["cognitive", "motor"],
      prompt: { en: "Step 3 of a checkout asks for a billing address. The delivery address was entered in step 1. Which markup meets Redundant Entry?",
                ar: "تطلب الخطوة 3 من الدفع عنوان الفوترة، وقد أُدخل عنوان التوصيل في الخطوة 1. أي ترميز يحقق معيار الإدخال المتكرر؟" },
      options: [
        { code: `<label for="b-street">Street</label>\n<input id="b-street">` },
        { code: `<p>Delivery address: 12 King Fahd Rd</p>\n<label for="b-street">Street (type it again)</label>\n<input id="b-street">` },
        { ok: true, code: `<label>\n  <input type="checkbox" checked>\n  Same as delivery address\n</label>\n<p>12 King Fahd Rd, Riyadh</p>` },
        { code: `<label for="b-street">Street</label>\n<input id="b-street" onpaste="return false">` },
        { code: `<label for="b-street">Street</label>\n<input id="b-street" autocomplete="off">\n<!-- cleared on every step -->` }
      ],
      explain: {
        en: "Information people already gave in the same process must be filled in for them or offered to select, unless re-entering it is essential or needed for security. A “Same as delivery address” option saves effort and errors.",
        ar: "المعلومات التي قدّمها المستخدم في العملية نفسها يجب أن تُعبّأ تلقائيًا أو تُعرض للاختيار، ما لم تكن إعادة إدخالها ضرورية أو مطلوبة لأسباب أمنية. خيار «Same as delivery address» يوفّر الجهد والأخطاء."
      }
    },
    {
      id: "u-focus-change", type: "choose", sc: "3.2.1", dis: ["blind", "motor", "cognitive"],
      prompt: { en: "Which coupon field avoids a change of context when it receives focus?",
                ar: "أي حقل لرمز الخصم يتجنب تغيير السياق عندما يستقبل التركيز؟" },
      options: [
        { code: `<input id="coupon" onfocus="openOffersPopup()">` },
        { code: `<input id="coupon" onfocus="this.form.submit()">` },
        { ok: true, code: `<label for="coupon">Coupon code</label>\n<input id="coupon">\n<a href="/offers">See today's offers</a>` },
        { code: `<input id="coupon"\n       onfocus="window.open('/offers')">` },
        { code: `<input id="coupon"\n       onfocus="chat.focus()">` }
      ],
      explain: {
        en: "Moving focus onto a control must not trigger a change of context: no pop-ups, new windows, submissions or focus jumps. Keyboard and screen reader users tab through everything; let them choose to act.",
        ar: "يجب ألا يؤدي نقل التركيز إلى عنصر تحكم إلى تغيير السياق: لا نوافذ منبثقة ولا نوافذ جديدة ولا إرسال ولا قفز للتركيز. مستخدمو لوحة المفاتيح وقارئ الشاشة يمرّون على كل شيء بمفتاح Tab؛ دعهم يختارون التصرف."
      }
    },

    /* ---------- Robust ---------- */
    {
      id: "r-dialog", type: "choose", sc: "4.1.2", dis: ["blind"],
      prompt: { en: "Which markup exposes a “Delete file?” modal correctly to assistive technology?",
                ar: "أي ترميز يعرض نافذة «Delete file?» المشروطة بشكل صحيح للتقنيات المساعدة؟" },
      options: [
        { code: `<div class="modal">\n  <h2>Delete file?</h2> …\n</div>` },
        { code: `<div role="dialog">\n  <h2>Delete file?</h2> …\n</div>` },
        { ok: true, code: `<div role="dialog" aria-modal="true"\n     aria-labelledby="dlg-title">\n  <h2 id="dlg-title">Delete file?</h2> …\n</div>` },
        { code: `<div aria-modal="true">\n  <h2>Delete file?</h2> …\n</div>` },
        { code: `<section class="dialog" aria-hidden="true">\n  <h2>Delete file?</h2> …\n</section>` }
      ],
      explain: {
        en: "A modal needs the dialog role, aria-modal and an accessible name (aria-labelledby pointing to its title), or use the native <dialog> element with showModal(). Without them, screen readers don't announce what opened, and aria-hidden hides it entirely.",
        ar: "تحتاج النافذة المشروطة إلى الدور dialog و aria-modal واسم يمكن الوصول إليه (aria-labelledby يشير إلى عنوانها)، أو استخدم العنصر الأصلي ‎<dialog>‎ مع showModal()‎. ومن دونها لا يعلن قارئ الشاشة ما الذي فُتح، و aria-hidden يخفيها كليًا."
      }
    },
    {
      id: "r-slider", type: "choose", sc: "4.1.2", dis: ["blind", "motor"],
      prompt: { en: "Which custom volume control exposes its name, role and value?",
                ar: "أي عنصر تحكم مخصص بمستوى الصوت يُظهر اسمه ودوره وقيمته؟" },
      options: [
        { code: `<div class="slider" style="--v: 60%"></div>` },
        { code: `<div role="slider" tabindex="0"></div>` },
        { ok: true, code: `<div role="slider" tabindex="0" aria-label="Volume"\n     aria-valuemin="0" aria-valuemax="100"\n     aria-valuenow="60"></div>` },
        { code: `<div role="slider" tabindex="0" aria-label="Volume"\n     aria-valuenow="0"></div>\n<!-- never updated while dragging -->` },
        { code: `<div aria-label="Volume" tabindex="0"\n     data-value="60"></div>` }
      ],
      explain: {
        en: "Custom widgets must give assistive technology a name, a role and the current value, kept up to date. Easier still: <input type=\"range\"> with a <label> does all of this natively.",
        ar: "يجب أن تقدّم العناصر المخصصة للتقنيات المساعدة اسمًا ودورًا وقيمة حالية محدّثة دائمًا. والأسهل: ‎<input type=\"range\">‎ مع ‎<label>‎ يحقق كل ذلك تلقائيًا."
      }
    },
    {
      id: "r-upload", type: "choose", sc: "4.1.3", dis: ["blind", "cognitive"],
      prompt: { en: "A file upload finishes while focus stays on the page. Which markup announces it?",
                ar: "ينتهي رفع ملف بينما يبقى التركيز على الصفحة. أي ترميز يعلن ذلك؟" },
      options: [
        { code: `<p class="upload-done">Upload complete</p>\n<!-- inserted by JavaScript -->` },
        { code: `<progress value="100" max="100"></progress>\n<!-- nothing else -->` },
        { ok: true, code: `<p role="status" id="upload-msg"></p>\n<!-- JavaScript later sets: -->\n<!-- "Upload complete: report.pdf" -->` },
        { code: `<p role="status" aria-hidden="true">\n  Upload complete\n</p>` },
        { code: `<img src="done.svg" class="upload-done">` }
      ],
      explain: {
        en: "Status messages that don't move focus must be exposed through a live region such as role=\"status\". Create it empty on page load, then put the text in it, so screen readers announce it.",
        ar: "رسائل الحالة التي لا تنقل التركيز يجب أن تُعرض عبر منطقة حية مثل role=\"status\". أنشئها فارغة عند تحميل الصفحة ثم ضع النص فيها، لتعلنها برامج قراءة الشاشة."
      }
    }
  );
})();
