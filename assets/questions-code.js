/*
 * Code challenge questions.
 * type "choose":   pick the option marked ok:true (the accessible one).
 * type "identify": a failing snippet; pick the success criterion it fails (answer), with a `fix`.
 * dis: disability groups most affected (keys of window.DISABILITIES).
 */
window.CODE_QUESTIONS = [
  {
    id: "c-img-alt", type: "choose", sc: "1.1.1", dis: ["blind", "cognitive"],
    prompt: { en: "The company logo sits at the top of the page. Which markup gives screen reader users the same information sighted users get?",
              ar: "يظهر شعار الشركة أعلى الصفحة. أي ترميز يمنح مستخدمي قارئ الشاشة المعلومات نفسها التي يحصل عليها المبصرون؟" },
    options: [
      { code: '<img src="logo.png">' },
      { code: '<img src="logo.png" alt="logo.png">' },
      { ok: true, code: '<img src="logo.png" alt="Acme Corp logo">\n<!-- or, for a purely decorative image: -->\n<img src="divider.png" alt="">' },
      { code: '<img src="logo.png" title="Acme Corp">' }
    ],
    explain: {
      en: "Every meaningful image needs a text alternative that serves the same purpose: alt=\"Acme Corp logo\". Without alt, screen readers often read the file name; a file name as alt says nothing useful; title is not a reliable text alternative. Purely decorative images get an empty alt=\"\" so they are skipped.",
      ar: "تحتاج كل صورة ذات معنى إلى بديل نصي يؤدي الغرض نفسه: alt=\"Acme Corp logo\". من دون alt تقرأ برامج قراءة الشاشة اسم الملف غالبًا، واسم الملف كنص بديل لا يفيد، والسمة title ليست بديلًا نصيًا موثوقًا. أما الصور الزخرفية فتأخذ alt=\"\" فارغًا لكي تُتجاوز."
    }
  },
  {
    id: "c-label", type: "choose", sc: "1.3.1", dis: ["blind", "cognitive", "motor"],
    prompt: { en: "Which email field is correctly connected to its visible label?",
              ar: "أي حقل بريد إلكتروني مرتبط بشكل صحيح بتسميته الظاهرة؟" },
    options: [
      { code: '<span>Email</span>\n<input type="email" name="email">' },
      { code: '<label>Email</label>\n<input type="email" id="email">' },
      { ok: true, code: '<label for="email">Email</label>\n<input type="email" id="email" name="email">' },
      { code: '<b>Email</b><br>\n<input type="email" name="email">' }
    ],
    explain: {
      en: "The relationship you can see (this text labels that field) must also exist in code. <label for> pointing to the input's id does that: screen readers announce “Email, edit text”, and clicking the label focuses the field, a larger target for people with tremors. A <label> without for/id or wrapping the input is not connected.",
      ar: "العلاقة التي تراها (هذا النص يسمّي ذلك الحقل) يجب أن تكون موجودة في الشيفرة أيضًا. العنصر ‎<label for>‎ الذي يشير إلى معرّف الحقل يحقق ذلك: يعلن قارئ الشاشة «Email، حقل نص»، والنقر على التسمية ينقل التركيز إلى الحقل، فيصبح الهدف أكبر لمن لديهم رعشة. أما ‎<label>‎ دون for/id ودون أن يحيط بالحقل فهو غير مرتبط."
    }
  },
  {
    id: "c-button", type: "choose", sc: "2.1.1", dis: ["motor", "blind"],
    prompt: { en: "Which “Save” control can be used with the keyboard alone?",
              ar: "أي عنصر تحكم «Save» يمكن استخدامه بلوحة المفاتيح وحدها؟" },
    options: [
      { code: '<div class="btn" onclick="save()">Save</div>' },
      { ok: true, code: '<button type="button" onclick="save()">Save</button>' },
      { code: '<span class="btn" role="button" onclick="save()">Save</span>' },
      { code: '<a onclick="save()">Save</a>' }
    ],
    explain: {
      en: "A native <button> is focusable with Tab and fires its click handler on Enter and Space for free. The div and span can't receive focus (role=\"button\" changes only what is announced, not behaviour), and an <a> without href is not focusable either.",
      ar: "العنصر الأصلي ‎<button>‎ يستقبل التركيز بمفتاح Tab وينفّذ معالج النقر عند الضغط على Enter وSpace دون أي جهد إضافي. أما div وspan فلا يستقبلان التركيز (role=\"button\" يغيّر ما يُعلن فقط وليس السلوك)، والعنصر ‎<a>‎ بلا href لا يستقبل التركيز كذلك."
    }
  },
  {
    id: "c-focus", type: "choose", sc: "2.4.7", dis: ["motor", "lowvision", "cognitive"],
    prompt: { en: "Which stylesheet keeps keyboard focus visible?",
              ar: "أي ورقة أنماط تُبقي تركيز لوحة المفاتيح ظاهرًا؟" },
    options: [
      { code: "button:focus {\n  outline: none;\n}" },
      { code: "*:focus {\n  outline: 0;\n  box-shadow: none;\n}" },
      { ok: true, code: "button:focus-visible {\n  outline: 3px solid #1a56db;\n  outline-offset: 2px;\n}" },
      { code: "a:focus, button:focus {\n  outline-color: transparent;\n}" }
    ],
    explain: {
      en: "Keyboard users need to see where they are. Removing or hiding the outline without a replacement fails 2.4.7. :focus-visible with a thick, high-contrast outline shows focus for keyboard users without showing it on every mouse click. The colour #1a56db has 6.2:1 contrast on white, which also satisfies 1.4.11.",
      ar: "يحتاج مستخدمو لوحة المفاتيح إلى رؤية موضعهم. إزالة الإطار أو إخفاؤه دون بديل يُخفق في المعيار 2.4.7. استخدام ‎:focus-visible‎ مع إطار سميك عالي التباين يُظهر التركيز لمستخدمي لوحة المفاتيح دون إظهاره عند كل نقرة بالفأرة. اللون ‎#1a56db‎ يحقق تباينًا 6.2:1 على الأبيض، وهذا يحقق المعيار 1.4.11 أيضًا."
    }
  },
  {
    id: "c-icon-btn", type: "choose", sc: "4.1.2", dis: ["blind"],
    prompt: { en: "A dialog has an “X” close icon. Which version tells assistive technology what it is and what it does?",
              ar: "في نافذة حوار أيقونة إغلاق «X». أي نسخة تُخبر التقنيات المساعدة بماهيتها ووظيفتها؟" },
    options: [
      { code: '<button>\n  <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>\n</button>' },
      { ok: true, code: '<button type="button" aria-label="Close dialog">\n  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">…</svg>\n</button>' },
      { code: '<div class="close" tabindex="0">\n  <svg viewBox="0 0 24 24">…</svg>\n</div>' },
      { code: '<button type="button" aria-label="">\n  <i class="icon-x"></i>\n</button>' }
    ],
    explain: {
      en: "Every control needs a role and an accessible name. The first and last are buttons with no name (“button”, nothing more); the div has neither role nor name. A <button> with aria-label=\"Close dialog\" and the decorative SVG hidden is announced as “Close dialog, button”.",
      ar: "يحتاج كل عنصر تحكم إلى دور واسم يمكن الوصول إليه. الخياران الأول والأخير زرّان بلا اسم (يُعلنان «زر» فقط)، والعنصر div بلا دور ولا اسم. أما ‎<button>‎ مع aria-label=\"Close dialog\" وإخفاء أيقونة SVG الزخرفية فيُعلن «Close dialog، زر»."
    }
  },
  {
    id: "c-lang", type: "choose", sc: "3.1.1", dis: ["blind", "cognitive"],
    prompt: { en: "Which opening tag lets screen readers pronounce an English page correctly?",
              ar: "أي وسم افتتاحي يسمح لقارئ الشاشة بنطق صفحة إنجليزية نطقًا صحيحًا؟" },
    options: [
      { code: "<html>" },
      { code: '<html lang="english">' },
      { ok: true, code: '<html lang="en">\n<!-- Arabic page: <html lang="ar" dir="rtl"> -->' },
      { code: '<html dir="ltr">' }
    ],
    explain: {
      en: "The lang attribute must hold a valid language code (BCP 47), such as en or ar. Screen readers use it to choose the voice and pronunciation rules; browsers use it for translation and hyphenation. “english” is not a valid code and dir only sets text direction.",
      ar: "يجب أن تحتوي السمة lang على رمز لغة صالح (BCP 47) مثل en أو ar. تستخدمها برامج قراءة الشاشة لاختيار الصوت وقواعد النطق، وتستخدمها المتصفحات في الترجمة وتقسيم الكلمات. الكلمة «english» ليست رمزًا صالحًا، والسمة dir تحدد اتجاه النص فقط."
    }
  },
  {
    id: "c-contrast", type: "choose", sc: "1.4.3", dis: ["lowvision", "colorblind"],
    prompt: { en: "Which paragraph style meets the minimum contrast for normal-size body text (4.5:1)?",
              ar: "أي نمط فقرة يحقق الحد الأدنى للتباين لنص المحتوى بالحجم العادي (4.5:1)؟" },
    options: [
      { code: "p {\n  color: #999999;\n  background: #ffffff;\n}" },
      { code: "p {\n  color: #a3a3a3;\n  background: #f5f5f5;\n}" },
      { ok: true, code: "p {\n  color: #595959;\n  background: #ffffff;\n}" },
      { code: "p {\n  color: #ff8c00;\n  background: #ffffff;\n}" }
    ],
    explain: {
      en: "Contrast ratios: #999 on white 2.85:1, #a3a3a3 on #f5f5f5 2.31:1, orange #ff8c00 on white 2.33:1. Only #595959 on white (7.0:1) reaches 4.5:1. Large text (24px, or 18.66px bold) needs 3:1.",
      ar: "نِسَب التباين: ‎#999‎ على الأبيض 2.85:1، و‎#a3a3a3‎ على ‎#f5f5f5‎ ‏2.31:1، والبرتقالي ‎#ff8c00‎ على الأبيض 2.33:1. فقط ‎#595959‎ على الأبيض (7.0:1) يبلغ 4.5:1. أما النص الكبير (24 بكسل، أو 18.66 بكسل عريض) فيحتاج إلى 3:1."
    }
  },
  {
    id: "c-link", type: "choose", sc: "2.4.4", dis: ["blind", "cognitive"],
    prompt: { en: "Each link sits alone in a list of downloads, with no surrounding sentence. Which link text tells users where it goes?",
              ar: "يظهر كل رابط وحده في قائمة تنزيلات دون جملة محيطة. أي نص رابط يخبر المستخدم إلى أين يقوده؟" },
    options: [
      { code: '<a href="/report-2026.pdf">Click here</a>' },
      { code: '<a href="/report-2026.pdf">Read more</a>' },
      { ok: true, code: '<a href="/report-2026.pdf">Annual report 2026 (PDF, 2 MB)</a>' },
      { code: '<a href="/report-2026.pdf"><img src="pdf.svg" alt=""></a>' }
    ],
    explain: {
      en: "Screen reader users often pull up a list of links out of context. “Click here” and “Read more” repeated down a page are indistinguishable, and an icon with empty alt gives the link no name at all. Descriptive text, with file type and size, tells everyone what to expect.",
      ar: "كثيرًا ما يستعرض مستخدمو قارئ الشاشة قائمة الروابط خارج سياقها. عبارتا «Click here» و«Read more» المكررتان في الصفحة لا يمكن التمييز بينهما، والأيقونة ذات alt الفارغ تترك الرابط بلا اسم إطلاقًا. النص الوصفي مع نوع الملف وحجمه يخبر الجميع بما يتوقعونه."
    }
  },
  {
    id: "c-error", type: "choose", sc: "3.3.1", dis: ["blind", "colorblind", "cognitive"],
    prompt: { en: "The phone number entered is invalid. Which markup identifies the error in text?",
              ar: "رقم الهاتف المُدخل غير صالح. أي ترميز يحدّد الخطأ نصيًّا؟" },
    options: [
      { code: '<input id="phone" type="tel"\n       style="border-color: red">' },
      { code: '<input id="phone" type="tel" aria-invalid="true">' },
      { ok: true, code: '<label for="phone">Phone</label>\n<input id="phone" type="tel" aria-invalid="true"\n       aria-describedby="phone-error">\n<p id="phone-error">Error: enter a 10-digit phone number,\n  e.g. 0501234567.</p>' },
      { code: '<p class="toast">Something went wrong.</p>' }
    ],
    explain: {
      en: "The error must say which field is wrong and describe the problem in text. A red border is invisible to screen readers and to many people with colour blindness; aria-invalid alone says “invalid” without saying why; a generic toast doesn't say which field. A text message linked with aria-describedby works for everyone.",
      ar: "يجب أن تحدد رسالة الخطأ الحقلَ الخاطئ وتصف المشكلة نصيًّا. الإطار الأحمر لا يدركه قارئ الشاشة ولا كثير من المصابين بعمى الألوان، والسمة aria-invalid وحدها تقول «غير صالح» دون السبب، والإشعار العام لا يحدد الحقل. الرسالة النصية المرتبطة عبر aria-describedby تفيد الجميع."
    }
  },
  {
    id: "c-captions", type: "choose", sc: "1.2.2", dis: ["deaf", "cognitive"],
    prompt: { en: "A recorded product video includes narration. Which embed meets the captions requirement?",
              ar: "مقطع فيديو مسجّل لمنتج يتضمن تعليقًا صوتيًا. أي تضمين يحقق متطلب الترجمة النصية المرافقة؟" },
    options: [
      { code: '<video src="intro.mp4" controls></video>' },
      { code: '<video src="intro.mp4" controls autoplay muted>\n</video>' },
      { ok: true, code: '<video controls>\n  <source src="intro.mp4" type="video/mp4">\n  <track kind="captions" src="intro.en.vtt"\n         srclang="en" label="English" default>\n</video>' },
      { code: '<video src="intro.mp4" controls\n       title="Intro video with captions"></video>' }
    ],
    explain: {
      en: "Prerecorded video with audio needs synchronised captions. A <track kind=\"captions\"> with a WebVTT file provides them and players show a CC button. Muting doesn't remove the need, and a title that claims captions doesn't add any.",
      ar: "يحتاج الفيديو المسجّل الذي يتضمن صوتًا إلى ترجمة نصية متزامنة. العنصر ‎<track kind=\"captions\">‎ مع ملف WebVTT يوفّرها ويُظهر المشغّل زر CC. كتم الصوت لا يُلغي الحاجة إليها، والعنوان الذي يدّعي وجود ترجمة لا يضيفها."
    }
  },
  {
    id: "c-target", type: "choose", sc: "2.5.8", dis: ["motor", "lowvision"],
    prompt: { en: "A text editor toolbar has a row of icon buttons. Which CSS meets the minimum target size?",
              ar: "في شريط أدوات محرر نصوص صفٌّ من أزرار الأيقونات. أي CSS يحقق الحد الأدنى لحجم الهدف؟" },
    options: [
      { code: ".toolbar { display: flex; gap: 0; }\n.toolbar button {\n  width: 16px; height: 16px;\n}" },
      { code: ".toolbar { display: flex; gap: 2px; }\n.toolbar button {\n  width: 18px; height: 18px;\n}" },
      { ok: true, code: ".toolbar { display: flex; gap: 4px; }\n.toolbar button {\n  min-width: 24px; min-height: 24px;\n}" },
      { code: ".toolbar button {\n  width: 12px; height: 12px;\n  padding: 0; margin: 0;\n}" }
    ],
    explain: {
      en: "Targets must be at least 24×24 CSS pixels, or be spaced so a 24px circle centred on each doesn't touch another target. 16px with no gap, 18px with a 2px gap (centres only 20px apart) and 12px all fail; 24px buttons pass. 44px is better still (2.5.5, AAA).",
      ar: "يجب ألا يقل حجم الهدف عن 24×24 بكسل CSS، أو أن تكون المسافة بين الأهداف بحيث لا تتقاطع دائرة قطرها 24 بكسل متمركزة على كل هدف مع هدف آخر. الأزرار بحجم 16 بكسل بلا فراغ، و18 بكسل بفراغ 2 بكسل (المسافة بين المراكز 20 بكسل فقط)، و12 بكسل كلها تُخفق؛ أما أزرار 24 بكسل فتنجح. والأفضل 44 بكسل (المعيار 2.5.5، المستوى AAA)."
    }
  },
  {
    id: "c-obscured", type: "choose", sc: "2.4.11", dis: ["motor", "lowvision"],
    prompt: { en: "The site has an 80px sticky header. Which CSS stops it from hiding the element that has keyboard focus?",
              ar: "في الموقع ترويسة ثابتة بارتفاع 80 بكسل. أي CSS يمنعها من إخفاء العنصر الذي عليه تركيز لوحة المفاتيح؟" },
    options: [
      { code: "header {\n  position: sticky; top: 0; height: 80px;\n}" },
      { code: ".cookie-banner {\n  position: fixed; bottom: 0; height: 40vh;\n}\n/* stays open until the user accepts */" },
      { ok: true, code: "header {\n  position: sticky; top: 0; height: 80px;\n}\nhtml {\n  scroll-padding-top: 96px;\n}" },
      { code: "header {\n  position: fixed; top: 0; height: 80px;\n  z-index: 9999;\n}" }
    ],
    explain: {
      en: "When focus moves, the browser scrolls the element into view, often right to the top edge, where a sticky or fixed header covers it completely. scroll-padding-top reserves space so the focused element lands below the header. A large persistent banner can likewise hide focused content.",
      ar: "عند انتقال التركيز يُمرِّر المتصفح الصفحة لإظهار العنصر، وغالبًا إلى الحافة العليا تمامًا حيث تغطيه الترويسة الثابتة كليًّا. الخاصية scroll-padding-top تحجز مساحة بحيث يستقر العنصر المُركَّز أسفل الترويسة. وبالمثل قد يُخفي شريطٌ كبير دائم المحتوى المُركَّز عليه."
    }
  },
  {
    id: "c-auth", type: "choose", sc: "3.3.8", dis: ["cognitive", "motor"],
    prompt: { en: "Which sign-in step avoids a cognitive function test?",
              ar: "أي خطوة تسجيل دخول تتجنب اختبار الوظائف الإدراكية؟" },
    options: [
      { code: '<input type="password" id="pw"\n       autocomplete="off" onpaste="return false">' },
      { code: '<label for="code">Type the characters in the image</label>\n<img src="captcha.png" alt="CAPTCHA">\n<input id="code">' },
      { ok: true, code: '<label for="pw">Password</label>\n<input type="password" id="pw"\n       autocomplete="current-password">\n<!-- paste and password managers allowed -->' },
      { code: '<label for="pw2">Retype your password from memory</label>\n<input type="password" id="pw2" onpaste="return false">' }
    ],
    explain: {
      en: "Remembering a password, transcribing distorted characters or solving a puzzle are cognitive function tests. They are allowed only if there is a mechanism that helps, such as a password manager or copy and paste. Blocking paste or autofill breaks that help; autocomplete=\"current-password\" supports it.",
      ar: "تذكّر كلمة المرور أو نسخ أحرف مشوّهة أو حلّ لغز كلها اختبارات للوظائف الإدراكية، ولا يُسمح بها إلا إذا توفرت آلية مساعدة مثل مدير كلمات المرور أو النسخ واللصق. منع اللصق أو التعبئة التلقائية يعطّل هذه المساعدة، أما autocomplete=\"current-password\" فيدعمها."
    }
  },
  {
    id: "c-drag", type: "choose", sc: "2.5.7", dis: ["motor"],
    prompt: { en: "Users reorder tasks by dragging. Which version also works with a single pointer and no dragging?",
              ar: "يعيد المستخدمون ترتيب المهام بالسحب. أي نسخة تعمل أيضًا بمؤشر واحد ودون سحب؟" },
    options: [
      { code: '<ul id="tasks">\n  <li draggable="true">Write report</li>\n  <li draggable="true">Review PR</li>\n</ul>' },
      { code: '<li draggable="true" tabindex="0">\n  Write report\n  <!-- keyboard: Space to grab, arrows to move -->\n</li>' },
      { ok: true, code: '<li draggable="true">\n  Write report\n  <button type="button">Move up</button>\n  <button type="button">Move down</button>\n</li>' },
      { code: '<div class="slider-handle" draggable="true"\n     aria-label="Price"></div>' }
    ],
    explain: {
      en: "2.5.7 asks for a single-pointer alternative (a tap or click) to any dragging action. A keyboard alternative helps keyboard users but not someone using a head pointer, eye gaze or a mouth stick with a touchscreen. Move up/down buttons satisfy it.",
      ar: "يتطلب المعيار 2.5.7 بديلًا بمؤشر واحد (نقرة أو لمسة) لأي حركة سحب. البديل عبر لوحة المفاتيح يفيد مستخدمي لوحة المفاتيح، لكنه لا يفيد من يستخدم مؤشر الرأس أو تتبّع العين أو عصا الفم مع شاشة لمس. أزرار «Move up/Move down» تحقق المعيار."
    }
  },
  {
    id: "c-autocomplete", type: "choose", sc: "1.3.5", dis: ["cognitive", "motor"],
    prompt: { en: "Which first-name field lets browsers and assistive tools recognise and autofill it?",
              ar: "أي حقل للاسم الأول يتيح للمتصفحات والأدوات المساعدة التعرّف عليه وتعبئته تلقائيًا؟" },
    options: [
      { code: '<label for="fn">First name</label>\n<input id="fn" name="fname">' },
      { code: '<label for="fn">First name</label>\n<input id="fn" name="fname" autocomplete="off">' },
      { ok: true, code: '<label for="fn">First name</label>\n<input id="fn" name="fname"\n       autocomplete="given-name">' },
      { code: '<label for="fn">First name</label>\n<input id="fn" name="fname"\n       autocomplete="first-name">' }
    ],
    explain: {
      en: "Fields that collect information about the user need the matching HTML autocomplete token. The valid token for a first name is given-name; first-name is not in the list, and off blocks autofill. This saves typing for people with motor and memory difficulties and lets tools add familiar icons.",
      ar: "تحتاج الحقول التي تجمع معلومات عن المستخدم إلى رمز autocomplete المناسب في HTML. الرمز الصحيح للاسم الأول هو given-name، أما first-name فليس من القائمة، وoff يمنع التعبئة التلقائية. هذا يوفّر الكتابة على ذوي الصعوبات الحركية وصعوبات الذاكرة ويتيح للأدوات إضافة أيقونات مألوفة."
    }
  },
  {
    id: "c-zoom", type: "choose", sc: "1.4.4", dis: ["lowvision"],
    prompt: { en: "Which viewport setting lets mobile users zoom text up to 200%?",
              ar: "أي إعداد لمنفذ العرض يسمح لمستخدمي الجوال بتكبير النص حتى 200%؟" },
    options: [
      { code: '<meta name="viewport"\n  content="width=device-width, user-scalable=no">' },
      { code: '<meta name="viewport"\n  content="width=device-width, maximum-scale=1">' },
      { ok: true, code: '<meta name="viewport"\n  content="width=device-width, initial-scale=1">' },
      { code: '<meta name="viewport"\n  content="width=1200, minimum-scale=1, maximum-scale=1">' }
    ],
    explain: {
      en: "user-scalable=no and maximum-scale=1 stop people with low vision from pinch-zooming. Leave scaling enabled; width=device-width, initial-scale=1 is all most sites need.",
      ar: "الإعدادان user-scalable=no وmaximum-scale=1 يمنعان ضعاف البصر من التكبير بإصبعين. اترك التكبير مفعّلًا؛ فالإعداد width=device-width, initial-scale=1 هو كل ما تحتاجه معظم المواقع."
    }
  },
  {
    id: "c-flash", type: "choose", sc: "2.3.1", dis: ["seizure"],
    prompt: { en: "Which alert animation is safe for people with photosensitive epilepsy?",
              ar: "أي حركة تنبيه آمنة للمصابين بالصرع الحساس للضوء؟" },
    options: [
      { code: ".alert { animation: flash 0.2s steps(1) infinite; }\n@keyframes flash { 50% { background: #ff0000; } }\n/* full-screen overlay */" },
      { code: ".hero { animation: strobe 0.25s infinite; }\n/* whole page alternates black and white */" },
      { ok: true, code: ".alert { animation: pulse 2s ease-in-out 1; }\n@keyframes pulse { 50% { opacity: .85; } }" },
      { code: ".banner { animation: blink 0.3s infinite; }\n/* large area, saturated red */" }
    ],
    explain: {
      en: "Nothing may flash more than three times in any one second unless the flash is below the general and red flash thresholds. Large, saturated-red or high-contrast strobes at 3–5 flashes per second can trigger seizures. A single, gentle opacity pulse is safe.",
      ar: "لا يجوز أن يومض أي شيء أكثر من ثلاث مرات في الثانية الواحدة إلا إذا كان الوميض أقل من حدّي الوميض العام والأحمر. الومضات الكبيرة أو الحمراء المشبعة أو عالية التباين بمعدل 3 إلى 5 ومضات في الثانية قد تسبب نوبات. نبضة شفافية واحدة لطيفة آمنة."
    }
  },

  /* ----- Identify the failed success criterion ----- */
  {
    id: "i-title", type: "identify", sc: "2.4.2", dis: ["blind", "cognitive"],
    code: "<!-- Checkout, step 2 of 3 -->\n<head>\n  <title>Untitled document</title>\n</head>",
    choices: ["2.4.2", "1.1.1", "2.5.8", "1.2.2"],
    fix: "<title>Shipping – Checkout step 2 of 3 | Acme Store</title>",
    explain: {
      en: "The page title is the first thing a screen reader announces and what appears in tabs and history. “Untitled document” doesn't describe the topic or purpose. Put the specific page first, then the site name.",
      ar: "عنوان الصفحة هو أول ما يعلنه قارئ الشاشة، وهو ما يظهر في علامات التبويب والسجل. العنوان «Untitled document» لا يصف موضوع الصفحة ولا غرضها. ضع اسم الصفحة المحدد أولًا ثم اسم الموقع."
    }
  },
  {
    id: "i-color-required", type: "identify", sc: "1.4.1", dis: ["colorblind", "blind", "lowvision"],
    code: '<p>Fields in red are required.</p>\n<label for="n" style="color:#c00">Name</label>\n<input id="n">\n<label for="c">Company</label>\n<input id="c">',
    choices: ["1.4.1", "2.1.1", "2.4.2", "3.1.1"],
    fix: '<p>Fields marked * are required.</p>\n<label for="n">Name <span aria-hidden="true">*</span></label>\n<input id="n" required>',
    explain: {
      en: "Colour is the only way to tell which fields are required. People with colour blindness, and screen reader users, miss it. Add a visible marker such as an asterisk or the word “required”, and the required attribute.",
      ar: "اللون هو الوسيلة الوحيدة لمعرفة الحقول المطلوبة، فيفوت ذلك المصابين بعمى الألوان ومستخدمي قارئ الشاشة. أضف علامة ظاهرة مثل النجمة أو كلمة «مطلوب»، وأضف السمة required."
    }
  },
  {
    id: "i-chart-alt", type: "identify", sc: "1.1.1", dis: ["blind"],
    code: '<img src="sales-q3.png" alt="chart">',
    choices: ["1.1.1", "2.4.7", "3.3.8", "2.5.7"],
    fix: '<img src="sales-q3.png"\n     alt="Q3 sales rose from 120k in July to 180k in September">',
    explain: {
      en: "alt=\"chart\" names the type of image but not the information in it. A text alternative must serve the same purpose: summarise the trend, and give the data in a table or text nearby for complex charts.",
      ar: "النص alt=\"chart\" يذكر نوع الصورة لا المعلومات التي تحملها. يجب أن يؤدي البديل النصي الغرض نفسه: لخّص الاتجاه، وقدّم البيانات في جدول أو نص قريب للمخططات المعقدة."
    }
  },
  {
    id: "i-div-click", type: "identify", sc: "2.1.1", dis: ["motor", "blind"],
    code: '<div class="menu-toggle" onclick="openMenu()">\n  Menu\n</div>',
    choices: ["2.1.1", "1.4.3", "3.1.1", "1.2.2"],
    fix: '<button type="button" aria-expanded="false"\n        onclick="openMenu()">Menu</button>',
    explain: {
      en: "A div with a click handler can't be reached with Tab or activated with Enter or Space, so keyboard users can never open the menu. Use a <button>; aria-expanded also tells screen readers whether the menu is open.",
      ar: "العنصر div مع معالج نقر لا يمكن الوصول إليه بمفتاح Tab ولا تفعيله بـ Enter أو Space، فلا يستطيع مستخدمو لوحة المفاتيح فتح القائمة أبدًا. استخدم ‎<button>‎، والسمة aria-expanded تخبر قارئ الشاشة أيضًا بما إذا كانت القائمة مفتوحة."
    }
  },
  {
    id: "i-sensory", type: "identify", sc: "1.3.3", dis: ["blind", "colorblind", "cognitive"],
    code: '<p>To continue, press the green round button\n   on the right.</p>\n<button class="go">Next</button>',
    choices: ["1.3.3", "1.4.3", "2.4.2", "3.1.1"],
    fix: '<p>To continue, select <strong>Next</strong>.</p>\n<button class="go">Next</button>',
    explain: {
      en: "The instruction relies on colour, shape and position. On a screen reader, a phone layout or with colour blindness, “the green round button on the right” may not exist. Refer to the control by its visible name.",
      ar: "تعتمد التعليمات على اللون والشكل والموضع. مع قارئ الشاشة أو تخطيط الجوال أو عمى الألوان قد لا يوجد «الزر الأخضر الدائري على اليمين». أشر إلى عنصر التحكم باسمه الظاهر."
    }
  },
  {
    id: "i-placeholder", type: "identify", sc: "3.3.2", dis: ["cognitive", "lowvision"],
    code: '<input type="email" placeholder="Email">\n<input type="tel" placeholder="Phone">',
    choices: ["3.3.2", "1.2.2", "2.3.1", "2.5.8"],
    fix: '<label for="em">Email</label>\n<input type="email" id="em" autocomplete="email">\n<label for="ph">Phone</label>\n<input type="tel" id="ph" autocomplete="tel">',
    explain: {
      en: "Placeholder text disappears as soon as someone types, is usually low contrast, and leaves people with memory difficulties guessing what a filled field was for. Use visible labels that stay on screen.",
      ar: "يختفي النص النائب بمجرد بدء الكتابة، وغالبًا ما يكون منخفض التباين، ويترك ذوي صعوبات الذاكرة يخمّنون الغرض من الحقل بعد تعبئته. استخدم تسميات ظاهرة تبقى على الشاشة."
    }
  },
  {
    id: "i-redundant", type: "identify", sc: "3.3.7", dis: ["cognitive", "motor"],
    code: '<!-- Step 1 already asked for the delivery address. Step 3: -->\n<h2>Billing address</h2>\n<label for="b1">Street</label>\n<input id="b1">\n<!-- no way to reuse the delivery address -->',
    choices: ["3.3.7", "1.4.3", "2.4.11", "1.1.1"],
    fix: '<label>\n  <input type="checkbox" checked>\n  Billing address is the same as delivery address\n</label>',
    explain: {
      en: "Information already entered in the same process must be filled in automatically or available to select, unless re-entry is essential (for example, security). Re-typing an address costs effort and causes errors.",
      ar: "يجب أن تُعبّأ المعلومات المُدخلة سابقًا في العملية نفسها تلقائيًا أو تكون متاحة للاختيار، ما لم تكن إعادة الإدخال ضرورية (لأسباب أمنية مثلًا). إعادة كتابة العنوان تكلّف جهدًا وتسبب أخطاء."
    }
  }
];
