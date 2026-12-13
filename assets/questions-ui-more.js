/*
 * More UI screens questions, grouped by POUR principle. Drawn with the "kit", "chart" and "orient"
 * renderers in mockups.js. Each option has a factual description (d) for screen reader users.
 */
(function () {
  const O = (ui, en, ar, ok) => (ok ? { ok: true, ui, d: { en, ar } } : { ui, d: { en, ar } });
  const K = (items, extra) => Object.assign({ k: "kit", items }, extra || {});
  const GREYBTN = { bg: "#f3f4f6", fg: "#1f2328", b: "#8a919c" };

  window.UI_QUESTIONS.push(

  /* ===================== 1. Perceivable ===================== */
  (() => {
    const card = [{ h: "New arrivals", s: 13 }, { img: "Trail runner", sub: "299 SAR", w: 100, ih: 58 }, { btn: "Add to cart" }];
    return {
      id: "ui-alt", sc: "1.1.1", dis: ["blind", "cognitive"],
      prompt: { en: "A product card shows a photo of a red trail running shoe. Which version gives screen reader users a useful text alternative?",
                ar: "تعرض بطاقة منتج صورة حذاء جري أحمر. أي نسخة تمنح مستخدمي قارئ الشاشة بديلًا نصيًا مفيدًا؟" },
      options: [
        O(K(card, { sr: "“image, IMG_2034.jpg”" }), "When the photo is reached, the screen reader says “image, IMG_2034.jpg”.", "عند الوصول إلى الصورة يقول قارئ الشاشة «image, IMG_2034.jpg»."),
        O(K(card, { sr: "“image”" }), "The screen reader says only “image”.", "يقول قارئ الشاشة «image» فقط."),
        O(K(card, { sr: "“Red trail running shoe, side view, image”" }), "The screen reader says “Red trail running shoe, side view, image”.", "يقول قارئ الشاشة «Red trail running shoe, side view, image».", true),
        O(K(card, { sr: "“Click here, image”" }), "The screen reader says “Click here, image”.", "يقول قارئ الشاشة «Click here, image»."),
        O(K(card, { sr: "“graphic, product-photo”" }), "The screen reader says “graphic, product-photo”.", "يقول قارئ الشاشة «graphic, product-photo».")
      ],
      explain: {
        en: "A text alternative must give the same information as the image. A file name, the word “image”, “Click here” or a CSS class name tell a blind shopper nothing about the product. Describe what matters: a red trail running shoe.",
        ar: "يجب أن يقدّم البديل النصي المعلومات نفسها التي تقدمها الصورة. اسم الملف أو كلمة «image» أو «Click here» أو اسم صنف CSS لا تخبر المتسوق الكفيف بشيء عن المنتج. صِف ما يهم: حذاء جري أحمر."
      }
    };
  })(),
  {
    id: "ui-captions", sc: "1.2.2", dis: ["deaf", "cognitive"],
    prompt: { en: "A short video has dialogue and a doorbell that matters to the story. Which player meets the captions requirement?",
              ar: "فيديو قصير فيه حوار وجرس باب مهم للقصة. أي مشغّل يحقق متطلب الترجمة النصية؟" },
    options: [
      O(K([{ video: true, vh: 110 }], { note: "No captions available" }), "Video player with no captions and no CC button.", "مشغّل فيديو بلا ترجمة نصية وبلا زر CC."),
      O(K([{ video: true, vh: 96, ccBtn: true }, { link: "Read the transcript" }], { note: "Transcript link only, no captions" }), "Video with a CC button that does nothing, and a “Read the transcript” link below.", "فيديو مع زر CC لا يعمل، ورابط «Read the transcript» أسفله."),
      O(K([{ video: true, vh: 110, ccBtn: true, ccOn: true, cap: ["[doorbell rings]", "SARA: Who’s there?"] }], { note: "Captions show speakers and sounds" }), "Captions on: “[doorbell rings]” then “SARA: Who’s there?”.", "الترجمة مفعّلة: «[doorbell rings]» ثم «SARA: Who’s there?».", true),
      O(K([{ video: true, vh: 110, ccBtn: true, ccOn: true, cap: ["Who’s there?"] }], { note: "Captions skip the doorbell and speaker" }), "Captions on, but only “Who’s there?”: no doorbell, no speaker name.", "الترجمة مفعّلة لكنها تعرض «Who’s there?» فقط: بلا جرس الباب وبلا اسم المتحدث."),
      O(K([{ video: true, vh: 110, ccBtn: true, ccOn: true, cap: ["who chair"] }], { note: "Unedited auto-captions" }), "Unedited automatic captions that say “who chair” instead of “Who’s there?”.", "ترجمة تلقائية غير محررة تقول «who chair» بدل «Who’s there?».")
    ],
    explain: {
      en: "Captions must be synchronised and accurate, and include who is speaking and important sounds, such as the doorbell. A transcript alone isn't enough for video with audio at Level A, and unedited auto-captions are often wrong.",
      ar: "يجب أن تكون الترجمة النصية متزامنة ودقيقة، وأن تتضمن هوية المتحدث والأصوات المهمة مثل جرس الباب. النص المكتوب وحده لا يكفي لفيديو فيه صوت في المستوى A، والترجمة التلقائية غير المحررة كثيرًا ما تكون خاطئة."
    }
  },
  (() => {
    const pageItems = [{ h: "Your orders" }, { t: "Current", wt: 700, s: 12 }, { skel: 2 }, { t: "Past orders", wt: 700, s: 12 }, { skel: 1 }];
    return {
      id: "ui-structure", sc: "1.3.1", dis: ["blind"],
      prompt: { en: "The orders page looks the same in every version. Which one gives screen reader users the same headings sighted users see?",
                ar: "تبدو صفحة الطلبات متطابقة في كل النسخ. أي نسخة تمنح مستخدمي قارئ الشاشة العناوين نفسها التي يراها المبصرون؟" },
      options: [
        O(K(pageItems, { sr: "Headings list: (none)" }), "The headings list is empty: the titles are only bold text.", "قائمة العناوين فارغة: العناوين مجرد نص عريض."),
        O(K(pageItems, { sr: ["Headings: Your orders (level 1)", "“Current” and “Past orders” are bold text"] }), "Only “Your orders” is a heading; “Current” and “Past orders” are bold text.", "فقط «Your orders» عنوان؛ أما «Current» و«Past orders» فنص عريض."),
        O(K(pageItems, { sr: ["Headings: Your orders (level 1),", "Current (level 2), Past orders (level 2)"] }), "Headings list: Your orders (level 1), Current (level 2), Past orders (level 2).", "قائمة العناوين: Your orders (المستوى 1)، Current (المستوى 2)، Past orders (المستوى 2).", true),
        O(K(pageItems, { sr: ["Headings: Track package, Return item,", "Contact us"] }), "The headings list contains the buttons Track package, Return item and Contact us instead of the titles.", "تحتوي قائمة العناوين على الأزرار Track package وReturn item وContact us بدل العناوين الفعلية."),
        O(K(pageItems, { sr: ["Headings: Free delivery over 200 SAR", "(a promo line), nothing else"] }), "The only heading is a promotional line “Free delivery over 200 SAR”.", "العنوان الوحيد سطر ترويجي «Free delivery over 200 SAR».")
      ],
      explain: {
        en: "Structure that is conveyed visually (big bold section titles) must also be available in code, so screen reader users can list and jump between headings. Only the version whose headings match the visual titles passes.",
        ar: "البنية التي تُنقل بصريًا (عناوين الأقسام الكبيرة العريضة) يجب أن تكون متاحة في الشيفرة أيضًا، ليستطيع مستخدمو قارئ الشاشة عرض العناوين والتنقل بينها. تنجح فقط النسخة التي تطابق عناوينها العناوين المرئية."
      }
    };
  })(),
  {
    id: "ui-text-spacing", sc: "1.4.12", dis: ["cognitive", "lowvision"],
    prompt: { en: "A reader with dyslexia turns on wider line, letter and word spacing. Which card still shows all of its text?",
              ar: "قارئ مصاب بعسر القراءة يفعّل تباعدًا أوسع للأسطر والحروف والكلمات. أي بطاقة ما زالت تعرض نصها كاملًا؟" },
    options: [
      O(K([{ h: "Returns", s: 13 }, { box: ["Free returns within"], bh: 26, lh: 22, ls: 1.4, ws: 4, bg: "#f3f4f6" }], { note: "Fixed height: the rest of the text is cut off" }), "The card keeps a fixed height, so only the first line “Free returns within” is visible.", "تحافظ البطاقة على ارتفاع ثابت، فلا يظهر إلا السطر الأول «Free returns within»."),
      O(K([{ h: "Returns", s: 13 }, { box: ["Free returns within", "30 days of delivery."], bh: 30, lh: 22, ls: 1.4, ws: 4, bg: "#f3f4f6" }, { btn: "Start a return", at: 86 }], { note: "Text runs under the button" }), "The second line of text runs underneath the “Start a return” button.", "يمتد السطر الثاني من النص تحت زر «Start a return»."),
      O(K([{ h: "Returns", s: 13 }, { box: ["Free returns within", "30 days of delivery."], lh: 22, ls: 1.4, ws: 4, bg: "#f3f4f6" }, { btn: "Start a return" }], { note: "The card grows to fit the text" }), "The card grows taller and shows both lines, then the button.", "تزداد البطاقة طولًا وتعرض السطرين كاملين ثم الزر.", true),
      O(K([{ h: "Returns", s: 13 }, { box: ["Free returns wit…"], bh: 26, lh: 22, ls: 1.4, ws: 4, bg: "#f3f4f6" }], { note: "Ends with … and can’t be expanded" }), "The text is truncated with “…” and there is no way to read the rest.", "يُقتطع النص بعلامة «…» ولا توجد وسيلة لقراءة الباقي."),
      O(K([{ h: "Returns", s: 13 }, { box: ["Free returns within", "30 days of delivery."], bh: 34, lh: 22, ls: 1.4, ws: 4, bg: "#f3f4f6" }, { box: "Delivery: 2–4 days", at: 84, bg: "#e3e6ea" }], { note: "Last line hidden behind the next card" }), "The last line of text is hidden behind the next card, “Delivery: 2–4 days”.", "السطر الأخير مخفي خلف البطاقة التالية «Delivery: 2–4 days».")
    ],
    explain: {
      en: "When people increase line height to 1.5, paragraph spacing to 2×, letter spacing to 0.12em and word spacing to 0.16em, no content may be cut off or overlap. Avoid fixed heights and overflow: hidden on text containers; let them grow.",
      ar: "عندما يزيد المستخدم ارتفاع السطر إلى 1.5 وتباعد الفقرات إلى ضعفين وتباعد الحروف إلى 0.12em وتباعد الكلمات إلى 0.16em، يجب ألا يُقص أي محتوى أو يتداخل. تجنّب الارتفاعات الثابتة و overflow: hidden في حاويات النص، ودعها تتمدد."
    }
  },
  (() => {
    const base = (tipAt, note) => K([{ h: "Delivery", s: 13 }, { field: "Delivery date  ⓘ", v: "12/03/2026", w: 150 }, { box: ["Weekdays only. We deliver", "between 9 am and 6 pm."], w: 170, bg: "#22262b", f: "#ffffff", s: 10, at: tipAt }], { note });
    return {
      id: "ui-hover", sc: "1.4.13", dis: ["lowvision", "motor", "cognitive"],
      prompt: { en: "Pointing at or focusing the ⓘ icon shows a tooltip. Which behaviour meets Content on Hover or Focus?",
                ar: "عند الإشارة إلى أيقونة ⓘ أو التركيز عليها يظهر تلميح. أي سلوك يحقق معيار المحتوى عند التمرير أو التركيز؟" },
      options: [
        O(base(66, "Covers the field; Esc does nothing"), "The tooltip covers the date field and pressing Escape does not close it.", "يغطي التلميح حقل التاريخ ولا يُغلق بالضغط على Escape."),
        O(base(96, "Disappears when the pointer moves onto it"), "The tooltip disappears as soon as the pointer moves onto it, so a magnifier user can't read it.", "يختفي التلميح بمجرد انتقال المؤشر إليه، فلا يستطيع مستخدم المكبّر قراءته."),
        O(base(96, "Stays while hovered; Esc closes it; opens on focus"), "The tooltip stays while the pointer is over it, closes with Escape and also opens on keyboard focus.", "يبقى التلميح ما دام المؤشر فوقه، ويُغلق بـ Escape، ويظهر أيضًا عند تركيز لوحة المفاتيح.", true),
        O(base(96, "Vanishes by itself after 1 second"), "The tooltip vanishes by itself after one second.", "يختفي التلميح من تلقاء نفسه بعد ثانية واحدة."),
        O(base(96, "Closes only by clicking a tiny × on it"), "The tooltip can only be closed by clicking a small × in its corner.", "لا يُغلق التلميح إلا بالنقر على علامة × صغيرة في زاويته.")
      ],
      explain: {
        en: "Extra content on hover or focus must be dismissible without moving the pointer or focus (Escape), hoverable (you can move the pointer onto it) and persistent (it stays until you leave, dismiss it or it's no longer valid).",
        ar: "المحتوى الإضافي عند التمرير أو التركيز يجب أن يكون قابلًا للإغلاق دون تحريك المؤشر أو التركيز (Escape)، وقابلًا للتمرير فوقه، ومستمرًا (يبقى حتى تغادره أو تغلقه أو يفقد صلاحيته)."
      }
    };
  })(),
  {
    id: "ui-orientation", sc: "1.3.4", dis: ["motor", "lowvision"],
    prompt: { en: "A traveller's phone is mounted sideways (landscape) on their wheelchair. Which boarding-pass screen works for them?",
              ar: "هاتف مسافر مثبّت بالعرض (أفقيًا) على كرسيه المتحرك. أي شاشة لبطاقة الصعود تعمل له؟" },
    options: [
      O({ k: "orient", land: true, variant: "lock", note: "Landscape: “Please rotate your device”" }, "In landscape the app shows only “Please rotate your device”.", "في الوضع الأفقي لا يعرض التطبيق إلا «Please rotate your device»."),
      O({ k: "orient", land: true, variant: "sideways", note: "Content stays rotated sideways" }, "The boarding pass stays drawn sideways, so it reads vertically.", "تبقى بطاقة الصعود مرسومة بشكل جانبي فتُقرأ عموديًا."),
      O({ k: "orient", land: true, variant: "adapt", note: "Layout adapts to landscape" }, "The layout adapts: QR code on the left, flight, gate and seat on the right.", "يتكيّف التخطيط: رمز QR على اليسار، والرحلة والبوابة والمقعد على اليمين.", true),
      O({ k: "orient", land: true, variant: "cut", note: "Portrait layout, cut off, no scrolling" }, "The portrait layout is cut off at the bottom and can't be scrolled.", "يُقص تخطيط الوضع العمودي من الأسفل ولا يمكن تمريره."),
      O({ k: "orient", land: true, variant: "blank", note: "“Landscape not supported”" }, "The screen says “Landscape not supported” and nothing else.", "تقول الشاشة «Landscape not supported» ولا شيء غير ذلك.")
    ],
    explain: {
      en: "Content must not be restricted to one orientation unless that orientation is essential. A boarding pass works in both. Some people can't rotate their device because it's fixed to a mount.",
      ar: "يجب ألا يُقيّد المحتوى باتجاه واحد إلا إذا كان ذلك الاتجاه ضروريًا. بطاقة الصعود تعمل في الاتجاهين. بعض الناس لا يستطيعون تدوير أجهزتهم لأنها مثبتة على حامل."
    }
  },
  {
    id: "ui-chart", sc: "1.4.1", dis: ["colorblind", "lowvision"],
    prompt: { en: "Which chart lets someone who can't tell red from green know which line is online sales?",
              ar: "أي مخطط يتيح لمن لا يميّز الأحمر من الأخضر معرفة أي خط يمثل المبيعات عبر الإنترنت؟" },
    options: [
      O({ k: "chart", legend: "dots", note: "Legend: a red dot and a green dot" }, "Red and green lines; the legend is just a red dot and a green dot.", "خطان أحمر وأخضر؛ والمفتاح مجرد نقطة حمراء ونقطة خضراء."),
      O({ k: "chart", legend: "text", note: "Legend names, lines differ only by colour" }, "Red and green solid lines with a colour legend: red “Online”, green “In store”.", "خطان صلبان أحمر وأخضر مع مفتاح لوني: الأحمر «Online» والأخضر «In store»."),
      O({ k: "chart", direct: true, dash: true, marks: true, note: "Labels on the lines, dashes and markers" }, "Each line is labelled directly (“Online”, “In store”), one is dashed, and they use circle and square markers.", "كل خط عليه تسمية مباشرة («Online» و«In store»)، وأحدهما متقطع، ولكل منهما علامات دائرية أو مربعة.", true),
      O({ k: "chart", note: "“Red is online”, said in the text above" }, "Red and green lines with no legend; the article says “red is online”.", "خطان أحمر وأخضر بلا مفتاح؛ ويقول المقال «الأحمر للمبيعات عبر الإنترنت»."),
      O({ k: "chart", ca: "#d1242f", cb: "#e8590c", legend: "text", note: "Red vs orange, colour legend" }, "Red and orange solid lines with a colour legend.", "خطان صلبان أحمر وبرتقالي مع مفتاح لوني.")
    ],
    explain: {
      en: "Colour can't be the only way to tell the lines apart. Direct labels, different line styles and marker shapes work for everyone, including people with colour vision deficiency and people printing in black and white.",
      ar: "لا يجوز أن يكون اللون الوسيلة الوحيدة للتمييز بين الخطوط. التسميات المباشرة وأنماط الخطوط المختلفة وأشكال العلامات تناسب الجميع، بمن فيهم المصابون بعمى الألوان ومن يطبع بالأبيض والأسود."
    }
  },

  /* ===================== 2. Operable ===================== */
  (() => {
    const nav = (extra) => [{ nav: ["Acme", "Men", "Women", "Kids", "Sale", "Brands", "Help"], full: true, at: 23, sp: 0 }, { gap: 8 }, { h: "Running shoes" }, { skel: 3 }].concat(extra || []);
    return {
      id: "ui-skip", sc: "2.4.1", dis: ["motor", "blind"],
      prompt: { en: "Every page starts with about 40 menu links. Which version lets keyboard users skip straight to the content?",
                ar: "تبدأ كل صفحة بنحو 40 رابطًا في القائمة. أي نسخة تتيح لمستخدمي لوحة المفاتيح تخطيها مباشرة إلى المحتوى؟" },
      options: [
        O(K(nav(), { note: "1st Tab: logo, then 38 more links before the content" }), "The first Tab press goes to the logo, then through 38 more menu links before the content.", "أول ضغطة Tab تذهب إلى الشعار ثم إلى 38 رابطًا آخر قبل المحتوى."),
        O(K(nav([{ link: "Skip to content", at: 162 }]), { note: "“Skip to content” is at the bottom" }), "A “Skip to content” link exists, but at the bottom of the page.", "يوجد رابط «Skip to content» لكن في أسفل الصفحة."),
        O(K([{ row: [{ btn: "Skip to main content", focus: true, s: 10.5, h: 22 }], at: 28 }, { nav: ["Acme", "Men", "Women", "Kids", "Sale", "Help"], full: true }, { h: "Running shoes" }, { skel: 2 }], { note: "1st Tab shows “Skip to main content”" }), "The first Tab press shows a focused “Skip to main content” link above the menu.", "أول ضغطة Tab تُظهر رابط «Skip to main content» مركّزًا عليه فوق القائمة.", true),
        O(K(nav(), { note: "Skip link goes to the start of the menu" }), "A skip link exists but jumps to the start of the menu, not the content.", "يوجد رابط تخطٍ لكنه يقفز إلى بداية القائمة لا إلى المحتوى."),
        O(K(nav(), { note: "Skip link has display:none: Tab never reaches it" }), "The skip link is hidden with display:none, so the keyboard never reaches it.", "رابط التخطي مخفي بـ display:none، فلا تصل إليه لوحة المفاتيح أبدًا.")
      ],
      explain: {
        en: "A mechanism to bypass repeated blocks (a skip link, plus landmarks and headings) saves keyboard and switch users dozens of key presses on every page. It must come first and lead to the main content.",
        ar: "وسيلة تجاوز الكتل المتكررة (رابط تخطٍّ مع المعالم والعناوين) توفّر على مستخدمي لوحة المفاتيح والمفاتيح البديلة عشرات الضغطات في كل صفحة. ويجب أن تأتي أولًا وأن تقود إلى المحتوى الرئيسي."
      }
    };
  })(),
  (() => {
    const form = (a, b, c, d) => K([{ h: "Sign in" }, { field: "Email", n: a }, { field: "Password", n: b }, { row: [{ btn: "Sign in", n: c }, { link: "Forgot password?", n: d }], rg: 14 }], { note: "Orange numbers show the Tab order" });
    return {
      id: "ui-focus-order", sc: "2.4.3", dis: ["motor", "blind", "cognitive"],
      prompt: { en: "The numbers show where keyboard focus goes with each Tab press. Which form has a logical focus order?",
                ar: "تُظهر الأرقام مكان تركيز لوحة المفاتيح مع كل ضغطة Tab. أي نموذج يتبع ترتيب تركيز منطقيًا؟" },
      options: [
        O(form(1, 3, 2, 4), "Focus order: Email, then Sign in, then Password, then Forgot password.", "ترتيب التركيز: البريد ثم زر الدخول ثم كلمة المرور ثم Forgot password."),
        O(form(2, 1, 3, 4), "Focus order: Password first, then Email, then Sign in.", "ترتيب التركيز: كلمة المرور أولًا ثم البريد ثم زر الدخول."),
        O(form(1, 2, 3, 4), "Focus order: Email, Password, Sign in, Forgot password.", "ترتيب التركيز: البريد، كلمة المرور، زر الدخول، Forgot password.", true),
        O(form(4, 3, 2, 1), "Focus order runs backwards: Forgot password, Sign in, Password, Email.", "يسير ترتيب التركيز معكوسًا: Forgot password، زر الدخول، كلمة المرور، البريد."),
        O(form(2, 4, 1, 3), "Focus order: Sign in first, then Email, then Forgot password, then Password.", "ترتيب التركيز: زر الدخول أولًا ثم البريد ثم Forgot password ثم كلمة المرور.")
      ],
      explain: {
        en: "Focus must move in an order that preserves meaning: here, top to bottom, the same as you read it. Jumping around confuses keyboard and screen reader users and can make them submit before filling in a field.",
        ar: "يجب أن ينتقل التركيز بترتيب يحافظ على المعنى: هنا من الأعلى إلى الأسفل كما تقرأ. القفز هنا وهناك يربك مستخدمي لوحة المفاتيح وقارئ الشاشة وقد يجعلهم يرسلون النموذج قبل تعبئة حقل."
      }
    };
  })(),
  (() => {
    const bg = [{ h: "Visa application" }, { field: "Passport number", v: "A1234…" }, { skel: 3 }];
    const dlg = (title, text, btns, h) => ({ h: h || 96, items: [{ h: title, s: 12.5 }].concat(text.map((l) => ({ t: l, s: 10.5, sp: 2 }))).concat(btns ? [{ gap: 4 }, { row: btns }] : []) });
    return {
      id: "ui-timeout", sc: "2.2.1", dis: ["cognitive", "motor", "lowvision"],
      prompt: { en: "A long application form signs people out after 20 minutes of inactivity. Which screen meets Timing Adjustable?",
                ar: "نموذج طلب طويل يُخرج المستخدم بعد 20 دقيقة من عدم النشاط. أي شاشة تحقق معيار التوقيت القابل للتعديل؟" },
      options: [
        O(K(bg, { dialog: dlg("Session expired", ["Your answers were not saved."], [{ btn: "Start again" }]) }), "Dialog after the time ran out: “Session expired. Your answers were not saved.” with a “Start again” button.", "نافذة بعد انتهاء الوقت: «Session expired. Your answers were not saved.» مع زر «Start again»."),
        O(K([{ box: "You have 20 minutes to finish this form.", bg: "#fff4d6", icon: "!", ic: "#8a5a00" }].concat(bg)), "A notice at the top: “You have 20 minutes to finish this form.” No way to extend.", "تنبيه في الأعلى: «You have 20 minutes to finish this form.» دون وسيلة للتمديد."),
        O(K(bg, { dialog: dlg("Still there?", ["You’ll be signed out in 2 minutes."], [{ btn: "Stay signed in" }, Object.assign({ btn: "Sign out" }, GREYBTN)]) }), "Dialog 2 minutes before: “You’ll be signed out in 2 minutes.” with “Stay signed in” and “Sign out” buttons.", "نافذة قبل دقيقتين: «You’ll be signed out in 2 minutes.» مع زري «Stay signed in» و«Sign out».", true),
        O(K(bg, { dialog: dlg("Still there?", ["Signing out in 10 seconds…"], [{ btn: "Stay signed in" }]) }), "Warning that appears only 10 seconds before sign-out, with a “Stay signed in” button.", "تحذير يظهر قبل الخروج بعشر ثوانٍ فقط، مع زر «Stay signed in»."),
        O(K(bg, { dialog: dlg("Session ending soon", ["This message closes in 5 seconds."], null, 70) }), "A “Session ending soon” message with no buttons that closes itself after 5 seconds.", "رسالة «Session ending soon» بلا أزرار تُغلق تلقائيًا بعد 5 ثوانٍ.")
      ],
      explain: {
        en: "For a time limit, people must be able to turn it off, adjust it, or be warned and extend it with a simple action, with at least 20 seconds to respond. A 10-second warning or a message after the fact is too late.",
        ar: "في المهلة الزمنية يجب أن يستطيع المستخدم إيقافها أو تعديلها، أو أن يُنبَّه ويمددها بإجراء بسيط مع 20 ثانية على الأقل للاستجابة. التحذير قبل 10 ثوانٍ أو الرسالة بعد انتهاء الوقت متأخران جدًا."
      }
    };
  })(),
  (() => {
    const slide = (extra, note) => K([{ box: ["SUMMER SALE", "Up to 50% off sandals"], bh: 66, bg: "#1f5fbf", f: "#ffffff", w2: 700, s: 13 }, { row: [{ chip: "●" }, { chip: "○" }, { chip: "○" }].concat(extra || []) }, { skel: 2 }], { note });
    return {
      id: "ui-carousel", sc: "2.2.2", dis: ["cognitive", "lowvision", "seizure"],
      prompt: { en: "The home page has a banner that changes slide every 4 seconds. Which version meets Pause, Stop, Hide?",
                ar: "في الصفحة الرئيسية شريط يغيّر الشريحة كل 4 ثوانٍ. أي نسخة تحقق معيار الإيقاف المؤقت والإيقاف والإخفاء؟" },
      options: [
        O(slide([], "Rotates forever; no controls"), "The banner rotates forever with no controls.", "يدور الشريط إلى الأبد بلا أي أدوات تحكم."),
        O(slide([Object.assign({ btn: "‹", w: 28 }, GREYBTN), Object.assign({ btn: "›", w: 28 }, GREYBTN)], "Arrows, but it keeps rotating"), "Previous and next arrows, but the banner keeps rotating.", "سهمان للسابق والتالي، لكن الشريط يستمر في الدوران."),
        O(slide([Object.assign({ btn: "❚❚ Pause", focus: true }, GREYBTN)], "Pause button; also pauses on hover and focus"), "A visible “Pause” button; rotation also pauses on hover and keyboard focus.", "زر «Pause» ظاهر؛ ويتوقف الدوران أيضًا عند التمرير وتركيز لوحة المفاتيح.", true),
        O(slide([], "Stops on its own after 60 seconds"), "No controls; the banner stops by itself after 60 seconds.", "بلا أدوات تحكم؛ يتوقف الشريط من تلقاء نفسه بعد 60 ثانية."),
        O(slide([], "Pauses only on mouse hover"), "No button; rotation pauses only while the mouse hovers over it.", "بلا زر؛ يتوقف الدوران فقط عند تمرير الفأرة فوقه.")
      ],
      explain: {
        en: "Content that moves automatically for more than 5 seconds next to other content needs a way to pause, stop or hide it, and that control must work for keyboard users too. Stopping after 60 seconds or pausing on mouse hover isn't enough.",
        ar: "المحتوى الذي يتحرك تلقائيًا لأكثر من 5 ثوانٍ بجانب محتوى آخر يحتاج إلى وسيلة لإيقافه مؤقتًا أو إيقافه أو إخفائه، ويجب أن تعمل هذه الوسيلة لمستخدمي لوحة المفاتيح أيضًا. التوقف بعد 60 ثانية أو عند تمرير الفأرة لا يكفي."
      }
    };
  })(),
  (() => {
    const s = (sr) => K([{ h: "Help centre" }, { row: [{ field: "", ph: "How do I return an item?", w: 190 }, { btn: "Search", w: 70 }] }, { skel: 2 }], { sr });
    return {
      id: "ui-label-name", sc: "2.5.3", dis: ["motor", "blind"],
      prompt: { en: "A voice control user says “click Search”. Which button's accessible name lets that work?",
                ar: "يقول مستخدم التحكم الصوتي «انقر Search». أي زر يتيح اسمه الذي يمكن الوصول إليه نجاح ذلك؟" },
      options: [
        O(s("“Find articles, button”"), "The button shows “Search”, but its accessible name is “Find articles”.", "يظهر على الزر «Search» لكن اسمه الذي يمكن الوصول إليه «Find articles»."),
        O(s("“Magnifier, button”"), "The button shows “Search”, but its accessible name is “Magnifier”.", "يظهر على الزر «Search» لكن اسمه «Magnifier»."),
        O(s("“Search, button”"), "The button shows “Search” and its accessible name is “Search”.", "يظهر على الزر «Search» واسمه الذي يمكن الوصول إليه «Search».", true),
        O(s("“Submit query, button”"), "The button shows “Search”, but its accessible name is “Submit query”.", "يظهر على الزر «Search» لكن اسمه «Submit query»."),
        O(s("“Go, button”"), "The button shows “Search”, but its accessible name is “Go”.", "يظهر على الزر «Search» لكن اسمه «Go».")
      ],
      explain: {
        en: "When a control has visible text, its accessible name must contain that text, ideally at the start. Otherwise voice control users who say what they see get no match, and screen reader users hear different words from the screen.",
        ar: "عندما يحمل عنصر التحكم نصًا ظاهرًا، يجب أن يتضمن اسمه الذي يمكن الوصول إليه ذلك النص، ويُفضّل أن يبدأ به. وإلا فلن يجد مستخدمو التحكم الصوتي تطابقًا عندما ينطقون ما يرونه، وسيسمع مستخدمو قارئ الشاشة كلمات مختلفة عمّا على الشاشة."
      }
    };
  })(),
  (() => {
    const f = (a, b) => K([{ h: a, s: 13 }, { field: "Street", v: "12 King Fahd Rd" }, { h: b, s: 13 }, { field: "Card number", v: "•••• 4242" }]);
    return {
      id: "ui-headings", sc: "2.4.6", dis: ["blind", "cognitive"],
      prompt: { en: "A checkout page has two sections: where to deliver, and how to pay. Which headings describe them?",
                ar: "في صفحة الدفع قسمان: مكان التوصيل وطريقة الدفع. أي عناوين تصفهما؟" },
      options: [
        O(f("Section 1", "Section 2"), "Headings “Section 1” and “Section 2”.", "العنوانان «Section 1» و«Section 2»."),
        O(f("Info", "More info"), "Headings “Info” and “More info”.", "العنوانان «Info» و«More info»."),
        O(f("Delivery address", "Payment"), "Headings “Delivery address” and “Payment”.", "العنوانان «Delivery address» و«Payment».", true),
        O(f("Step", "Step"), "Both headings say “Step”.", "كلا العنوانين «Step»."),
        O(f("Fill this in", "Next part"), "Headings “Fill this in” and “Next part”.", "العنوانان «Fill this in» و«Next part».")
      ],
      explain: {
        en: "Headings and labels must describe their topic or purpose. Screen reader users often move by headings alone, and people with cognitive disabilities scan them to know where they are.",
        ar: "يجب أن تصف العناوين والتسميات موضوعها أو غرضها. كثيرًا ما يتنقل مستخدمو قارئ الشاشة بالعناوين وحدها، ويستعرضها ذوو الإعاقات الإدراكية لمعرفة موضعهم."
      }
    };
  })(),
  (() => {
    const b = (bg, f, note, label) => K([{ box: [label || "⚡ FLASH SALE ⚡"], bh: 54, bg, f, w2: 700, s: 15 }, { skel: 3 }], { note });
    return {
      id: "ui-flash", sc: "2.3.1", dis: ["seizure"],
      prompt: { en: "Which banner animation is safe for people with photosensitive epilepsy?",
                ar: "أي حركة للشريط آمنة للمصابين بالصرع الحساس للضوء؟" },
      options: [
        O(b("#d1242f", "#ffffff", "Whole banner flashes red/white 6 times a second"), "The whole banner flashes between red and white 6 times a second.", "يومض الشريط كله بين الأحمر والأبيض 6 مرات في الثانية."),
        O(b("#000000", "#ffffff", "Large photo strobes black/white 4 times a second", "▓▓ NEW DROP ▓▓"), "A large photo strobes between black and white 4 times a second.", "صورة كبيرة تومض بين الأسود والأبيض 4 مرات في الثانية."),
        O(b("#1f5fbf", "#ffffff", "Fades in once over 1 second, then stays still", "Flash sale today"), "The banner fades in once over one second and then stays still.", "يظهر الشريط تدريجيًا مرة واحدة خلال ثانية ثم يبقى ثابتًا.", true),
        O(b("#ffd400", "#000000", "Full screen flashes 10 times a second when you win", "YOU WIN!"), "When you win, the full screen flashes 10 times a second.", "عند الفوز تومض الشاشة كلها 10 مرات في الثانية."),
        O(b("#d1242f", "#ffffff", "Big red “SALE” blinks 5 times a second", "SALE"), "A big saturated red “SALE” banner blinks 5 times a second.", "شريط «SALE» أحمر مشبع كبير يومض 5 مرات في الثانية.")
      ],
      explain: {
        en: "Nothing may flash more than three times in any one second unless it's below the general and red flash thresholds (very small or low contrast). Large, high-contrast or saturated red flashing at 3–60 Hz can trigger seizures. A single fade is safe.",
        ar: "لا يجوز أن يومض أي شيء أكثر من ثلاث مرات في الثانية الواحدة إلا إذا كان أقل من حدّي الوميض العام والأحمر (صغير جدًا أو منخفض التباين). الوميض الكبير أو عالي التباين أو الأحمر المشبع بتردد 3 إلى 60 هرتز قد يسبب نوبات. الظهور التدريجي مرة واحدة آمن."
      }
    };
  })(),
  (() => {
    const p = (focus, note) => K([{ img: "Trail runner", sub: "299 SAR", w: 90, ih: 52 }, { t: "Size", wt: 700 }, { row: ["40", "41", "42", "43", "44"].map((x, i) => ({ chip: x, bg: i === 2 ? "#1f5fbf" : "#eef0f3", fg: i === 2 ? "#ffffff" : "#1f2328", focus: focus && i === 2 })) }, { btn: "Add to cart" }], { note });
    return {
      id: "ui-keyboard", sc: "2.1.1", dis: ["motor", "blind"],
      prompt: { en: "Shoppers pick a shoe size from a row of size buttons. Which version works with a keyboard alone?",
                ar: "يختار المتسوقون مقاس الحذاء من صف أزرار المقاسات. أي نسخة تعمل بلوحة المفاتيح وحدها؟" },
      options: [
        O(p(false, "Sizes can only be picked with a mouse click"), "Sizes can only be selected by clicking with a mouse.", "لا يمكن اختيار المقاسات إلا بالنقر بالفأرة."),
        O(p(false, "Tab skips the size buttons entirely"), "Pressing Tab skips over the size buttons entirely.", "الضغط على Tab يتخطى أزرار المقاسات كليًا."),
        O(p(true, "Tab to sizes, arrows to move, Space to pick"), "Tab reaches the sizes, arrow keys move between them and Space selects; focus is visible on size 42.", "يصل Tab إلى المقاسات، وتنقل الأسهم بينها، ويختار Space؛ والتركيز ظاهر على المقاس 42.", true),
        O(p(false, "Sizes get focus, but Enter and Space do nothing"), "The sizes receive focus, but Enter and Space don't select them.", "تستقبل المقاسات التركيز، لكن Enter وSpace لا يختارانها."),
        O(p(false, "Size menu opens only on mouse hover"), "The size list opens only when the mouse hovers over it.", "لا تُفتح قائمة المقاسات إلا عند تمرير الفأرة فوقها.")
      ],
      explain: {
        en: "All functionality must be operable through a keyboard interface. Use native buttons or radio buttons (or the ARIA radio group pattern) so the sizes can be reached and chosen without a mouse.",
        ar: "يجب أن تكون كل الوظائف قابلة للتشغيل عبر لوحة المفاتيح. استخدم أزرارًا أو أزرار اختيار أصلية (أو نمط مجموعة أزرار الاختيار في ARIA) ليمكن الوصول إلى المقاسات واختيارها دون فأرة."
      }
    };
  })(),

  /* ===================== 3. Understandable ===================== */
  (() => {
    const ar = (note, sr) => K([{ t: "متجر أكمي", wt: 700, s: 15, x: 200 }, { t: "مرحبًا بك في متجرنا", s: 12, x: 160 }, { skel: 2 }], { note, sr });
    return {
      id: "ui-lang", sc: "3.1.1", dis: ["blind", "cognitive"],
      prompt: { en: "An Arabic-language shop page is read by a screen reader. Which version sets the page language so the text is pronounced correctly?",
                ar: "يقرأ قارئ الشاشة صفحة متجر باللغة العربية. أي نسخة تحدد لغة الصفحة فتُنطق النصوص بشكل صحيح؟" },
      options: [
        O(ar('Code: <html lang="en">', "English voice spells it: “em, ar, ha, ba…”"), "The page code says lang=\"en\"; an English voice tries to read the Arabic and spells it out.", "شيفرة الصفحة تقول lang=\"en\"؛ فيحاول صوت إنجليزي قراءة العربية ويتهجّاها."),
        O(ar("Code: no lang attribute", "Default English voice: garbled"), "No lang attribute; the screen reader uses its default English voice and the Arabic is garbled.", "بلا سمة lang؛ فيستخدم قارئ الشاشة صوته الإنجليزي الافتراضي وتصبح العربية غير مفهومة."),
        O(ar('Code: <html lang="ar" dir="rtl">', "Arabic voice: “متجر أكمي، مرحبًا بك في متجرنا”"), "lang=\"ar\" and dir=\"rtl\"; an Arabic voice reads “متجر أكمي، مرحبًا بك في متجرنا” correctly.", "السمتان lang=\"ar\" و dir=\"rtl\"؛ فيقرأ صوت عربي «متجر أكمي، مرحبًا بك في متجرنا» بشكل صحيح.", true),
        O(ar('Code: <html lang="fr">', "French voice, wrong pronunciation"), "lang=\"fr\"; a French voice reads the Arabic with wrong pronunciation.", "السمة lang=\"fr\"؛ فيقرأ صوت فرنسي العربية بنطق خاطئ."),
        O(ar('Code: lang="ar" only on the logo', "Logo in Arabic, rest in an English voice"), "Only the logo has lang=\"ar\"; the rest of the page is read with an English voice.", "الشعار وحده عليه lang=\"ar\"؛ وتُقرأ بقية الصفحة بصوت إنجليزي.")
      ],
      explain: {
        en: "The default human language of each page must be set in code (<html lang>). Screen readers, braille displays and translation tools use it to pick the right voice, pronunciation and rules. For Arabic, also set dir=\"rtl\".",
        ar: "يجب تحديد اللغة البشرية الافتراضية لكل صفحة في الشيفرة (‎<html lang>‎). تستخدمها برامج قراءة الشاشة وأجهزة برايل وأدوات الترجمة لاختيار الصوت والنطق والقواعد الصحيحة. وللعربية حدّد أيضًا dir=\"rtl\"."
      }
    };
  })(),
  (() => {
    const s = (items, note) => K([{ h: "Filter products" }].concat(items), { note });
    return {
      id: "ui-on-input", sc: "3.2.2", dis: ["blind", "lowvision", "cognitive"],
      prompt: { en: "Shoppers change a setting on a product list. Which version avoids an unexpected change of context?",
                ar: "يغيّر المتسوقون إعدادًا في قائمة المنتجات. أي نسخة تتجنب تغيير السياق بشكل غير متوقع؟" },
      options: [
        O(s([{ field: "Country", v: "Saudi Arabia   ▾", w: 180 }], "Choosing a country instantly loads a new site"), "Choosing a different country in the menu instantly loads a different country's site.", "اختيار بلد مختلف من القائمة يحمّل موقع ذلك البلد فورًا."),
        O(s([{ check: "Show only items in stock" }], "Ticking the box submits and jumps to the top"), "Ticking “Show only items in stock” submits the form and jumps to the top of the page.", "وضع علامة على «Show only items in stock» يرسل النموذج ويقفز إلى أعلى الصفحة."),
        O(s([{ field: "Country", v: "Saudi Arabia   ▾", w: 180 }, { check: "Show only items in stock" }, { btn: "Apply filters" }], "Nothing changes until you press “Apply filters”"), "Country menu and checkbox, then an “Apply filters” button; nothing changes until it is pressed.", "قائمة البلد ومربع الاختيار ثم زر «Apply filters»؛ لا يتغير شيء حتى يُضغط.", true),
        O(s([{ row: [{ check: "Delivery", on: true }, { check: "Pickup" }], rg: 20 }], "Choosing “Pickup” opens a new window"), "Choosing “Pickup” opens a new browser window.", "اختيار «Pickup» يفتح نافذة متصفح جديدة."),
        O(s([{ field: "Promo code", v: "SAVE", w: 180 }], "Typing the 4th character submits the form"), "Typing the fourth character of the promo code submits the form without warning.", "كتابة الحرف الرابع من رمز الخصم ترسل النموذج دون تحذير.")
      ],
      explain: {
        en: "Changing a setting must not automatically cause a change of context (new page, new window, submit, focus jump) unless people were told beforehand. Keyboard users browsing a menu with arrow keys would be sent away on the first press.",
        ar: "يجب ألا يؤدي تغيير إعداد تلقائيًا إلى تغيير السياق (صفحة أو نافذة جديدة أو إرسال أو قفز التركيز) ما لم يُبلَّغ المستخدم مسبقًا. مستخدم لوحة المفاتيح الذي يتصفح قائمة بالأسهم سيُنقل بعيدًا عند أول ضغطة."
      }
    };
  })(),
  (() => {
    const pg = (a, b) => K([{ pages: [{ title: "Home page", items: [{ nav: a }, { skel: 4 }] }, { title: "Product page", items: [{ nav: b }, { skel: 4 }] }], ph: 130 }]);
    return {
      id: "ui-consistent-nav", sc: "3.2.3", dis: ["cognitive", "lowvision", "blind"],
      prompt: { en: "The same menu appears on the home page and the product page. Which pair keeps it consistent?",
                ar: "تظهر القائمة نفسها في الصفحة الرئيسية وصفحة المنتج. أي زوج يحافظ على اتساقها؟" },
      options: [
        O(pg(["Home", "Shop", "Help"], ["Help", "Home", "Shop"]), "Home page menu: Home, Shop, Help. Product page menu: Help, Home, Shop.", "قائمة الرئيسية: Home، Shop، Help. قائمة صفحة المنتج: Help، Home، Shop."),
        O(pg(["Home", "Shop", "Help"], ["Shop", "Help", "Home"]), "Home page menu: Home, Shop, Help. Product page menu: Shop, Help, Home.", "قائمة الرئيسية: Home، Shop، Help. قائمة صفحة المنتج: Shop، Help، Home."),
        O(pg(["Home", "Shop", "Help"], ["Home", "Shop", "Help"]), "Both pages: Home, Shop, Help, in the same place.", "في الصفحتين: Home، Shop، Help في المكان نفسه.", true),
        O(pg(["Home", "Shop", "Help"], ["Help", "Shop", "Home"]), "Product page menu is reversed: Help, Shop, Home.", "قائمة صفحة المنتج معكوسة: Help، Shop، Home."),
        O(pg(["Home", "Shop", "Help", "Me"], ["Me", "Home", "Help", "Shop"]), "Home page: Home, Shop, Help, Me. Product page: Me, Home, Help, Shop.", "الرئيسية: Home، Shop، Help، Me. صفحة المنتج: Me، Home، Help، Shop.")
      ],
      explain: {
        en: "Navigation repeated on several pages must appear in the same relative order each time (unless the user changes it). People who rely on memory, magnification or a screen reader learn where things are.",
        ar: "يجب أن يظهر التنقل المتكرر في عدة صفحات بالترتيب النسبي نفسه في كل مرة (ما لم يغيّره المستخدم). من يعتمد على الذاكرة أو التكبير أو قارئ الشاشة يتعلّم أماكن العناصر."
      }
    };
  })(),
  (() => {
    const pg = (a, b) => K([{ pages: [{ title: "Product page", items: [{ row: [a] }, { skel: 4 }] }, { title: "Checkout", items: [{ row: [b] }, { skel: 4 }] }], ph: 120 }]);
    const ic = (icon, label) => ({ btn: icon + " " + label, bg: "#ffffff", fg: "#1f2328", b: "#8a919c", s: 10.5 });
    return {
      id: "ui-consistent-id", sc: "3.2.4", dis: ["cognitive", "blind"],
      prompt: { en: "The same “go to your cart” button appears on two pages. Which pair identifies it consistently?",
                ar: "يظهر زر «الانتقال إلى سلتك» نفسه في صفحتين. أي زوج يعرّفه بشكل متّسق؟" },
      options: [
        O(pg(ic("🛒", "Cart"), ic("🛒", "Basket")), "Product page: “🛒 Cart”. Checkout: “🛒 Basket”.", "صفحة المنتج: «🛒 Cart». صفحة الدفع: «🛒 Basket»."),
        O(pg(ic("🛒", "Cart"), ic("🛍", "Bag")), "Product page: “🛒 Cart”. Checkout: a different icon “🛍 Bag”.", "صفحة المنتج: «🛒 Cart». صفحة الدفع: أيقونة مختلفة «🛍 Bag»."),
        O(pg(ic("🛒", "Cart"), ic("🛒", "Cart")), "Both pages: “🛒 Cart”, same icon and name.", "في الصفحتين: «🛒 Cart» بالأيقونة والاسم نفسيهما.", true),
        O(pg(ic("🛒", "Cart"), ic("➜", "Continue")), "Product page: “🛒 Cart”. Checkout: “➜ Continue” for the same function.", "صفحة المنتج: «🛒 Cart». صفحة الدفع: «➜ Continue» للوظيفة نفسها."),
        O(pg(ic("🛒", "Cart"), ic("🛒", "Trolley")), "Product page: “🛒 Cart”. Checkout: “🛒 Trolley”.", "صفحة المنتج: «🛒 Cart». صفحة الدفع: «🛒 Trolley».")
      ],
      explain: {
        en: "Components that have the same function across pages must be identified consistently: same name, same icon, same text alternative. Otherwise people wonder whether it's a different feature.",
        ar: "يجب تعريف المكونات ذات الوظيفة نفسها عبر الصفحات بشكل متّسق: الاسم نفسه والأيقونة نفسها والبديل النصي نفسه. وإلا تساءل المستخدم هل هي ميزة مختلفة."
      }
    };
  })(),
  (() => {
    const e = (msg) => K([{ h: "Your details" }, { field: "Date of birth", v: "1990-3-5", b: "#d1242f", bw: 2 }, { box: msg, bg: "#fbe9ea", icon: "!", f: "#8c1d18" }, { btn: "Continue" }]);
    return {
      id: "ui-error-suggestion", sc: "3.3.3", dis: ["cognitive", "blind"],
      prompt: { en: "The date of birth was typed in the wrong format. Which error message meets Error Suggestion?",
                ar: "كُتب تاريخ الميلاد بتنسيق خاطئ. أي رسالة خطأ تحقق معيار اقتراح تصحيح الخطأ؟" },
      options: [
        O(e("Invalid input."), "Error message: “Invalid input.”", "رسالة الخطأ: «Invalid input.»"),
        O(e("Error 422: validation failed."), "Error message: “Error 422: validation failed.”", "رسالة الخطأ: «Error 422: validation failed.»"),
        O(e(["Enter the date as DD/MM/YYYY,", "for example 05/03/1990."]), "Error message: “Enter the date as DD/MM/YYYY, for example 05/03/1990.”", "رسالة الخطأ: «Enter the date as DD/MM/YYYY, for example 05/03/1990.»", true),
        O(e("Date of birth is wrong."), "Error message: “Date of birth is wrong.”", "رسالة الخطأ: «Date of birth is wrong.»"),
        O(e("Please try again."), "Error message: “Please try again.”", "رسالة الخطأ: «Please try again.»")
      ],
      explain: {
        en: "If an input error is detected and suggestions for correction are known, they must be given. Saying what format is expected, with an example, lets everyone fix the mistake first time.",
        ar: "إذا اكتُشف خطأ في الإدخال وكانت اقتراحات التصحيح معروفة، فيجب تقديمها. ذكر التنسيق المتوقع مع مثال يتيح للجميع إصلاح الخطأ من المحاولة الأولى."
      }
    };
  })(),
  (() => {
    const form = [{ h: "Send money" }, { field: "To", v: "Maria Lopez · SA44 2000 …" }, { field: "Amount", v: "15,000 SAR" }];
    return {
      id: "ui-error-prevention", sc: "3.3.4", dis: ["cognitive", "motor", "blind"],
      prompt: { en: "A banking app sends money. Which flow meets Error Prevention for financial transactions?",
                ar: "تطبيق مصرفي يرسل الأموال. أي مسار يحقق معيار منع الأخطاء في المعاملات المالية؟" },
      options: [
        O(K(form.concat([{ btn: "Send now" }]), { note: "Money leaves immediately; no review" }), "Form with recipient and amount and a “Send now” button: money leaves immediately.", "نموذج بالمستلم والمبلغ وزر «Send now»: تخرج الأموال فورًا."),
        O(K(form.concat([{ btn: "Send now" }]), { note: "After sending: “Transfers are final”" }), "After sending, a message says “Transfers are final”. No review, no undo.", "بعد الإرسال تقول رسالة «Transfers are final». بلا مراجعة ولا تراجع."),
        O(K([{ h: "Check your transfer" }, { lines: ["To: Maria Lopez", "IBAN: SA44 2000 0001 2345", "Amount: 15,000 SAR"], wt: 600 }, { row: [Object.assign({ btn: "Edit" }, GREYBTN), { btn: "Confirm transfer" }] }]), "A review screen shows recipient, IBAN and amount with “Edit” and “Confirm transfer” buttons.", "شاشة مراجعة تعرض المستلم ورقم الآيبان والمبلغ مع زري «Edit» و«Confirm transfer».", true),
        O(K(form, { note: "Sends when you leave the Amount field" }), "The money is sent as soon as focus leaves the Amount field.", "تُرسل الأموال بمجرد مغادرة التركيز لحقل المبلغ."),
        O(K(form.concat([{ check: "I am sure", on: true }, { btn: "Send" }]), { note: "“I am sure” is ticked by default" }), "An “I am sure” checkbox is already ticked by default, next to “Send”.", "مربع «I am sure» محدد مسبقًا بشكل افتراضي بجانب «Send».")
      ],
      explain: {
        en: "For legal commitments, financial transactions and data changes, submissions must be reversible, checked for input errors, or confirmed on a review step. A pre-ticked box isn't a real confirmation, and “final” isn't a safeguard.",
        ar: "في الالتزامات القانونية والمعاملات المالية وتغييرات البيانات، يجب أن يكون الإرسال قابلًا للتراجع، أو أن تُفحص أخطاء الإدخال، أو أن يُؤكَّد في خطوة مراجعة. المربع المحدد مسبقًا ليس تأكيدًا حقيقيًا، وكلمة «نهائي» ليست وسيلة حماية."
      }
    };
  })(),
  (() => {
    const head = [{ small: "Step 3 of 3 · You entered your delivery address in step 1" }, { h: "Billing address" }];
    return {
      id: "ui-redundant", sc: "3.3.7", dis: ["cognitive", "motor"],
      prompt: { en: "At step 3, the checkout needs a billing address. The delivery address was entered in step 1. Which screen meets Redundant Entry?",
                ar: "في الخطوة 3 يحتاج الدفع إلى عنوان الفوترة، وقد أُدخل عنوان التوصيل في الخطوة 1. أي شاشة تحقق معيار الإدخال المتكرر؟" },
      options: [
        O(K(head.concat([{ field: "Street", ph: "" }, { field: "City", ph: "" }])), "Empty Street and City fields asking for the address again.", "حقلا الشارع والمدينة فارغان يطلبان العنوان مرة أخرى."),
        O(K(head.concat([{ t: "Delivery: 12 King Fahd Rd, Riyadh", s: 10.5 }, { field: "Street", ph: "Type it again" }])), "The delivery address is shown as text, but you must type it again in empty fields.", "يُعرض عنوان التوصيل نصًا لكن يجب كتابته مرة أخرى في حقول فارغة."),
        O(K(head.concat([{ check: "Same as delivery address", on: true }, { t: "12 King Fahd Rd, Riyadh", s: 11, wt: 600 }])), "A ticked “Same as delivery address” checkbox with the address shown.", "مربع «Same as delivery address» محدد مع عرض العنوان.", true),
        O(K(head.concat([{ field: "Street", ph: "" }, { small: "To reuse an address, call customer service." }])), "Empty fields; reusing the previous address requires calling customer service.", "حقول فارغة؛ وإعادة استخدام العنوان السابق تتطلب الاتصال بخدمة العملاء."),
        O(K(head.concat([{ field: "Street", v: "12 King Fahd Rd" }]), { note: "Pre-filled, but cleared if you go Back" }), "The address is pre-filled, but the fields are cleared if you go back a step.", "العنوان معبّأ مسبقًا، لكن الحقول تُمسح إذا عدت خطوة إلى الوراء.")
      ],
      explain: {
        en: "Information already entered in the same process must be auto-populated or available to select, unless re-entering it is essential, needed for security, or the old value is no longer valid.",
        ar: "المعلومات المُدخلة سابقًا في العملية نفسها يجب أن تُعبّأ تلقائيًا أو تكون متاحة للاختيار، ما لم تكن إعادة إدخالها ضرورية أو مطلوبة لأسباب أمنية أو لم تعد القيمة القديمة صالحة."
      }
    };
  })(),
  (() => {
    const f = (focusCoupon, extra, note) => K([{ h: "Payment" }, { field: "Card number", v: "•••• 4242" }, { field: "Coupon code", focus: focusCoupon, w: 160 }].concat(extra || []), { note });
    return {
      id: "ui-on-focus", sc: "3.2.1", dis: ["blind", "motor", "cognitive"],
      prompt: { en: "A keyboard user presses Tab to move into the “Coupon code” field. Which version meets On Focus?",
                ar: "يضغط مستخدم لوحة المفاتيح Tab للانتقال إلى حقل «Coupon code». أي نسخة تحقق معيار عند التركيز؟" },
      options: [
        O(f(true, [{ box: ["Today’s offers!", "(opened automatically)"], at: 70, x: 150, w: 140, bg: "#fff4d6" }], "Tabbing into the field opens an offers pop-up"), "Moving focus into the coupon field opens an offers pop-up over the form.", "نقل التركيز إلى حقل الخصم يفتح نافذة عروض فوق النموذج."),
        O(f(true, [], "Focusing the field opens a new tab"), "Moving focus into the coupon field opens a new browser tab.", "نقل التركيز إلى حقل الخصم يفتح علامة تبويب جديدة."),
        O(f(true, [{ link: "See today’s offers" }], "Focus just moves; offers open only from the link"), "Focus simply moves into the field; offers open only if you choose the “See today’s offers” link.", "ينتقل التركيز إلى الحقل فقط؛ ولا تُفتح العروض إلا عند اختيار رابط «See today’s offers».", true),
        O(f(true, [], "Focusing the field submits the payment form"), "Moving focus into the coupon field submits the payment form.", "نقل التركيز إلى حقل الخصم يرسل نموذج الدفع."),
        O(f(true, [], "Focus jumps on to a chat window"), "When the field gets focus, focus is moved into a chat window instead.", "عندما يستقبل الحقل التركيز، يُنقل التركيز إلى نافذة دردشة بدلًا من ذلك.")
      ],
      explain: {
        en: "Receiving focus must not start a change of context: no new windows, submissions or focus jumps just because someone tabbed onto something. Let people choose to act, for example with a link or button.",
        ar: "يجب ألا يبدأ تلقي التركيز تغييرًا في السياق: لا نوافذ جديدة ولا إرسال ولا قفز للتركيز لمجرد أن أحدًا انتقل إلى عنصر بمفتاح Tab. دع المستخدم يختار التصرف، مثلًا عبر رابط أو زر."
      }
    };
  })(),

  /* ===================== 4. Robust (what the screen reader says) ===================== */
  (() => {
    const s = (sr) => K([{ h: "Settings" }, { toggle: "Dark mode", on: true, focus: true }, { toggle: "Notifications", on: false }], { sr });
    return {
      id: "ui-switch", sc: "4.1.2", dis: ["blind", "motor"],
      prompt: { en: "Focus is on the “Dark mode” switch, which is on. Which screen reader output shows the switch is coded correctly?",
                ar: "التركيز على مفتاح «Dark mode» وهو مفعّل. أي ناتج لقارئ الشاشة يدل على أن المفتاح مُرمّز بشكل صحيح؟" },
      options: [
        O(s("“Dark mode”"), "Screen reader says only “Dark mode”: no role, no state.", "يقول قارئ الشاشة «Dark mode» فقط: بلا دور ولا حالة."),
        O(s("“switch”"), "Screen reader says only “switch”: no name.", "يقول قارئ الشاشة «switch» فقط: بلا اسم."),
        O(s("“Dark mode, switch, on”"), "Screen reader says “Dark mode, switch, on”.", "يقول قارئ الشاشة «Dark mode, switch, on».", true),
        O(s("“Dark mode, switch, off”"), "Screen reader says “Dark mode, switch, off” although the switch is shown on.", "يقول قارئ الشاشة «Dark mode, switch, off» مع أن المفتاح يظهر مفعّلًا."),
        O(s("“clickable”"), "Screen reader says only “clickable”.", "يقول قارئ الشاشة «clickable» فقط.")
      ],
      explain: {
        en: "Every control needs a name, a role and a current state that assistive technology can read, and the state must stay in sync with what is shown. “Dark mode, switch, on” has all three.",
        ar: "يحتاج كل عنصر تحكم إلى اسم ودور وحالة حالية تقرؤها التقنيات المساعدة، ويجب أن تبقى الحالة متزامنة مع ما يظهر. «Dark mode, switch, on» تتضمن الثلاثة."
      }
    };
  })(),
  (() => {
    const s = (sr) => K([{ h: "Create account" }, { field: "Email", v: "maria@example.com" }, { check: "I agree to the terms", on: true, focus: true }, { btn: "Create account" }], { sr });
    return {
      id: "ui-checkbox", sc: "4.1.2", dis: ["blind"],
      prompt: { en: "Focus is on the ticked “I agree to the terms” checkbox. Which screen reader output is correct?",
                ar: "التركيز على مربع «I agree to the terms» المحدد. أي ناتج لقارئ الشاشة صحيح؟" },
      options: [
        O(s("“I agree to the terms”"), "Screen reader says “I agree to the terms”: no role or state.", "يقول قارئ الشاشة «I agree to the terms»: بلا دور ولا حالة."),
        O(s("“checkbox, checked”"), "Screen reader says “checkbox, checked”: no name.", "يقول قارئ الشاشة «checkbox, checked»: بلا اسم."),
        O(s("“I agree to the terms, checkbox, checked”"), "Screen reader says “I agree to the terms, checkbox, checked”.", "يقول قارئ الشاشة «I agree to the terms, checkbox, checked».", true),
        O(s("“I agree to the terms, checkbox, not checked”"), "Screen reader says “not checked” although the box is shown ticked.", "يقول قارئ الشاشة «not checked» مع أن المربع يظهر محددًا."),
        O(s("“image, tick.svg”"), "Screen reader says “image, tick.svg”.", "يقول قارئ الشاشة «image, tick.svg».")
      ],
      explain: {
        en: "A checkbox must expose its label, the checkbox role and whether it is checked. A native <input type=\"checkbox\"> with a <label> does this for free; custom ones need role, aria-checked and a name kept in sync.",
        ar: "يجب أن يُظهر مربع الاختيار تسميته ودوره وهل هو محدد. العنصر الأصلي ‎<input type=\"checkbox\">‎ مع ‎<label>‎ يحقق ذلك تلقائيًا، أما المخصص فيحتاج إلى role و aria-checked واسم متزامن."
      }
    };
  })(),
  (() => {
    const s = (sr) => K([{ h: "Inbox" }, { row: [{ t: "Maria Lopez · Meeting notes", s: 11, wt: 600 }, { icon: "🗑", w: 26, s: 12, focus: true }], rg: 70 }, { row: [{ t: "Omar · Invoice #1043", s: 11 }, { icon: "🗑", w: 26, s: 12 }], rg: 120 }], { sr });
    return {
      id: "ui-icon-button", sc: "4.1.2", dis: ["blind"],
      prompt: { en: "Focus is on the bin icon next to Maria's message. Which screen reader output means the icon button is coded correctly?",
                ar: "التركيز على أيقونة سلة المهملات بجانب رسالة ماريا. أي ناتج لقارئ الشاشة يعني أن زر الأيقونة مُرمّز بشكل صحيح؟" },
      options: [
        O(s("“button”"), "Screen reader says only “button”.", "يقول قارئ الشاشة «button» فقط."),
        O(s("“trash-can-icon.svg, button”"), "Screen reader says “trash-can-icon.svg, button”.", "يقول قارئ الشاشة «trash-can-icon.svg, button»."),
        O(s("“Delete message from Maria Lopez, button”"), "Screen reader says “Delete message from Maria Lopez, button”.", "يقول قارئ الشاشة «Delete message from Maria Lopez, button».", true),
        O(s("“Delete message”"), "Screen reader says “Delete message”, with no role.", "يقول قارئ الشاشة «Delete message» بلا دور."),
        O(s("“unlabelled 3”"), "Screen reader says “unlabelled 3”.", "يقول قارئ الشاشة «unlabelled 3».")
      ],
      explain: {
        en: "Icon-only buttons need an accessible name (aria-label or visually hidden text) and the button role. Naming which message it deletes helps when there are many identical icons.",
        ar: "تحتاج أزرار الأيقونات إلى اسم يمكن الوصول إليه (aria-label أو نص مخفي بصريًا) وإلى دور الزر. وتسمية الرسالة التي يحذفها تساعد عندما تتكرر الأيقونات المتطابقة."
      }
    };
  })(),
  (() => {
    const s = (sr) => K([{ h: "FAQ" }, { box: "▾  What is your returns policy?", bg: "#f3f4f6", w2: 600, focus: true }, { lines: ["Return any item within 30 days."], s: 10.5 }, { box: "▸  How long does delivery take?", bg: "#f3f4f6", w2: 600 }], { sr });
    return {
      id: "ui-accordion", sc: "4.1.2", dis: ["blind"],
      prompt: { en: "Focus is on an FAQ question that is open (expanded). Which screen reader output is correct?",
                ar: "التركيز على سؤال في الأسئلة الشائعة وهو مفتوح (موسّع). أي ناتج لقارئ الشاشة صحيح؟" },
      options: [
        O(s("“What is your returns policy?”"), "Screen reader reads only the question text: no role, no state.", "يقرأ قارئ الشاشة نص السؤال فقط: بلا دور ولا حالة."),
        O(s("“What is your returns policy?, button, collapsed”"), "Screen reader says “collapsed” although the answer is shown open.", "يقول قارئ الشاشة «collapsed» مع أن الإجابة تظهر مفتوحة."),
        O(s("“What is your returns policy?, button, expanded”"), "Screen reader says “What is your returns policy?, button, expanded”.", "يقول قارئ الشاشة «What is your returns policy?, button, expanded».", true),
        O(s("“clickable, What is your returns policy?”"), "Screen reader says “clickable” plus the question: no button role or state.", "يقول قارئ الشاشة «clickable» مع السؤال: بلا دور زر ولا حالة."),
        O(s("“heading level 3, What is your returns policy?”"), "Screen reader announces only a heading; it can't be operated as a button.", "يعلن قارئ الشاشة عنوانًا فقط؛ ولا يمكن تشغيله كزر.")
      ],
      explain: {
        en: "A disclosure button must expose its role and its expanded or collapsed state (aria-expanded), and update it when it opens and closes. Otherwise blind users can't tell whether the answer is showing.",
        ar: "يجب أن يُظهر زر الإفصاح دوره وحالته موسّعًا أو مطويًا (aria-expanded)، وأن يحدّثها عند الفتح والإغلاق. وإلا فلن يعرف المستخدم الكفيف هل الإجابة ظاهرة."
      }
    };
  })(),
  (() => {
    const s = (sr) => K([{ img: "Trail runner", sub: "299 SAR", w: 80, ih: 44 }, { tabs: ["Details", "Reviews", "Q&A"], sel: 1, body: "4.6 out of 5 · 212 reviews", ph: 26 }], { sr });
    return {
      id: "ui-tabs", sc: "4.1.2", dis: ["blind"],
      prompt: { en: "The “Reviews” tab is selected and has focus. Which screen reader output shows the tabs are coded correctly?",
                ar: "تبويب «Reviews» محدد وعليه التركيز. أي ناتج لقارئ الشاشة يدل على أن التبويبات مُرمّزة بشكل صحيح؟" },
      options: [
        O(s("“Details Reviews Q&A”"), "Screen reader reads the three labels as plain text.", "يقرأ قارئ الشاشة التسميات الثلاث كنص عادي."),
        O(s("“Reviews, link”"), "Screen reader says “Reviews, link”: no tab role, no selected state.", "يقول قارئ الشاشة «Reviews, link»: بلا دور تبويب ولا حالة تحديد."),
        O(s("“Reviews, tab, selected, 2 of 3”"), "Screen reader says “Reviews, tab, selected, 2 of 3”.", "يقول قارئ الشاشة «Reviews, tab, selected, 2 of 3».", true),
        O(s("“Reviews, tab, 2 of 3”"), "Screen reader says “Reviews, tab, 2 of 3” without saying it is selected.", "يقول قارئ الشاشة «Reviews, tab, 2 of 3» دون ذكر أنه محدد."),
        O(s("“Details, tab, selected, 1 of 3”"), "Screen reader says “Details” is selected while “Reviews” is shown selected.", "يقول قارئ الشاشة إن «Details» هو المحدد بينما يظهر «Reviews» محددًا.")
      ],
      explain: {
        en: "Custom tabs need role=\"tablist\", role=\"tab\" with aria-selected kept up to date, and a tabpanel. Then screen readers announce the name, role, selected state and position.",
        ar: "تحتاج التبويبات المخصصة إلى role=\"tablist\" و role=\"tab\" مع aria-selected محدّثة، وإلى tabpanel. عندها تعلن برامج قراءة الشاشة الاسم والدور وحالة التحديد والموضع."
      }
    };
  })(),
  (() => {
    const s = (sr) => K([{ h: "Now playing", s: 13 }, { t: "Episode 12: Designing for everyone", s: 11 }, { slider: 60, label: "Volume", focus: true }], { sr });
    return {
      id: "ui-slider", sc: "4.1.2", dis: ["blind", "motor"],
      prompt: { en: "Focus is on a custom volume slider set to 60%. Which screen reader output is correct?",
                ar: "التركيز على شريط تمرير مخصص لمستوى الصوت مضبوط على 60%. أي ناتج لقارئ الشاشة صحيح؟" },
      options: [
        O(s("“slider”"), "Screen reader says only “slider”: no name or value.", "يقول قارئ الشاشة «slider» فقط: بلا اسم ولا قيمة."),
        O(s("“Volume”"), "Screen reader says only “Volume”: no role or value.", "يقول قارئ الشاشة «Volume» فقط: بلا دور ولا قيمة."),
        O(s("“Volume, slider, 60%”"), "Screen reader says “Volume, slider, 60%”.", "يقول قارئ الشاشة «Volume, slider, 60%».", true),
        O(s("“Volume, slider, 0%”"), "Screen reader says 0% although the slider is shown at 60%.", "يقول قارئ الشاشة 0% مع أن الشريط يظهر عند 60%."),
        O(s("“image”"), "Screen reader says only “image”.", "يقول قارئ الشاشة «image» فقط.")
      ],
      explain: {
        en: "A custom slider needs role=\"slider\", an accessible name, and aria-valuenow (or aria-valuetext) updated as it moves. Native <input type=\"range\"> with a label does this automatically.",
        ar: "يحتاج شريط التمرير المخصص إلى role=\"slider\" واسم يمكن الوصول إليه و aria-valuenow (أو aria-valuetext) تُحدَّث مع الحركة. العنصر الأصلي ‎<input type=\"range\">‎ مع تسمية يحقق ذلك تلقائيًا."
      }
    };
  })(),
  (() => {
    const s = (sr) => K([{ h: "Files" }, { skel: 4 }], { sr, dialog: { h: 90, items: [{ h: "Delete file?", s: 13 }, { t: "This can’t be undone.", s: 10.5 }, { row: [Object.assign({ btn: "Cancel" }, GREYBTN), { btn: "Delete", bg: "#b3261e" }] }] } });
    return {
      id: "ui-dialog", sc: "4.1.2", dis: ["blind"],
      prompt: { en: "A “Delete file?” dialog has just opened. Which screen reader output shows it is coded correctly?",
                ar: "فُتحت للتو نافذة حوار «Delete file?». أي ناتج لقارئ الشاشة يدل على أنها مُرمّزة بشكل صحيح؟" },
      options: [
        O(s("“Main menu, link” (still on the page behind)"), "The screen reader is still on the page behind: “Main menu, link”.", "ما زال قارئ الشاشة على الصفحة الخلفية: «Main menu, link»."),
        O(s("“dialog”"), "Screen reader says only “dialog”, with no name.", "يقول قارئ الشاشة «dialog» فقط بلا اسم."),
        O(s(["“Delete file?, dialog.", "This can’t be undone.”"]), "Screen reader says “Delete file?, dialog. This can’t be undone.”", "يقول قارئ الشاشة «Delete file?, dialog. This can’t be undone.»", true),
        O(s("“Delete file? This can’t be undone.” (no dialog)"), "Screen reader reads the text but never says it is a dialog.", "يقرأ قارئ الشاشة النص لكنه لا يذكر أبدًا أنها نافذة حوار."),
        O(s("“group”"), "Screen reader says only “group”.", "يقول قارئ الشاشة «group» فقط.")
      ],
      explain: {
        en: "A modal dialog needs role=\"dialog\" (or <dialog>), aria-modal, an accessible name from its title, and focus moved into it. Then screen readers announce what opened and what it's about.",
        ar: "تحتاج نافذة الحوار المشروطة إلى role=\"dialog\" (أو ‎<dialog>‎) و aria-modal واسم من عنوانها، مع نقل التركيز إليها. عندها تعلن برامج قراءة الشاشة ما الذي فُتح وما موضوعه."
      }
    };
  })(),
  (() => {
    const s = (sr) => K([{ h: "Visit us" }, { img: "Riyadh office", sub: "King Fahd Rd", w: 120, ih: 64 }], { sr });
    return {
      id: "ui-iframe", sc: "4.1.2", dis: ["blind"],
      prompt: { en: "An embedded map (an iframe) shows the office location. Which screen reader output is correct when reaching it?",
                ar: "خريطة مضمّنة (iframe) تعرض موقع المكتب. أي ناتج لقارئ الشاشة صحيح عند الوصول إليها؟" },
      options: [
        O(s("“frame”"), "Screen reader says only “frame”.", "يقول قارئ الشاشة «frame» فقط."),
        O(s("“frame, maps.example.com/embed?q=…”"), "Screen reader reads the map's web address.", "يقرأ قارئ الشاشة عنوان الخريطة على الويب."),
        O(s("“Map of our Riyadh office, frame”"), "Screen reader says “Map of our Riyadh office, frame”.", "يقول قارئ الشاشة «Map of our Riyadh office, frame».", true),
        O(s("“frame, untitled”"), "Screen reader says “frame, untitled”.", "يقول قارئ الشاشة «frame, untitled»."),
        O(s("“iframe1, frame”"), "Screen reader says “iframe1, frame”.", "يقول قارئ الشاشة «iframe1, frame».")
      ],
      explain: {
        en: "An iframe needs an accessible name, usually from its title attribute, so people know what's inside before they enter it.",
        ar: "يحتاج الإطار المضمّن iframe إلى اسم يمكن الوصول إليه، عادةً من السمة title، ليعرف المستخدم ما بداخله قبل الدخول إليه."
      }
    };
  })(),
  (() => {
    const s = (sr, extra) => K([{ img: "Trail runner", sub: "299 SAR", w: 80, ih: 44 }, { btn: "Add to cart", focus: true }].concat(extra || [{ box: "✓ Added to cart. 3 items.", bg: "#e3f3e8", f: "#1d6b3a", w2: 600 }]), { sr });
    return {
      id: "ui-cart", sc: "4.1.3", dis: ["blind", "cognitive"],
      prompt: { en: "After “Add to cart”, a message appears and focus stays on the button. Which version meets Status Messages?",
                ar: "بعد «Add to cart» تظهر رسالة ويبقى التركيز على الزر. أي نسخة تحقق معيار رسائل الحالة؟" },
      options: [
        O(s("(silence)"), "The message appears on screen but the screen reader says nothing.", "تظهر الرسالة على الشاشة لكن قارئ الشاشة لا يقول شيئًا."),
        O(s("“Shop – Acme, page” (page reloaded, place lost)"), "The page reloads and the screen reader announces the page title; the user's place is lost.", "تُعاد تحميل الصفحة ويعلن قارئ الشاشة عنوانها؛ ويضيع موضع المستخدم."),
        O(s("“Added to cart. 3 items.” (focus stays put)"), "The screen reader announces “Added to cart. 3 items.” while focus stays on the button.", "يعلن قارئ الشاشة «Added to cart. 3 items.» بينما يبقى التركيز على الزر.", true),
        O(s("(silence) – the message is an image of text"), "The message is an image of text and nothing is announced.", "الرسالة صورة لنص ولا يُعلن شيء."),
        O(s("(silence) – only the cart icon turns green", [{ icon: "🛒", bg: "#e3f3e8", b: "#1a7f37" }]), "No message; only the cart icon turns green, silently.", "لا توجد رسالة؛ فقط تتحول أيقونة السلة إلى الأخضر بصمت.")
      ],
      explain: {
        en: "Status messages that don't take focus must be announced through a role or property such as role=\"status\" (a polite live region). A message that is only visual leaves blind users wondering whether anything happened.",
        ar: "رسائل الحالة التي لا تأخذ التركيز يجب أن تُعلن عبر دور أو خاصية مثل role=\"status\" (منطقة حية مهذّبة). الرسالة المرئية فقط تترك المستخدم الكفيف يتساءل هل حدث شيء."
      }
    };
  })(),
  (() => {
    const s = (sr) => K([{ h: "Search" }, { field: "", v: "shoes", focus: true, w: 200 }, { t: "12 results for “shoes”", wt: 600 }, { skel: 2 }], { sr });
    return {
      id: "ui-search-status", sc: "4.1.3", dis: ["blind"],
      prompt: { en: "Results update as you type, and focus stays in the search box. Which version meets Status Messages?",
                ar: "تتحدث النتائج أثناء الكتابة ويبقى التركيز في مربع البحث. أي نسخة تحقق معيار رسائل الحالة؟" },
      options: [
        O(s("(silence)"), "The result count changes on screen, but nothing is announced.", "يتغير عدد النتائج على الشاشة لكن لا يُعلن شيء."),
        O(s("(silence) – heard only if you go looking for it"), "The count is only heard if the user leaves the box and finds it.", "لا يُسمع العدد إلا إذا غادر المستخدم المربع وبحث عنه."),
        O(s("“12 results for shoes”"), "The screen reader announces “12 results for shoes” while focus stays in the box.", "يعلن قارئ الشاشة «12 results for shoes» بينما يبقى التركيز في المربع.", true),
        O(s("“Loading… Loading… Loading…” (never the count)"), "The screen reader repeats “Loading…” but never announces the count.", "يكرر قارئ الشاشة «Loading…» لكنه لا يعلن العدد أبدًا."),
        O(s("(silence) – a spinner, then the list"), "A spinner appears and then the list, with no announcement.", "يظهر مؤشر تحميل ثم القائمة دون أي إعلان.")
      ],
      explain: {
        en: "A result count is a status message. Put it in a container with role=\"status\" that exists before the text changes, so screen readers announce it without moving focus out of the search box.",
        ar: "عدد النتائج رسالة حالة. ضعه في حاوية role=\"status\" موجودة قبل تغيّر النص، لتعلنه برامج قراءة الشاشة دون نقل التركيز من مربع البحث."
      }
    };
  })(),
  (() => {
    const s = (sr, extra) => K([{ h: "Edit profile" }, { field: "Name", v: "Maria Lopez", focus: true }].concat(extra || [{ box: "You are offline. We’ll save when you reconnect.", bg: "#fbe9ea", icon: "!", f: "#8c1d18", s: 10.5 }]), { sr });
    return {
      id: "ui-alert", sc: "4.1.3", dis: ["blind", "lowvision"],
      prompt: { en: "The connection drops while someone is typing. Which version announces the warning without moving focus?",
                ar: "ينقطع الاتصال أثناء الكتابة. أي نسخة تعلن التحذير دون نقل التركيز؟" },
      options: [
        O(s("(silence)"), "A warning banner appears but nothing is announced.", "يظهر شريط تحذير لكن لا يُعلن شيء."),
        O(s(["“You are offline. We’ll save when you", "reconnect.” (announced at once)"]), "The screen reader immediately announces “You are offline. We’ll save when you reconnect.”", "يعلن قارئ الشاشة فورًا «You are offline. We’ll save when you reconnect.»", true),
        O(s("(silence) – only a red icon appears", [{ icon: "!", bg: "#fbe9ea", b: "#b3261e", fg: "#b3261e" }]), "Only a red warning icon appears, with no text and no announcement.", "تظهر أيقونة تحذير حمراء فقط، بلا نص ولا إعلان."),
        O(s("“alert” (empty)"), "The screen reader says “alert” with no message.", "يقول قارئ الشاشة «alert» دون أي رسالة."),
        O(s("(silence) – warning is below the fold"), "The warning is added at the bottom of the page, off screen, and nothing is announced.", "يُضاف التحذير في أسفل الصفحة خارج الشاشة ولا يُعلن شيء.")
      ],
      explain: {
        en: "Important, time-sensitive messages can use role=\"alert\" (an assertive live region): they're announced immediately without moving focus. The message text must be inside the alert.",
        ar: "الرسائل المهمة والعاجلة يمكنها استخدام role=\"alert\" (منطقة حية حازمة): تُعلن فورًا دون نقل التركيز. ويجب أن يكون نص الرسالة داخل التنبيه."
      }
    };
  })(),
  (() => {
    const s = (sr, done) => K([{ h: "Upload report" }, { t: "report.pdf · 2.4 MB", s: 11 }, { bar: 100, label: "100%", w: 230 }, done === false ? { gap: 0 } : { box: "✓ Upload complete", bg: "#e3f3e8", f: "#1d6b3a", w2: 600, w: 160 }], { sr });
    return {
      id: "ui-upload", sc: "4.1.3", dis: ["blind", "cognitive"],
      prompt: { en: "A file finishes uploading while focus stays on the page. Which version meets Status Messages?",
                ar: "ينتهي رفع ملف بينما يبقى التركيز على الصفحة. أي نسخة تحقق معيار رسائل الحالة؟" },
      options: [
        O(s("(silence)"), "“Upload complete” appears, but nothing is announced.", "تظهر «Upload complete» لكن لا يُعلن شيء."),
        O(s("“Uploading” … then nothing when it finishes"), "“Uploading” is announced at the start, but nothing when it finishes.", "تُعلن «Uploading» في البداية، ولا شيء عند الانتهاء."),
        O(s("“Upload complete: report.pdf”"), "The screen reader announces “Upload complete: report.pdf”.", "يعلن قارئ الشاشة «Upload complete: report.pdf».", true),
        O(s("(silence) – the bar just reaches 100%", false), "Completion is shown only as the bar reaching 100%, with no announcement.", "يُعرض الانتهاء فقط بوصول الشريط إلى 100% دون أي إعلان."),
        O(s("“image”"), "The screen reader says only “image”.", "يقول قارئ الشاشة «image» فقط.")
      ],
      explain: {
        en: "Progress and completion messages are status messages. Announce them through a live region (role=\"status\") so screen reader users know the upload has finished without hunting for it.",
        ar: "رسائل التقدم والانتهاء رسائل حالة. أعلنها عبر منطقة حية (role=\"status\") ليعرف مستخدمو قارئ الشاشة أن الرفع انتهى دون البحث عن ذلك."
      }
    };
  })()
  );
})();

