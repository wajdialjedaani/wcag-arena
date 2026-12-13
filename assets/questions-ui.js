/*
 * UI screens challenge. Each option is a mock-up drawn by mockups.js (ui) with a
 * factual description (d) for screen reader users. Exactly one option has ok:true.
 */
window.UI_QUESTIONS = [
  {
    id: "u-contrast", sc: "1.4.3", dis: ["lowvision", "colorblind"],
    prompt: { en: "Which sign-in screen has enough text contrast everywhere?", ar: "أي شاشة تسجيل دخول تحقق تباينًا كافيًا للنص في كل أجزائها؟" },
    options: [
      { ui: { k: "contrast", fg: "#a6a6a6", head: "#222222", bg: "#ffffff", btnBg: "#1f5fbf", btnFg: "#ffffff" },
        d: { en: "Dark heading; body text light grey #A6A6A6 on white; white button text on blue #1F5FBF.", ar: "عنوان داكن؛ نص المحتوى رمادي فاتح ‎#A6A6A6‎ على الأبيض؛ نص الزر أبيض على أزرق ‎#1F5FBF‎." } },
      { ui: { k: "contrast", fg: "#333333", head: "#222222", bg: "#ffffff", btnBg: "#ffc94d", btnFg: "#ffffff" },
        d: { en: "Body text dark grey #333333 on white; button with white text on yellow #FFC94D.", ar: "نص المحتوى رمادي داكن ‎#333333‎ على الأبيض؛ زر بنص أبيض على أصفر ‎#FFC94D‎." } },
      { ok: true, ui: { k: "contrast", fg: "#4d4d4d", head: "#1a1a1a", bg: "#ffffff", btnBg: "#1f5fbf", btnFg: "#ffffff" },
        d: { en: "Body text grey #4D4D4D on white; white button text on blue #1F5FBF.", ar: "نص المحتوى رمادي ‎#4D4D4D‎ على الأبيض؛ نص الزر أبيض على أزرق ‎#1F5FBF‎." } },
      { ui: { k: "contrast", fg: "#7f93ad", head: "#7f93ad", bg: "#e9eef5", btnBg: "#1f5fbf", btnFg: "#ffffff" },
        d: { en: "Heading and body text slate blue #7F93AD on pale blue-grey #E9EEF5; white text on blue button.", ar: "العنوان والنص بلون أزرق رمادي ‎#7F93AD‎ على خلفية زرقاء رمادية باهتة ‎#E9EEF5‎؛ نص أبيض على زر أزرق." } }
    ],
    explain: {
      en: "Ratios: #A6A6A6 on white is 2.4:1; white on #FFC94D is 1.5:1; #7F93AD on #E9EEF5 is 2.7:1. Only the screen with #4D4D4D text (8.5:1) and white on #1F5FBF (6.1:1) meets 4.5:1 for normal text, including the button label.",
      ar: "النِّسب: ‎#A6A6A6‎ على الأبيض 2.4:1، والأبيض على ‎#FFC94D‎ ‏1.5:1، و‎#7F93AD‎ على ‎#E9EEF5‎ ‏2.7:1. فقط الشاشة ذات النص ‎#4D4D4D‎ ‏(8.5:1) والأبيض على ‎#1F5FBF‎ ‏(6.1:1) تحقق 4.5:1 للنص العادي، بما في ذلك نص الزر."
    }
  },
  {
    id: "u-error", sc: "1.4.1", dis: ["colorblind", "blind", "cognitive"],
    prompt: { en: "The email entered is incomplete. Which screen shows the error without relying on colour alone?", ar: "البريد الإلكتروني المُدخل غير مكتمل. أي شاشة تُظهر الخطأ دون الاعتماد على اللون وحده؟" },
    options: [
      { ui: { k: "error", variant: "borderOnly" }, d: { en: "The email field border turns red. No other change.", ar: "يتحول إطار حقل البريد إلى الأحمر، دون أي تغيير آخر." } },
      { ui: { k: "error", variant: "labelRed" }, d: { en: "The “Email address” label turns red. No other change.", ar: "تتحول تسمية «Email address» إلى الأحمر، دون أي تغيير آخر." } },
      { ok: true, ui: { k: "error", variant: "textIcon" }, d: { en: "Red border, an exclamation icon and the text “Error: enter a complete email address” below the field.", ar: "إطار أحمر وأيقونة تعجّب ونص «Error: enter a complete email address» أسفل الحقل." } },
      { ui: { k: "error", variant: "bgTint" }, d: { en: "The field background turns pale pink. No other change.", ar: "تتحول خلفية الحقل إلى وردي باهت، دون أي تغيير آخر." } }
    ],
    explain: {
      en: "A red border, red label or pink tint are colour-only cues: invisible to many people with colour blindness and silent for screen readers. The icon plus a text message conveys the error without colour (and meets 3.3.1 Error Identification).",
      ar: "الإطار الأحمر أو التسمية الحمراء أو الخلفية الوردية إشارات لونية فقط: لا يراها كثير من المصابين بعمى الألوان ولا يعلنها قارئ الشاشة. الأيقونة مع رسالة نصية تنقل الخطأ دون الاعتماد على اللون (وتحقق المعيار 3.3.1 تحديد الأخطاء)."
    }
  },
  {
    id: "u-target", sc: "2.5.8", dis: ["motor", "lowvision"],
    prompt: { en: "Which toolbar meets the minimum target size?", ar: "أي شريط أدوات يحقق الحد الأدنى لحجم الهدف؟" },
    options: [
      { ui: { k: "targets", s: 12, g: 0 }, d: { en: "Six icon buttons, each 12 by 12 pixels, touching each other.", ar: "ستة أزرار أيقونات، حجم كل منها 12×12 بكسل، متلاصقة." } },
      { ui: { k: "targets", s: 16, g: 2 }, d: { en: "Six icon buttons, each 16 by 16 pixels, 2 pixels apart.", ar: "ستة أزرار أيقونات، حجم كل منها 16×16 بكسل، بينها 2 بكسل." } },
      { ui: { k: "targets", s: 18, g: 2 }, d: { en: "Six icon buttons, each 18 by 18 pixels, 2 pixels apart.", ar: "ستة أزرار أيقونات، حجم كل منها 18×18 بكسل، بينها 2 بكسل." } },
      { ok: true, ui: { k: "targets", s: 24, g: 4 }, d: { en: "Six icon buttons, each 24 by 24 pixels, 4 pixels apart.", ar: "ستة أزرار أيقونات، حجم كل منها 24×24 بكسل، بينها 4 بكسل." } }
    ],
    explain: {
      en: "Targets need to be at least 24×24 CSS px, or spaced so that a 24px circle centred on each target doesn't overlap another target or its circle. Centres 12, 18 or 20px apart are too close. 24px buttons pass.",
      ar: "يجب ألا يقل الهدف عن 24×24 بكسل CSS، أو أن يُباعد بحيث لا تتقاطع دائرة قطرها 24 بكسل متمركزة عليه مع هدف آخر أو دائرته. المسافات بين المراكز 12 أو 18 أو 20 بكسل قريبة جدًا. أزرار 24 بكسل تنجح."
    }
  },
  {
    id: "u-focus", sc: "2.4.7", dis: ["motor", "lowvision", "cognitive"],
    prompt: { en: "Keyboard focus is on “Save draft”. Which screen shows focus in a way that meets WCAG 2.2 AA?", ar: "تركيز لوحة المفاتيح على «Save draft». أي شاشة تُظهر التركيز بطريقة تحقق WCAG 2.2 بالمستوى AA؟" },
    options: [
      { ui: { k: "focus", variant: "none" }, d: { en: "“Save draft” looks exactly the same as when it is not focused.", ar: "يبدو زر «Save draft» تمامًا كما يبدو دون تركيز." } },
      { ui: { k: "focus", variant: "faint" }, d: { en: "A 1-pixel very light grey (#E4E6EA) outline around “Save draft” on a white page.", ar: "إطار رمادي فاتح جدًا ‎#E4E6EA‎ بسماكة 1 بكسل حول «Save draft» على صفحة بيضاء." } },
      { ui: { k: "focus", variant: "tint" }, d: { en: "“Save draft” background changes from light grey to very pale yellow (#FFF8D6).", ar: "تتغير خلفية «Save draft» من رمادي فاتح إلى أصفر باهت جدًا ‎#FFF8D6‎." } },
      { ok: true, ui: { k: "focus", variant: "strong" }, d: { en: "A 3-pixel solid blue (#1A56DB) outline around “Save draft”, with a small gap.", ar: "إطار أزرق صلب ‎#1A56DB‎ بسماكة 3 بكسل حول «Save draft» مع فراغ صغير." } }
    ],
    explain: {
      en: "2.4.7 needs a visible indicator, and 1.4.11 Non-text Contrast needs the indicator to reach 3:1 against what's next to it. #E4E6EA on white is 1.25:1 and the pale yellow tint is about 1.1:1, which most people won't notice. The 3px #1A56DB outline is 6.2:1.",
      ar: "يتطلب المعيار 2.4.7 مؤشرًا ظاهرًا، ويتطلب المعيار 1.4.11 أن يبلغ تباين المؤشر 3:1 مع ما يجاوره. اللون ‎#E4E6EA‎ على الأبيض 1.25:1 والأصفر الباهت نحو 1.1:1، ولن يلاحظهما معظم الناس. الإطار ‎#1A56DB‎ بسماكة 3 بكسل يحقق 6.2:1."
    }
  },
  {
    id: "u-obscured", sc: "2.4.11", dis: ["motor", "lowvision", "cognitive"],
    prompt: { en: "A keyboard user tabs through the page. On which screen is the focused item not hidden by other content?", ar: "يتنقل مستخدم لوحة المفاتيح في الصفحة بمفتاح Tab. في أي شاشة لا يحجب محتوى آخر العنصرَ المُركَّز عليه؟" },
    options: [
      { ui: { k: "obscured", variant: "cookie" }, d: { en: "A large cookie banner covers the bottom half. The focused “Team” link is completely underneath it.", ar: "شريط ملفات تعريف ارتباط كبير يغطي النصف السفلي، والرابط المُركَّز «Team» مخفي تحته بالكامل." } },
      { ui: { k: "obscured", variant: "header" }, d: { en: "A tall sticky header covers the top. The focused “Basic” link has scrolled completely underneath it.", ar: "ترويسة ثابتة طويلة تغطي الأعلى، والرابط المُركَّز «Basic» مُرِّر ليصبح مخفيًا تحتها بالكامل." } },
      { ok: true, ui: { k: "obscured", variant: "visible" }, d: { en: "A small cookie bar at the bottom. The focused “Pro” link is above it with a blue focus outline, fully visible.", ar: "شريط صغير لملفات تعريف الارتباط في الأسفل، والرابط المُركَّز «Pro» فوقه بإطار تركيز أزرق وظاهر بالكامل." } },
      { ui: { k: "obscured", variant: "chat" }, d: { en: "A chat pop-up covers the bottom right. The focused “Contact sales” button is completely underneath it.", ar: "نافذة دردشة منبثقة تغطي الزاوية السفلية اليمنى، وزر «Contact sales» المُركَّز مخفي تحتها بالكامل." } }
    ],
    explain: {
      en: "When an item receives focus, it must not be entirely hidden by author-created content such as sticky headers, cookie banners or chat widgets. Partly covered passes AA (2.4.11) but fails AAA (2.4.12). Fix with scroll-padding, smaller banners, or by moving focus into the banner.",
      ar: "عندما يستقبل عنصرٌ التركيز يجب ألا يُخفيه بالكامل محتوى أنشأه المطوّر، مثل الترويسات الثابتة أو أشرطة ملفات تعريف الارتباط أو أدوات الدردشة. الإخفاء الجزئي يجتاز المستوى AA ‏(2.4.11) لكنه يُخفق في AAA ‏(2.4.12). الحل: scroll-padding، أو أشرطة أصغر، أو نقل التركيز إلى الشريط."
    }
  },
  {
    id: "u-nontext", sc: "1.4.11", dis: ["lowvision", "colorblind"],
    prompt: { en: "Which form's field borders are visible enough for people with low vision?", ar: "أي نموذج تكون حدود حقوله واضحة بما يكفي لضعاف البصر؟" },
    options: [
      { ui: { k: "nontext", b: "#e5e7eb" }, d: { en: "Input and checkbox borders very light grey #E5E7EB on white.", ar: "حدود الحقول ومربع الاختيار رمادية فاتحة جدًا ‎#E5E7EB‎ على الأبيض." } },
      { ui: { k: "nontext", b: "#d0d4da" }, d: { en: "Input and checkbox borders light grey #D0D4DA on white.", ar: "حدود الحقول ومربع الاختيار رمادية فاتحة ‎#D0D4DA‎ على الأبيض." } },
      { ok: true, ui: { k: "nontext", b: "#6b7280" }, d: { en: "Input and checkbox borders mid grey #6B7280 on white.", ar: "حدود الحقول ومربع الاختيار رمادية متوسطة ‎#6B7280‎ على الأبيض." } },
      { ui: { k: "nontext", b: "#b8bcc4" }, d: { en: "Input and checkbox borders grey #B8BCC4 on white.", ar: "حدود الحقول ومربع الاختيار رمادية ‎#B8BCC4‎ على الأبيض." } }
    ],
    explain: {
      en: "Visual information needed to identify a control, such as the border that shows where to type, needs 3:1 against adjacent colours. #E5E7EB is 1.2:1, #D0D4DA 1.5:1, #B8BCC4 1.9:1. #6B7280 is 4.8:1.",
      ar: "المعلومات المرئية اللازمة لتمييز عنصر التحكم، مثل الحد الذي يبيّن مكان الكتابة، تحتاج إلى تباين 3:1 مع الألوان المجاورة. ‎#E5E7EB‎ يحقق 1.2:1، و‎#D0D4DA‎ ‏1.5:1، و‎#B8BCC4‎ ‏1.9:1، أما ‎#6B7280‎ فيحقق 4.8:1."
    }
  },
  {
    id: "u-labels", sc: "3.3.2", dis: ["cognitive", "blind", "lowvision"],
    prompt: { en: "Which form gives users labels they can see while filling it in?", ar: "أي نموذج يوفّر للمستخدم تسميات يراها أثناء تعبئته؟" },
    options: [
      { ui: { k: "labels", variant: "filled" }, d: { en: "Three filled-in fields (a name, an email, a phone number). The placeholder labels have disappeared; no other labels.", ar: "ثلاثة حقول معبّأة (اسم وبريد ورقم هاتف). اختفت النصوص النائبة، ولا توجد تسميات أخرى." } },
      { ok: true, ui: { k: "labels", variant: "visible" }, d: { en: "Three fields with the labels “Full name”, “Email” and “Phone” shown above each one.", ar: "ثلاثة حقول تعلو كلًّا منها تسمية ظاهرة: «Full name» و«Email» و«Phone»." } },
      { ui: { k: "labels", variant: "icons" }, d: { en: "Three empty fields with only icons inside: a person, an envelope and a hash sign.", ar: "ثلاثة حقول فارغة بداخلها أيقونات فقط: شخص وظرف وعلامة #." } },
      { ui: { k: "labels", variant: "empty" }, d: { en: "Three empty fields under the heading “Your details”, with no labels.", ar: "ثلاثة حقول فارغة تحت عنوان «Your details» دون أي تسميات." } }
    ],
    explain: {
      en: "When input is required, users need labels or instructions. Placeholders vanish once typing starts, icons are open to interpretation (what does # mean?), and unlabeled boxes leave everyone guessing. Persistent visible labels work for everyone.",
      ar: "عندما يُطلب إدخال يحتاج المستخدم إلى تسميات أو تعليمات. النصوص النائبة تختفي بمجرد الكتابة، والأيقونات تحتمل التأويل (ماذا تعني #؟)، والحقول بلا تسميات تترك الجميع يخمّنون. التسميات الظاهرة الدائمة تفيد الجميع."
    }
  },
  {
    id: "u-drag", sc: "2.5.7", dis: ["motor"],
    prompt: { en: "Which task board can be used by someone who can tap but cannot drag?", ar: "أي لوحة مهام يمكن أن يستخدمها شخص يستطيع النقر لكنه لا يستطيع السحب؟" },
    options: [
      { ui: { k: "dragging", variant: "dragOnly" }, d: { en: "Cards with grip handles. Hint: “Drag a card to another column.”", ar: "بطاقات بمقابض سحب. التلميح: «Drag a card to another column.»" } },
      { ui: { k: "dragging", variant: "keyboard" }, d: { en: "Cards with grip handles. Hint: “Drag a card, or press Space and use arrow keys.”", ar: "بطاقات بمقابض سحب. التلميح: «Drag a card, or press Space and use arrow keys.»" } },
      { ui: { k: "dragging", variant: "longPress" }, d: { en: "Cards with grip handles. Hint: “Press and hold a card, then drag it.”", ar: "بطاقات بمقابض سحب. التلميح: «Press and hold a card, then drag it.»" } },
      { ok: true, ui: { k: "dragging", variant: "menu" }, d: { en: "Each card has a “Move” button. Hint: “Drag a card, or select Move to pick a column.”", ar: "في كل بطاقة زر «Move». التلميح: «Drag a card, or select Move to pick a column.»" } }
    ],
    explain: {
      en: "Any function that uses dragging needs a single-pointer alternative: a tap or click, no drag. A keyboard shortcut is good but doesn't help people using a head pointer or eye gaze on touch devices. The Move button does.",
      ar: "أي وظيفة تعتمد على السحب تحتاج إلى بديل بمؤشر واحد: نقرة أو لمسة دون سحب. اختصار لوحة المفاتيح مفيد، لكنه لا يساعد من يستخدم مؤشر الرأس أو تتبّع العين على أجهزة اللمس. زر Move يحقق ذلك."
    }
  },
  {
    id: "u-help", sc: "3.2.6", dis: ["cognitive"],
    prompt: { en: "A checkout has a Help link on every page. Which pair of pages keeps it in a consistent place?", ar: "في عملية الدفع رابط مساعدة في كل صفحة. أي زوج من الصفحات يُبقيه في مكان متّسق؟" },
    options: [
      { ui: { k: "help", p2: "footer" }, d: { en: "Cart page: Help in the header, after the logo. Payment page: Help in the footer.", ar: "صفحة السلة: Help في الترويسة بعد الشعار. صفحة الدفع: Help في التذييل." } },
      { ok: true, ui: { k: "help", p2: "header" }, d: { en: "Cart page and Payment page: Help in the header, after the logo, on both.", ar: "صفحتا السلة والدفع: Help في الترويسة بعد الشعار في كلتيهما." } },
      { ui: { k: "help", p2: "middle" }, d: { en: "Cart page: Help in the header. Payment page: Help in the middle of the page content.", ar: "صفحة السلة: Help في الترويسة. صفحة الدفع: Help في منتصف محتوى الصفحة." } },
      { ui: { k: "help", p2: "beforeLogo" }, d: { en: "Cart page: Help in the header after the logo. Payment page: Help in the header before the logo.", ar: "صفحة السلة: Help في الترويسة بعد الشعار. صفحة الدفع: Help في الترويسة قبل الشعار." } }
    ],
    explain: {
      en: "When help (contact details, a help link, chat or self-help) repeats across pages, it must appear in the same order relative to the other page content. People with cognitive disabilities who need help shouldn't have to hunt for it on each page.",
      ar: "عندما تتكرر وسيلة المساعدة (بيانات التواصل أو رابط المساعدة أو الدردشة أو المساعدة الذاتية) في عدة صفحات، يجب أن تظهر بالترتيب نفسه بالنسبة إلى بقية محتوى الصفحة. لا ينبغي أن يبحث ذوو الإعاقات الإدراكية عن المساعدة من جديد في كل صفحة."
    }
  },
  {
    id: "u-reflow", sc: "1.4.10", dis: ["lowvision"],
    prompt: { en: "At 400% zoom the page is 320 CSS pixels wide. Which layout reflows correctly?", ar: "عند التكبير 400% يصبح عرض الصفحة 320 بكسل CSS. أي تخطيط يُعاد تدفقه بشكل صحيح؟" },
    options: [
      { ui: { k: "reflow", variant: "hscroll" }, d: { en: "Lines of text run off the right edge and a horizontal scroll bar appears.", ar: "أسطر النص تتجاوز الحافة اليمنى ويظهر شريط تمرير أفقي." } },
      { ui: { k: "reflow", variant: "zoomedOut" }, d: { en: "The full desktop layout is shrunk to fit, with three tiny columns of very small text.", ar: "التخطيط المكتبي الكامل مصغّر ليتّسع، بثلاثة أعمدة صغيرة ذات نص صغير جدًا." } },
      { ok: true, ui: { k: "reflow", variant: "wrap" }, d: { en: "A single column: heading, text that wraps onto several lines, and a “Shop now” button.", ar: "عمود واحد: عنوان ونص يلتف على عدة أسطر وزر «Shop now»." } },
      { ui: { k: "reflow", variant: "overlap" }, d: { en: "Two columns squeezed together; their text overlaps and is hard to read.", ar: "عمودان مضغوطان معًا يتداخل نصّاهما ويصعب قراءتهما." } }
    ],
    explain: {
      en: "At 320 CSS px wide, content must be readable without scrolling in two directions and without loss of content. Horizontal scrolling, shrinking the desktop layout and overlapping columns all fail. A single wrapping column passes. Data tables, maps and diagrams are exceptions.",
      ar: "عند عرض 320 بكسل CSS يجب أن يُقرأ المحتوى دون تمرير في اتجاهين ودون فقدان أي محتوى. التمرير الأفقي، وتصغير التخطيط المكتبي، وتداخل الأعمدة كلها تُخفق. العمود الواحد الملتف ينجح. وتُستثنى جداول البيانات والخرائط والمخططات."
    }
  },
  {
    id: "u-sensory", sc: "1.3.3", dis: ["blind", "colorblind", "cognitive"],
    prompt: { en: "Which instruction can be followed without seeing colour, shape or position?", ar: "أي تعليمات يمكن اتباعها دون رؤية اللون أو الشكل أو الموضع؟" },
    options: [
      { ui: { k: "sensory", text: "Press the green button to continue." }, d: { en: "Instruction: “Press the green button to continue.” A grey Back button and a round green Next button.", ar: "التعليمات: «Press the green button to continue.» زر Back رمادي وزر Next أخضر دائري." } },
      { ui: { k: "sensory", text: "Click the round button on the right." }, d: { en: "Instruction: “Click the round button on the right.” A grey Back button and a round green Next button.", ar: "التعليمات: «Click the round button on the right.» زر Back رمادي وزر Next أخضر دائري." } },
      { ok: true, ui: { k: "sensory", text: "Select “Next” to continue." }, d: { en: "Instruction: “Select ‘Next’ to continue.” A grey Back button and a round green Next button.", ar: "التعليمات: «Select ‘Next’ to continue.» زر Back رمادي وزر Next أخضر دائري." } },
      { ui: { k: "sensory", text: "Continue when you hear the chime." }, d: { en: "Instruction: “Continue when you hear the chime.” A grey Back button and a round green Next button.", ar: "التعليمات: «Continue when you hear the chime.» زر Back رمادي وزر Next أخضر دائري." } }
    ],
    explain: {
      en: "Instructions must not rely only on sensory characteristics like colour, shape, position or sound. Screen reader users don't perceive “round” or “on the right”, layouts change on mobile, and Deaf users won't hear a chime. Name the control by its visible text.",
      ar: "يجب ألا تعتمد التعليمات على الخصائص الحسية وحدها كاللون أو الشكل أو الموضع أو الصوت. مستخدمو قارئ الشاشة لا يدركون «الدائري» أو «على اليمين»، والتخطيط يتغير على الجوال، والصمّ لن يسمعوا النغمة. سمِّ عنصر التحكم بنصه الظاهر."
    }
  },
  {
    id: "u-auth", sc: "3.3.8", dis: ["cognitive", "motor"],
    prompt: { en: "Which sign-in screen meets Accessible Authentication (Minimum)?", ar: "أي شاشة تسجيل دخول تحقق معيار المصادقة الميسّرة (الحد الأدنى)؟" },
    options: [
      { ui: { k: "auth", variant: "captcha" }, d: { en: "Email and password, plus a CAPTCHA image of distorted characters to type into a box.", ar: "بريد وكلمة مرور، إضافة إلى صورة CAPTCHA بأحرف مشوّهة يجب كتابتها في حقل." } },
      { ui: { k: "auth", variant: "math" }, d: { en: "Email and password, plus the security check “What is 17 × 6 − 9?”.", ar: "بريد وكلمة مرور، إضافة إلى سؤال أمني «What is 17 × 6 − 9?»." } },
      { ui: { k: "auth", variant: "paste" }, d: { en: "Email and password with a warning: “Pasting is disabled. Type your password.”", ar: "بريد وكلمة مرور مع تحذير: «Pasting is disabled. Type your password.»" } },
      { ok: true, ui: { k: "auth", variant: "passkey" }, d: { en: "Email and password with a Show button and password-manager key icon, a “Use a passkey” button and an “Email me a sign-in link instead” link.", ar: "بريد وكلمة مرور مع زر Show وأيقونة مفتاح لمدير كلمات المرور، وزر «Use a passkey»، ورابط «Email me a sign-in link instead»." } }
    ],
    explain: {
      en: "Transcribing distorted text, doing arithmetic and recalling a password without paste or a password manager are cognitive function tests with no help mechanism. Supporting password managers and paste, passkeys and email links gives a route that doesn't depend on memory or puzzles. (Object-recognition CAPTCHAs are allowed at AA.)",
      ar: "نسخ النص المشوّه، وإجراء العمليات الحسابية، وتذكّر كلمة المرور دون لصق أو مدير كلمات مرور كلها اختبارات للوظائف الإدراكية دون آلية مساعدة. دعم مديري كلمات المرور واللصق ومفاتيح المرور وروابط البريد يوفّر طريقًا لا يعتمد على الذاكرة أو الألغاز. (يُسمح بـ CAPTCHA التعرّف على الأشياء في المستوى AA.)"
    }
  }
];
