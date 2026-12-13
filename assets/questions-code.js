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
  },

  /* ===== More questions per principle (POUR) ===== */

  /* ----- 1. Perceivable ----- */
  {
    id: "p-transcript", type: "choose", sc: "1.2.1", dis: ["deaf", "cognitive"],
    prompt: { en: "Your site publishes a podcast episode (audio only). Which version meets the success criterion?",
              ar: "ينشر موقعك حلقة بودكاست (صوت فقط). أي نسخة تحقق معيار النجاح؟" },
    options: [
      { code: '<audio controls src="ep12.mp3"></audio>' },
      { code: '<audio controls src="ep12.mp3"></audio>\n<a href="ep12.mp3" download>Download episode 12</a>' },
      { ok: true, code: '<audio controls src="ep12.mp3"></audio>\n<a href="ep12-transcript.html">Read the transcript of episode 12</a>' },
      { code: '<audio controls src="ep12.mp3"\n       aria-label="Episode 12: Designing for everyone"></audio>' }
    ],
    explain: {
      en: "Prerecorded audio-only content needs a text alternative: a transcript with the same information, including who is speaking. A download link or an accessible name on the player doesn't help someone who can't hear the audio.",
      ar: "المحتوى الصوتي المسجّل مسبقًا يحتاج إلى بديل نصي: نص مكتوب يحمل المعلومات نفسها، بما في ذلك هوية المتحدث. رابط التنزيل أو الاسم الذي يمكن الوصول إليه للمشغّل لا يفيد من لا يستطيع سماع الصوت."
    }
  },
  {
    id: "p-orientation", type: "identify", sc: "1.3.4", dis: ["motor", "lowvision"],
    code: "@media (orientation: portrait) {\n  .app        { display: none; }\n  .rotate-msg { display: block; } /* \"Please rotate your device\" */\n}",
    choices: ["1.3.4", "1.4.3", "2.4.2", "3.3.2"],
    fix: "/* No orientation lock: let the layout adapt */\n.app { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); }",
    explain: {
      en: "Content must not be locked to portrait or landscape unless an orientation is essential (a piano app, a bank cheque). Someone whose device is mounted on a wheelchair can't rotate it. Use a responsive layout instead.",
      ar: "يجب ألا يُقفل المحتوى على الوضع العمودي أو الأفقي إلا إذا كان الاتجاه ضروريًا (تطبيق بيانو أو شيك مصرفي). من يثبّت جهازه على كرسي متحرك لا يستطيع تدويره. استخدم تخطيطًا متجاوبًا بدلًا من ذلك."
    }
  },
  {
    id: "p-reflow", type: "choose", sc: "1.4.10", dis: ["lowvision"],
    prompt: { en: "An article page must still work at 400% zoom (320 CSS pixels wide). Which CSS allows that?",
              ar: "يجب أن تعمل صفحة المقال عند تكبير 400% (عرض 320 بكسل CSS). أي CSS يتيح ذلك؟" },
    options: [
      { code: ".page {\n  width: 1200px;\n}" },
      { code: "body {\n  min-width: 960px;\n}" },
      { ok: true, code: ".page {\n  max-width: 70rem;\n  margin-inline: auto;\n}\n.columns {\n  display: flex;\n  flex-wrap: wrap;\n}" },
      { code: "html { overflow-x: hidden; }\n.page { width: 1200px; }" }
    ],
    explain: {
      en: "At 400% zoom the viewport is about 320 px wide. Fixed widths force sideways scrolling on every line, and overflow-x: hidden simply cuts content off. A max-width with wrapping columns reflows into a single column.",
      ar: "عند التكبير 400% يصبح عرض نافذة العرض نحو 320 بكسل. العروض الثابتة تفرض التمرير الأفقي مع كل سطر، و overflow-x: hidden يقص المحتوى ببساطة. أما max-width مع أعمدة تلتف فتعيد ترتيب المحتوى في عمود واحد."
    }
  },
  {
    id: "p-input-border", type: "choose", sc: "1.4.11", dis: ["lowvision", "colorblind"],
    prompt: { en: "Text fields sit on a white background. Which field style lets people with low vision see where the field is?",
              ar: "حقول النص على خلفية بيضاء. أي نمط للحقل يتيح لضعاف البصر رؤية مكان الحقل؟" },
    options: [
      { code: "input {\n  border: 1px solid #e5e7eb; /* 1.2:1 */\n}" },
      { code: "input {\n  border: none;\n  background: #f9fafb;\n}" },
      { ok: true, code: "input {\n  border: 1px solid #767676; /* 4.5:1 */\n}" },
      { code: "input {\n  border: 0;\n  border-bottom: 1px solid #d1d5db; /* 1.5:1 */\n}" }
    ],
    explain: {
      en: "The visual boundary that identifies a form field needs at least 3:1 contrast against the background. #767676 on white is 4.5:1. Pale grey borders and an almost-white fill are invisible to many people with low vision.",
      ar: "الحد البصري الذي يعرّف حقل النموذج يحتاج إلى تباين 3:1 على الأقل مع الخلفية. اللون ‎#767676‎ على الأبيض يحقق 4.5:1. أما الحدود الرمادية الباهتة والتعبئة شبه البيضاء فلا يراها كثير من ضعاف البصر."
    }
  },
  {
    id: "p-text-spacing", type: "identify", sc: "1.4.12", dis: ["cognitive", "lowvision"],
    code: ".card-title {\n  height: 24px;\n  line-height: 24px;\n  overflow: hidden;\n}",
    choices: ["1.4.12", "1.4.1", "2.1.1", "3.1.1"],
    fix: ".card-title {\n  min-height: 1.5em;\n  line-height: 1.5;\n  /* no fixed height, no overflow: hidden */\n}",
    explain: {
      en: "People with dyslexia often override spacing (line height 1.5, letter spacing 0.12em, word spacing 0.16em). A fixed height with overflow: hidden cuts the title off when they do. Let the box grow with its text.",
      ar: "كثير من المصابين بعسر القراءة يعدّلون التباعد (ارتفاع السطر 1.5، وتباعد الحروف 0.12em، وتباعد الكلمات 0.16em). الارتفاع الثابت مع overflow: hidden يقص العنوان عندئذ. اترك الصندوق يتمدد مع نصه."
    }
  },
  {
    id: "p-tooltip", type: "choose", sc: "1.4.13", dis: ["lowvision", "motor", "cognitive"],
    prompt: { en: "An info icon shows a tooltip. Which version can be reached by keyboard, hovered over and dismissed?",
              ar: "أيقونة معلومات تُظهر تلميحًا. أي نسخة يمكن الوصول إليها بلوحة المفاتيح وتمرير المؤشر فوقها وإغلاقها؟" },
    options: [
      { code: ".tip { display: none; }\n.info:hover + .tip { display: block; }" },
      { code: "info.onmouseenter = () => {\n  show(tip);\n  setTimeout(() => hide(tip), 1500);\n};" },
      { ok: true, code: ".info:hover + .tip,\n.info:focus + .tip,\n.tip:hover { display: block; }\n/* and: Escape hides .tip */" },
      { code: "info.onmouseenter = () => show(tip);\ninfo.onmouseleave = () => hide(tip);" }
    ],
    explain: {
      en: "Extra content on hover or focus must be dismissible (Escape), hoverable (you can move the pointer onto it, so magnifier users can read it) and persistent (it stays until you leave or dismiss it). It also has to appear on keyboard focus, not only on mouse hover.",
      ar: "المحتوى الإضافي الذي يظهر عند التمرير أو التركيز يجب أن يكون قابلًا للإغلاق (Escape)، وقابلًا للتمرير فوقه (يمكن نقل المؤشر إليه ليقرأه مستخدمو المكبّر)، ومستمرًا (يبقى حتى تغادره أو تغلقه). ويجب أن يظهر عند تركيز لوحة المفاتيح أيضًا لا عند تمرير الفأرة فقط."
    }
  },

  /* ----- 2. Operable ----- */
  {
    id: "o-trap", type: "identify", sc: "2.1.2", dis: ["motor", "blind"],
    code: '<div class="player" tabindex="0">…</div>\n<script>\n  player.addEventListener("keydown", (e) => {\n    e.preventDefault(); // capture all keys for shortcuts\n    handleShortcut(e.key);\n  });\n</script>',
    choices: ["2.1.2", "1.4.3", "3.1.1", "1.2.2"],
    fix: 'player.addEventListener("keydown", (e) => {\n  if (e.key === "Tab") return; // let focus leave\n  if (SHORTCUTS[e.key]) { e.preventDefault(); handleShortcut(e.key); }\n});',
    explain: {
      en: "Once a keyboard user tabs into the player, every key is swallowed, including Tab, so they can never move focus out. Handle only the keys you need and let Tab and Shift+Tab through.",
      ar: "بمجرد أن ينتقل مستخدم لوحة المفاتيح إلى المشغّل يُبتلع كل مفتاح، بما في ذلك Tab، فلا يستطيع نقل التركيز إلى خارجه أبدًا. تعامل فقط مع المفاتيح التي تحتاجها واترك Tab وShift+Tab تمرّان."
    }
  },
  {
    id: "o-skip", type: "choose", sc: "2.4.1", dis: ["motor", "blind"],
    prompt: { en: "Every page starts with 40 navigation links. Which markup lets keyboard users jump straight to the content?",
              ar: "تبدأ كل صفحة بـ 40 رابط تنقل. أي ترميز يتيح لمستخدمي لوحة المفاتيح القفز مباشرة إلى المحتوى؟" },
    options: [
      { code: '<div class="nav">…40 links…</div>\n<div id="content">…</div>\n<a href="#top">Back to top</a>' },
      { code: '<a href="#content" style="display:none">Skip to content</a>\n<div class="nav">…40 links…</div>\n<div id="content">…</div>' },
      { ok: true, code: '<a class="skip-link" href="#main">Skip to main content</a>\n<nav>…40 links…</nav>\n<main id="main" tabindex="-1">…</main>' },
      { code: '<div class="nav">…40 links…</div>\n<div id="content" tabindex="0">…</div>' }
    ],
    explain: {
      en: "A skip link as the first focusable element (it can be visually hidden until focused), together with a <main> landmark, lets keyboard and screen reader users bypass repeated blocks. display:none removes the link for everyone, and a “back to top” link doesn't skip anything.",
      ar: "رابط التخطي بوصفه أول عنصر قابل للتركيز (ويمكن إخفاؤه بصريًا حتى يُركّز عليه)، مع معلم ‎<main>‎، يتيح لمستخدمي لوحة المفاتيح وقارئ الشاشة تجاوز الكتل المتكررة. الخاصية display:none تزيل الرابط عن الجميع، ورابط «العودة إلى الأعلى» لا يتخطى شيئًا."
    }
  },
  {
    id: "o-focus-order", type: "choose", sc: "2.4.3", dis: ["motor", "blind", "cognitive"],
    prompt: { en: "A sign-in form shows Email, Password, then a Sign in button. Which markup gives a logical focus order?",
              ar: "يعرض نموذج تسجيل الدخول البريد ثم كلمة المرور ثم زر الدخول. أي ترميز يمنح ترتيب تركيز منطقيًا؟" },
    options: [
      { code: '<input id="email" tabindex="3">\n<input id="pw" type="password" tabindex="1">\n<button tabindex="2">Sign in</button>' },
      { ok: true, code: '<label for="email">Email</label>\n<input id="email" type="email">\n<label for="pw">Password</label>\n<input id="pw" type="password">\n<button>Sign in</button>' },
      { code: '<div style="display:flex; flex-direction:column-reverse">\n  <button>Sign in</button>\n  <input id="pw" type="password">\n  <input id="email">\n</div>' },
      { code: '<input id="email" tabindex="5">\n<input id="pw" type="password">\n<button>Sign in</button>' }
    ],
    explain: {
      en: "Keep the source order the same as the visual order and avoid positive tabindex values. Positive tabindex jumps ahead of everything else on the page, and reversing with CSS makes focus run bottom-to-top while the eye reads top-to-bottom.",
      ar: "اجعل ترتيب الشيفرة مطابقًا للترتيب البصري وتجنّب قيم tabindex الموجبة. القيم الموجبة تقفز فوق كل ما عداها في الصفحة، والعكس عبر CSS يجعل التركيز يتحرك من الأسفل إلى الأعلى بينما تقرأ العين من الأعلى إلى الأسفل."
    }
  },
  {
    id: "o-headings", type: "choose", sc: "2.4.6", dis: ["blind", "cognitive"],
    prompt: { en: "A product page has a section about shipping and returns. Which heading describes the topic?",
              ar: "في صفحة المنتج قسم عن الشحن والإرجاع. أي عنوان يصف الموضوع؟" },
    options: [
      { code: "<h2>More</h2>" },
      { code: "<h2>Section 3</h2>" },
      { ok: true, code: "<h2>Delivery and returns</h2>" },
      { code: "<h2>Click here to read</h2>" }
    ],
    explain: {
      en: "Headings and labels must describe their topic or purpose. Screen reader users often jump from heading to heading, and “More” or “Section 3” tells them nothing out of context.",
      ar: "يجب أن تصف العناوين والتسميات موضوعها أو غرضها. كثيرًا ما يقفز مستخدمو قارئ الشاشة من عنوان إلى آخر، وعبارة «More» أو «Section 3» لا تقول لهم شيئًا خارج السياق."
    }
  },
  {
    id: "o-timeout", type: "choose", sc: "2.2.1", dis: ["cognitive", "motor", "lowvision"],
    prompt: { en: "An online application signs people out after 20 minutes of inactivity. Which approach meets the success criterion?",
              ar: "طلب إلكتروني يُخرج المستخدم بعد 20 دقيقة من عدم النشاط. أي نهج يحقق معيار النجاح؟" },
    options: [
      { code: "setTimeout(signOut, 20 * 60 * 1000);" },
      { code: "setTimeout(() => {\n  signOut();\n  alert(\"Your session expired.\");\n}, 20 * 60 * 1000);" },
      { ok: true, code: "// 2 minutes before: warn, and let them extend\nsetTimeout(() => showDialog(\n  \"You'll be signed out in 2 minutes.\",\n  { button: \"Stay signed in\", onClick: extendSession }\n), 18 * 60 * 1000);" },
      { code: "<p>You have 20 minutes to finish this form.</p>\n<script>setTimeout(signOut, 20 * 60 * 1000);</script>" }
    ],
    explain: {
      en: "For each time limit, users must be able to turn it off, adjust it, or be warned and extend it with a simple action (with at least 20 seconds to respond). Telling people about the limit, or after the fact, isn't enough.",
      ar: "لكل مهلة زمنية يجب أن يستطيع المستخدم إيقافها أو تعديلها أو أن يُنبَّه ويمددها بإجراء بسيط (مع 20 ثانية على الأقل للاستجابة). إخبار المستخدم بالمهلة مسبقًا أو بعد انتهائها لا يكفي."
    }
  },
  {
    id: "o-label-in-name", type: "identify", sc: "2.5.3", dis: ["motor", "blind"],
    code: '<button type="submit" aria-label="Find products">\n  Search\n</button>',
    choices: ["2.5.3", "1.4.1", "2.3.1", "3.1.1"],
    fix: '<button type="submit">Search</button>\n<!-- or: aria-label="Search products" (starts with the visible text) -->',
    explain: {
      en: "The visible label is “Search” but the accessible name is “Find products”. A voice control user who says “click Search” gets nothing. The accessible name must contain the visible text, ideally at the start.",
      ar: "التسمية الظاهرة «Search» لكن الاسم الذي يمكن الوصول إليه «Find products». مستخدم التحكم الصوتي الذي يقول «انقر Search» لا يحصل على شيء. يجب أن يتضمن الاسم الذي يمكن الوصول إليه النص الظاهر، ويُفضّل أن يبدأ به."
    }
  },
  {
    id: "o-carousel", type: "choose", sc: "2.2.2", dis: ["cognitive", "lowvision", "seizure"],
    prompt: { en: "The home page has an auto-advancing carousel of offers. Which version meets the success criterion?",
              ar: "في الصفحة الرئيسية شريط عروض يتقدّم تلقائيًا. أي نسخة تحقق معيار النجاح؟" },
    options: [
      { code: "setInterval(nextSlide, 4000);" },
      { code: ".ticker {\n  animation: scroll 10s linear infinite;\n}" },
      { ok: true, code: '<button type="button" aria-pressed="false" id="pause">\n  Pause slideshow\n</button>\n<script>\n  // also pauses on hover and keyboard focus\n  pause.onclick = toggleRotation;\n</script>' },
      { code: '<marquee>Big sale – 50% off everything!</marquee>' }
    ],
    explain: {
      en: "Anything that moves automatically for more than 5 seconds alongside other content needs a way to pause, stop or hide it. Movement distracts people with attention difficulties and can make people with vestibular disorders feel ill.",
      ar: "أي شيء يتحرك تلقائيًا لأكثر من 5 ثوانٍ بجانب محتوى آخر يحتاج إلى وسيلة لإيقافه مؤقتًا أو إيقافه أو إخفائه. الحركة تشتّت ذوي صعوبات الانتباه وقد تُشعر ذوي الاضطرابات الدهليزية بالإعياء."
    }
  },

  /* ----- 3. Understandable ----- */
  {
    id: "u-lang-parts", type: "choose", sc: "3.1.2", dis: ["blind", "cognitive"],
    prompt: { en: "An English page includes an Arabic greeting. Which markup lets a screen reader pronounce it correctly?",
              ar: "صفحة إنجليزية تتضمن تحية بالعربية. أي ترميز يتيح لقارئ الشاشة نطقها بشكل صحيح؟" },
    options: [
      { code: '<p>We say <span>أهلًا وسهلًا</span> to every visitor.</p>' },
      { code: '<p>We say <span class="arabic">أهلًا وسهلًا</span> to every visitor.</p>' },
      { ok: true, code: '<p>We say <span lang="ar" dir="rtl">أهلًا وسهلًا</span> to every visitor.</p>' },
      { code: '<p>We say <span translate="no">أهلًا وسهلًا</span> to every visitor.</p>' }
    ],
    explain: {
      en: "When a passage is in a different language from the page, mark it with lang. Screen readers then switch voice and pronunciation. A class name or translate=\"no\" changes nothing for assistive technology; dir=\"rtl\" keeps the text direction correct.",
      ar: "عندما يكون مقطع بلغة مختلفة عن لغة الصفحة، علّمه بالسمة lang، فتبدّل برامج قراءة الشاشة الصوت والنطق. اسم الصنف أو translate=\"no\" لا يغيّر شيئًا للتقنيات المساعدة، والسمة dir=\"rtl\" تحافظ على اتجاه النص الصحيح."
    }
  },
  {
    id: "u-on-focus", type: "identify", sc: "3.2.1", dis: ["blind", "motor", "cognitive"],
    code: '<label for="coupon">Coupon code</label>\n<input id="coupon"\n       onfocus="window.open(\'/offers\', \'_blank\')">',
    choices: ["3.2.1", "1.4.3", "2.5.8", "1.1.1"],
    fix: '<label for="coupon">Coupon code</label>\n<input id="coupon">\n<a href="/offers">See current offers</a>',
    explain: {
      en: "Just moving focus to a field opens a new window. Keyboard and screen reader users are thrown out of the form simply by tabbing. Receiving focus must not change context; let people choose to open offers with a link.",
      ar: "مجرد نقل التركيز إلى الحقل يفتح نافذة جديدة، فيُقذف مستخدمو لوحة المفاتيح وقارئ الشاشة خارج النموذج بمجرد الضغط على Tab. يجب ألا يغيّر تلقي التركيز السياق؛ دع المستخدم يختار فتح العروض عبر رابط."
    }
  },
  {
    id: "u-on-input", type: "choose", sc: "3.2.2", dis: ["blind", "lowvision", "cognitive"],
    prompt: { en: "Users pick a country to see local prices. Which version avoids an unexpected change of context?",
              ar: "يختار المستخدم بلدًا لرؤية الأسعار المحلية. أي نسخة تتجنب تغيير السياق بشكل غير متوقع؟" },
    options: [
      { code: '<select onchange="location = this.value">\n  <option value="/sa">Saudi Arabia</option>\n  <option value="/ae">UAE</option>\n</select>' },
      { code: '<select onchange="this.form.submit()">…</select>' },
      { ok: true, code: '<label for="ctry">Country</label>\n<select id="ctry" name="country">…</select>\n<button type="submit">Show prices</button>' },
      { code: '<input type="radio" name="c" onclick="location=\'/sa\'"> Saudi Arabia\n<input type="radio" name="c" onclick="location=\'/ae\'"> UAE' }
    ],
    explain: {
      en: "Changing a setting must not automatically change context (new page, submit, focus jump) unless people were told beforehand. Keyboard users arrowing through the list would be sent to a new page on the first arrow press. A separate button lets them confirm.",
      ar: "يجب ألا يؤدي تغيير إعداد إلى تغيير السياق تلقائيًا (صفحة جديدة أو إرسال أو قفز التركيز) ما لم يُبلَّغ المستخدم مسبقًا. مستخدم لوحة المفاتيح الذي يتنقل بالأسهم في القائمة سيُنقل إلى صفحة جديدة عند أول ضغطة. الزر المنفصل يتيح له التأكيد."
    }
  },
  {
    id: "u-consistent-nav", type: "identify", sc: "3.2.3", dis: ["cognitive", "lowvision", "blind"],
    code: '<!-- Home page -->\n<nav><a>Home</a> <a>Shop</a> <a>Help</a></nav>\n\n<!-- Product page -->\n<nav><a>Help</a> <a>Home</a> <a>Shop</a></nav>',
    choices: ["3.2.3", "2.4.2", "1.4.11", "4.1.2"],
    fix: '<!-- Same order on every page -->\n<nav><a>Home</a> <a>Shop</a> <a>Help</a></nav>',
    explain: {
      en: "Navigation repeated across pages must keep the same relative order. People who rely on memory, magnification or a screen reader learn where things are; shuffling the menu makes them start again on every page.",
      ar: "يجب أن يحافظ التنقل المتكرر عبر الصفحات على الترتيب النسبي نفسه. من يعتمد على الذاكرة أو التكبير أو قارئ الشاشة يتعلّم أماكن العناصر، وتغيير ترتيب القائمة يجبره على البدء من جديد في كل صفحة."
    }
  },
  {
    id: "u-consistent-id", type: "choose", sc: "3.2.4", dis: ["cognitive", "blind"],
    prompt: { en: "The same search button appears on the home page and the help centre. Which pair is consistent?",
              ar: "يظهر زر البحث نفسه في الصفحة الرئيسية ومركز المساعدة. أي زوج متّسق؟" },
    options: [
      { code: '<!-- Home -->\n<button aria-label="Search">🔍</button>\n<!-- Help centre -->\n<button aria-label="Find">🔍</button>' },
      { code: '<!-- Home -->\n<button aria-label="Search">🔍</button>\n<!-- Help centre -->\n<button aria-label="Search">➜</button>' },
      { ok: true, code: '<!-- Home -->\n<button aria-label="Search">🔍</button>\n<!-- Help centre -->\n<button aria-label="Search">🔍</button>' },
      { code: '<!-- Home -->\n<button aria-label="Search">🔍</button>\n<!-- Help centre -->\n<button>🔍</button>' }
    ],
    explain: {
      en: "Components with the same function across pages must be identified consistently: same name, same icon. A different label or icon makes people wonder whether it does something else; a missing name also fails 4.1.2.",
      ar: "يجب تعريف المكونات ذات الوظيفة نفسها عبر الصفحات بشكل متّسق: الاسم نفسه والأيقونة نفسها. التسمية أو الأيقونة المختلفة تجعل المستخدم يتساءل هل تؤدي وظيفة أخرى، وغياب الاسم يُخفق أيضًا في المعيار 4.1.2."
    }
  },
  {
    id: "u-consistent-help", type: "choose", sc: "3.2.6", dis: ["cognitive"],
    prompt: { en: "Your site offers a phone number and live chat as help on many pages. Which layout meets Consistent Help?",
              ar: "يقدّم موقعك رقم هاتف ودردشة مباشرة للمساعدة في صفحات كثيرة. أي تخطيط يحقق معيار المساعدة المتّسقة؟" },
    options: [
      { code: '<!-- Home: help in the header -->\n<header>… <a href="tel:+966…">Call us</a> <button>Chat</button></header>\n<!-- Checkout: help in the footer -->\n<footer>… <button>Chat</button> <a href="tel:…">Call us</a></footer>' },
      { code: '<!-- Home -->\n<header>… <a>Call us</a> <button>Chat</button></header>\n<!-- Checkout -->\n<header>… <button>Chat</button> <a>Call us</a></header>' },
      { ok: true, code: '<!-- Every page, same place and order -->\n<header>\n  <nav>…</nav>\n  <a href="tel:+966…">Call us</a> <button>Chat</button>\n</header>' },
      { code: '<!-- Home -->\n<header><a>Help</a> <a>Home</a> <a>Shop</a></header>\n<!-- Checkout -->\n<header><a>Home</a> <a>Shop</a> <a>Help</a></header>' }
    ],
    explain: {
      en: "New in WCAG 2.2: when help (contact details, chat, a help page) is repeated on multiple pages, it must appear in the same order relative to the other page content. People who struggle to find help shouldn't have to hunt for it on each page.",
      ar: "جديد في WCAG 2.2: عندما تتكرر وسائل المساعدة (بيانات التواصل أو الدردشة أو صفحة المساعدة) في صفحات متعددة، يجب أن تظهر بالترتيب نفسه بالنسبة إلى بقية محتوى الصفحة. من يجد صعوبة في الوصول إلى المساعدة يجب ألا يبحث عنها في كل صفحة من جديد."
    }
  },
  {
    id: "u-error-suggestion", type: "choose", sc: "3.3.3", dis: ["cognitive", "blind"],
    prompt: { en: "Someone types a date of birth in the wrong format. Which error message meets Error Suggestion?",
              ar: "أدخل شخص تاريخ الميلاد بتنسيق خاطئ. أي رسالة خطأ تحقق معيار اقتراح تصحيح الخطأ؟" },
    options: [
      { code: '<p id="dob-err">Invalid input.</p>' },
      { code: '<p id="dob-err">Error 422: validation failed.</p>' },
      { ok: true, code: '<p id="dob-err">Enter the date as DD/MM/YYYY,\n   for example 05/03/1990.</p>' },
      { code: '<p id="dob-err">Date of birth is wrong.</p>' }
    ],
    explain: {
      en: "When an error is detected and a fix is known, tell people how to correct it. “Invalid input” or an error code identifies the problem but leaves people with cognitive disabilities guessing what you want.",
      ar: "عندما يُكتشف خطأ ويكون إصلاحه معروفًا، أخبر المستخدم بطريقة تصحيحه. عبارة «Invalid input» أو رمز الخطأ يحدّد المشكلة لكنه يترك ذوي الإعاقات الإدراكية يخمّنون ما المطلوب."
    }
  },
  {
    id: "u-error-prevention", type: "choose", sc: "3.3.4", dis: ["cognitive", "motor", "blind"],
    prompt: { en: "A banking app lets people transfer money. Which flow meets Error Prevention?",
              ar: "يتيح تطبيق مصرفي تحويل الأموال. أي مسار يحقق معيار منع الأخطاء؟" },
    options: [
      { code: '<button onclick="sendTransfer()">Send</button>' },
      { code: '<input id="amount"\n       onblur="sendTransfer()">' },
      { ok: true, code: '<button onclick="showReview()">Continue</button>\n<!-- Review page: amount, recipient, IBAN -->\n<button>Edit</button>\n<button onclick="sendTransfer()">Confirm transfer</button>' },
      { code: '<button onclick="sendTransfer()">Send</button>\n<p>Transfers are final and can\'t be cancelled.</p>' }
    ],
    explain: {
      en: "For legal commitments, financial transactions and data deletion, submissions must be reversible, checked for errors with a chance to correct them, or confirmed on a review step. A typo in an amount or a slip of the finger shouldn't cost someone money.",
      ar: "في الالتزامات القانونية والمعاملات المالية وحذف البيانات، يجب أن يكون الإرسال قابلًا للتراجع، أو أن تُفحص الأخطاء مع فرصة لتصحيحها، أو أن يُؤكَّد في خطوة مراجعة. خطأ مطبعي في المبلغ أو انزلاق إصبع يجب ألا يكلّف أحدًا ماله."
    }
  },
  {
    id: "u-error-color", type: "identify", sc: "3.3.1", dis: ["blind", "colorblind", "cognitive"],
    code: 'if (!isValidEmail(email.value)) {\n  email.style.borderColor = "red";\n}',
    choices: ["3.3.1", "2.4.4", "1.2.2", "2.5.7"],
    fix: '<input id="email" aria-invalid="true" aria-describedby="email-err">\n<p id="email-err">Enter an email address like name@example.com</p>',
    explain: {
      en: "The only sign of the error is a red border. Screen reader users hear nothing and colour-blind users may not see it. Identify the field and describe the error in text, connected with aria-describedby, and set aria-invalid.",
      ar: "العلامة الوحيدة على الخطأ إطار أحمر. لا يسمع مستخدمو قارئ الشاشة شيئًا، وقد لا يراه المصابون بعمى الألوان. حدّد الحقل وصِف الخطأ نصًا مرتبطًا عبر aria-describedby، واضبط aria-invalid."
    }
  },

  /* ----- 4. Robust ----- */
  {
    id: "r-checkbox", type: "choose", sc: "4.1.2", dis: ["blind", "motor"],
    prompt: { en: "Which “Subscribe to newsletter” checkbox exposes its name, role and checked state?",
              ar: "أي مربع اختيار «Subscribe to newsletter» يُظهر اسمه ودوره وحالة تحديده؟" },
    options: [
      { code: '<div class="checkbox is-checked"\n     onclick="toggle(this)"></div>\nSubscribe to newsletter' },
      { code: '<span role="checkbox" tabindex="0">\n  Subscribe to newsletter\n</span>' },
      { ok: true, code: '<input type="checkbox" id="sub">\n<label for="sub">Subscribe to newsletter</label>' },
      { code: '<div role="checkbox" aria-checked="true">\n  Subscribe to newsletter\n</div>' }
    ],
    explain: {
      en: "A native checkbox with a label gives assistive technology everything: “Subscribe to newsletter, checkbox, not checked”. The div has no role or state; role=\"checkbox\" without aria-checked has no state; and the last one can't be focused and its state never updates.",
      ar: "مربع الاختيار الأصلي مع تسمية يمنح التقنيات المساعدة كل شيء: «Subscribe to newsletter، مربع اختيار، غير محدد». العنصر div بلا دور ولا حالة، و role=\"checkbox\" دون aria-checked بلا حالة، والأخير لا يستقبل التركيز ولا تتحدّث حالته أبدًا."
    }
  },
  {
    id: "r-toggle", type: "choose", sc: "4.1.2", dis: ["blind"],
    prompt: { en: "A “Mute” button turns sound on and off. Which version tells a screen reader whether it is on?",
              ar: "زر «Mute» يشغّل الصوت ويوقفه. أي نسخة تخبر قارئ الشاشة بما إذا كان مفعّلًا؟" },
    options: [
      { code: '<button type="button" class="is-active">Mute</button>' },
      { ok: true, code: '<button type="button" aria-pressed="true">Mute</button>' },
      { code: '<button type="button" title="On">🔇</button>' },
      { code: '<div role="button" class="on">Mute</div>' }
    ],
    explain: {
      en: "The state of a toggle must be programmatically available. aria-pressed=\"true\" is announced as “Mute, toggle button, pressed”. A CSS class is invisible to assistive technology, and title isn't a reliable state.",
      ar: "يجب أن تكون حالة زر التبديل متاحة برمجيًا. السمة aria-pressed=\"true\" تُعلن «Mute، زر تبديل، مضغوط». أما صنف CSS فلا تراه التقنيات المساعدة، والسمة title ليست حالة موثوقة."
    }
  },
  {
    id: "r-expanded", type: "identify", sc: "4.1.2", dis: ["blind"],
    code: '<button class="faq-q" onclick="toggle(\'a1\')">\n  What is your returns policy?\n</button>\n<div id="a1" hidden>…</div>',
    choices: ["4.1.2", "1.4.3", "2.4.2", "3.3.2"],
    fix: '<button class="faq-q" aria-expanded="false" aria-controls="a1">\n  What is your returns policy?\n</button>\n<div id="a1" hidden>…</div>\n<!-- toggle() also flips aria-expanded -->',
    explain: {
      en: "Sighted users see the answer open and close; screen reader users get no state at all. aria-expanded (kept in sync by the script) announces “collapsed” or “expanded”.",
      ar: "يرى المبصرون الإجابة تُفتح وتُغلق، أما مستخدمو قارئ الشاشة فلا يحصلون على أي حالة. السمة aria-expanded (التي يحدّثها السكربت) تعلن «مطوي» أو «موسّع»."
    }
  },
  {
    id: "r-tabs", type: "choose", sc: "4.1.2", dis: ["blind"],
    prompt: { en: "Which tab widget exposes the roles and the selected tab to assistive technology?",
              ar: "أي عنصر تبويبات يُظهر الأدوار والتبويب المحدد للتقنيات المساعدة؟" },
    options: [
      { code: '<div class="tabs">\n  <div class="tab active">Details</div>\n  <div class="tab">Reviews</div>\n</div>' },
      { code: '<div>\n  <span role="tab">Details</span>\n  <span role="tab">Reviews</span>\n</div>' },
      { ok: true, code: '<div role="tablist" aria-label="Product">\n  <button role="tab" aria-selected="true" aria-controls="p1" id="t1">Details</button>\n  <button role="tab" aria-selected="false" aria-controls="p2" id="t2" tabindex="-1">Reviews</button>\n</div>\n<div role="tabpanel" id="p1" aria-labelledby="t1">…</div>' },
      { code: '<ul class="tabs">\n  <li><a href="#" class="selected">Details</a></li>\n  <li><a href="#">Reviews</a></li>\n</ul>' }
    ],
    explain: {
      en: "Custom widgets must expose role, name and state. The ARIA tab pattern gives “Details, tab, selected, 1 of 2”. Styled divs or links say nothing about which tab is selected, and role=\"tab\" without a tablist or aria-selected is incomplete.",
      ar: "يجب أن تُظهر عناصر التحكم المخصصة الدور والاسم والحالة. نمط التبويبات في ARIA يعلن «Details، تبويب، محدد، 1 من 2». أما العناصر المنسّقة أو الروابط فلا تقول شيئًا عن التبويب المحدد، و role=\"tab\" دون tablist أو aria-selected غير مكتمل."
    }
  },
  {
    id: "r-iframe", type: "identify", sc: "4.1.2", dis: ["blind"],
    code: '<iframe src="https://maps.example.com/embed?q=office"\n        width="600" height="400"></iframe>',
    choices: ["4.1.2", "2.3.1", "3.3.7", "1.4.4"],
    fix: '<iframe src="https://maps.example.com/embed?q=office"\n        title="Map of our Riyadh office"\n        width="600" height="400"></iframe>',
    explain: {
      en: "An iframe is a user interface component that needs an accessible name. Without title, screen readers announce “frame” or the URL. A short title tells people what the frame contains before they enter it.",
      ar: "الإطار المضمّن iframe مكوّن واجهة يحتاج إلى اسم يمكن الوصول إليه. من دون title تعلن برامج قراءة الشاشة «إطار» أو عنوان URL. العنوان القصير يخبر المستخدم بمحتوى الإطار قبل الدخول إليه."
    }
  },
  {
    id: "r-switch", type: "choose", sc: "4.1.2", dis: ["blind", "motor"],
    prompt: { en: "A “Dark mode” switch is currently on. Which markup exposes that correctly?",
              ar: "مفتاح «Dark mode» مفعّل حاليًا. أي ترميز يُظهر ذلك بشكل صحيح؟" },
    options: [
      { code: '<div class="switch on" onclick="toggleDark()">\n  Dark mode\n</div>' },
      { code: '<button type="button" role="switch">\n  Dark mode\n</button>' },
      { ok: true, code: '<button type="button" role="switch" aria-checked="true">\n  Dark mode\n</button>' },
      { code: '<input type="checkbox" checked aria-hidden="true">\n<span>Dark mode</span>' }
    ],
    explain: {
      en: "role=\"switch\" needs aria-checked to say whether it is on: “Dark mode, switch, on”. Without it there's no state; the div has no role at all; aria-hidden removes the real checkbox from assistive technology.",
      ar: "يحتاج role=\"switch\" إلى aria-checked ليقول هل هو مفعّل: «Dark mode، مفتاح، مفعّل». من دونه لا توجد حالة، والعنصر div بلا دور أصلًا، والسمة aria-hidden تُخفي مربع الاختيار الحقيقي عن التقنيات المساعدة."
    }
  },
  {
    id: "r-aria-hidden", type: "identify", sc: "4.1.2", dis: ["blind"],
    code: '<div class="cookie-banner" aria-hidden="true">\n  <p>We use cookies.</p>\n  <button>Accept</button>\n</div>',
    choices: ["4.1.2", "2.2.2", "3.1.1", "1.4.10"],
    fix: '<div class="cookie-banner" role="region" aria-label="Cookie notice">\n  <p>We use cookies.</p>\n  <button>Accept</button>\n</div>',
    explain: {
      en: "aria-hidden hides the banner from screen readers, but the Accept button can still be focused with Tab. Screen reader users land on a control with no name or role. Never put aria-hidden on content that contains focusable elements.",
      ar: "السمة aria-hidden تُخفي الشريط عن قارئ الشاشة، لكن زر Accept يبقى قابلًا للتركيز بمفتاح Tab، فيصل مستخدمو قارئ الشاشة إلى عنصر تحكم بلا اسم ولا دور. لا تضع aria-hidden أبدًا على محتوى يضم عناصر قابلة للتركيز."
    }
  },
  {
    id: "r-cart", type: "choose", sc: "4.1.3", dis: ["blind", "cognitive"],
    prompt: { en: "After “Add to cart”, a short message appears and focus stays on the button. Which markup lets screen readers announce it?",
              ar: "بعد «Add to cart» تظهر رسالة قصيرة ويبقى التركيز على الزر. أي ترميز يتيح لقارئ الشاشة إعلانها؟" },
    options: [
      { code: '<p class="toast">Added to cart</p>\n<!-- inserted by JavaScript -->' },
      { code: '<span class="cart-badge">3</span>\n<!-- number updated, nothing else -->' },
      { ok: true, code: '<div role="status"></div>\n<!-- JavaScript later sets its text: -->\n<!-- "Added to cart. 3 items in your cart." -->' },
      { code: '<div aria-live="off">Added to cart</div>' }
    ],
    explain: {
      en: "Status messages that don't take focus must be programmatically determinable through a role or property. role=\"status\" (a polite live region that exists before the text changes) is announced without interrupting. A plain toast or a changed badge is silent.",
      ar: "رسائل الحالة التي لا تأخذ التركيز يجب أن تكون قابلة للتحديد برمجيًا عبر دور أو خاصية. العنصر role=\"status\" (منطقة حية مهذّبة موجودة قبل تغيّر النص) يُعلن دون مقاطعة. أما الإشعار العادي أو الشارة المتغيرة فصامتان."
    }
  },
  {
    id: "r-search-count", type: "identify", sc: "4.1.3", dis: ["blind"],
    code: '<p id="count"></p>\n<script>\n  // runs after each search, focus stays in the search box\n  count.textContent = results.length + " results";\n</script>',
    choices: ["4.1.3", "1.4.3", "2.4.7", "3.2.3"],
    fix: '<p id="count" role="status"></p>',
    explain: {
      en: "Sighted users see “12 results” update; screen reader users, still in the search box, hear nothing and don't know the search worked. role=\"status\" on the container makes the change announced.",
      ar: "يرى المبصرون تحديث «12 results»، أما مستخدمو قارئ الشاشة الذين ما زالوا في مربع البحث فلا يسمعون شيئًا ولا يعرفون أن البحث نجح. إضافة role=\"status\" إلى الحاوية تجعل التغيير مُعلنًا."
    }
  },
  {
    id: "r-autosave", type: "choose", sc: "4.1.3", dis: ["blind", "cognitive"],
    prompt: { en: "A document editor autosaves and shows “All changes saved”. Which markup announces it to screen readers?",
              ar: "يحفظ محرر المستندات تلقائيًا ويُظهر «All changes saved». أي ترميز يعلنها لقارئ الشاشة؟" },
    options: [
      { code: '<span class="saved-indicator">All changes saved</span>' },
      { ok: true, code: '<p role="status">All changes saved</p>' },
      { code: '<p aria-live="polite" aria-hidden="true">All changes saved</p>' },
      { code: '<p role="presentation">All changes saved</p>' }
    ],
    explain: {
      en: "role=\"status\" is an implicit polite live region, so updates are read when the user pauses. A plain span is silent, aria-hidden cancels the live region, and role=\"presentation\" only removes semantics.",
      ar: "العنصر role=\"status\" منطقة حية مهذّبة ضمنيًا، فتُقرأ التحديثات عندما يتوقف المستخدم. أما span العادي فصامت، و aria-hidden يلغي المنطقة الحية، و role=\"presentation\" يزيل الدلالات فقط."
    }
  },
  {
    id: "r-alert", type: "choose", sc: "4.1.3", dis: ["blind", "lowvision"],
    prompt: { en: "The connection drops while someone is filling in a form. Which markup announces the warning without moving focus?",
              ar: "ينقطع الاتصال أثناء تعبئة النموذج. أي ترميز يعلن التحذير دون نقل التركيز؟" },
    options: [
      { code: '<div class="banner banner-error">\n  You are offline. We\'ll save when you reconnect.\n</div>' },
      { ok: true, code: '<div role="alert">\n  You are offline. We\'ll save when you reconnect.\n</div>' },
      { code: '<div role="status" hidden>\n  You are offline. We\'ll save when you reconnect.\n</div>' },
      { code: '<div aria-live="polite" style="display:none">\n  You are offline. We\'ll save when you reconnect.\n</div>' }
    ],
    explain: {
      en: "role=\"alert\" is an assertive live region for important, time-sensitive messages: it's announced immediately without moving focus. A styled banner is silent, and live regions that stay hidden are never read.",
      ar: "العنصر role=\"alert\" منطقة حية حازمة للرسائل المهمة والعاجلة: يُعلن فورًا دون نقل التركيز. أما الشريط المنسّق فصامت، والمناطق الحية التي تبقى مخفية لا تُقرأ أبدًا."
    }
  }
];