/* A fifth (failing) option for each of the original UI screens questions. */
(function () {
  const K = (items, extra) => Object.assign({ k: "kit", items }, extra || {});
  const extra = {
    "u-contrast": { ui: { k: "contrast", fg: "#949494", head: "#1a1a1a", bg: "#ffffff", btnBg: "#1f5fbf", btnFg: "#ffffff" },
      d: { en: "Body text mid grey #949494 on white (about 3:1); white button text on blue #1F5FBF.", ar: "نص المحتوى رمادي متوسط ‎#949494‎ على الأبيض (نحو 3:1)؛ نص الزر أبيض على أزرق ‎#1F5FBF‎." } },
    "u-error": { ui: K([{ h: "Sign up" }, { field: "Email address", v: "maria@", b: "#d1242f", bw: 2 }, { btn: "Create account" }], { note: "The field shakes and turns red; no message" }),
      d: { en: "The email field shakes briefly and its border turns red. No text appears.", ar: "يهتز حقل البريد لحظة ويتحول إطاره إلى الأحمر. لا يظهر أي نص." } },
    "u-target": { ui: { k: "targets", s: 20, g: 1 },
      d: { en: "Six icon buttons, each 20 by 20 pixels, 1 pixel apart.", ar: "ستة أزرار أيقونات، حجم كل منها 20 × 20 بكسل، بينها بكسل واحد." } },
    "u-focus": { ui: K([{ h: "Message" }, { skel: 3 }, { row: [{ btn: "Save draft", bg: "#eef0f3", fg: "#2b2f36", b: "#c9ced6" }, { btn: "Send" }] }], { note: "Focus: text colour shifts #1F2328 → #2B2F36" }),
      d: { en: "On focus, only the “Save draft” text colour changes from #1F2328 to #2B2F36.", ar: "عند التركيز يتغير لون نص «Save draft» فقط من ‎#1F2328‎ إلى ‎#2B2F36‎." } },
    "u-obscured": { ui: K([{ h: "Pricing" }, { skel: 2 }, { row: [{ btn: "Basic", bg: "#eef0f3", fg: "#1f2328", b: "#8a919c" }, { btn: "Pro", focus: true }, { btn: "Team", bg: "#eef0f3", fg: "#1f2328", b: "#8a919c" }], at: 92 }, { box: ["Get 20% off! Sign up for our newsletter"], at: 84, bh: 42, bg: "#ffd400", w2: 700 }], { note: "A promo bar slides over the focused “Pro” button" }),
      d: { en: "A yellow promotion bar slides in and completely covers the focused “Pro” button.", ar: "يظهر شريط ترويجي أصفر ويغطي زر «Pro» المركّز عليه بالكامل." } },
    "u-nontext": { ui: { k: "nontext", b: "#c4c8ce" },
      d: { en: "Input and checkbox borders light grey #C4C8CE on white.", ar: "حدود الحقول ومربع الاختيار رمادي فاتح ‎#C4C8CE‎ على الأبيض." } },
    "u-labels": { ui: K([{ h: "Your details" }, { field: "", after: "ⓘ" }, { field: "", after: "ⓘ" }, { field: "", after: "ⓘ" }], { note: "Labels appear only in tooltips on mouse hover" }),
      d: { en: "Three empty fields; each label appears only in a tooltip when the mouse hovers over an ⓘ icon.", ar: "ثلاثة حقول فارغة؛ لا تظهر التسمية إلا في تلميح عند تمرير الفأرة فوق أيقونة ⓘ." } },
    "u-drag": { ui: K([{ h: "Tasks" }, { box: "≡  Write report", bg: "#f3f4f6" }, { box: "≡  Book venue", bg: "#f3f4f6" }, { small: "Hint: hold Shift and drag a card to another column." }]),
      d: { en: "Cards with grip handles. Hint: “Hold Shift and drag a card to another column.”", ar: "بطاقات بمقابض سحب. التلميح: «اضغط Shift باستمرار واسحب البطاقة إلى عمود آخر»." } },
    "u-help": { ui: K([{ pages: [{ title: "Cart page", items: [{ nav: ["Acme", "Help"] }, { skel: 4 }] }, { title: "Payment page", items: [{ nav: ["Acme", "☰"] }, { skel: 4 }] }], ph: 120 }], { note: "Payment page: Help hidden inside the ☰ menu" }),
      d: { en: "Cart page: Help in the header. Payment page: Help is moved inside a ☰ menu.", ar: "صفحة السلة: Help في الترويسة. صفحة الدفع: نُقل Help إلى داخل قائمة ☰." } },
    "u-reflow": { ui: K([{ h: "Summer collection" }, { lines: ["Light linen shirts and dresses for hot summer days"], s: 17 }, { btn: "Shop now" }], { note: "Text is cut off at the right edge; no scrolling" }),
      d: { en: "Text is cut off at the right edge and the page can't be scrolled sideways.", ar: "يُقص النص عند الحافة اليمنى ولا يمكن تمرير الصفحة أفقيًا." } },
    "u-sensory": { ui: { k: "sensory", text: "Click the button below the picture." },
      d: { en: "Instruction: “Click the button below the picture.” A grey Back button and a round blue Next button.", ar: "التعليمات: «انقر الزر الموجود أسفل الصورة». زر Back رمادي وزر Next أزرق دائري." } },
    "u-auth": { ui: K([{ h: "Sign in" }, { field: "Email", v: "maria@example.com" }, { field: "Enter the 3rd and 5th characters of your password", w: 120 }, { btn: "Sign in" }]),
      d: { en: "Email, then “Enter the 3rd and 5th characters of your password” with two small boxes.", ar: "البريد، ثم «أدخل الحرفين الثالث والخامس من كلمة المرور» مع مربعين صغيرين." } }
  };
  window.UI_QUESTIONS.forEach((q) => { if (extra[q.id] && q.options.length === 4) q.options.push(extra[q.id]); });
})();
