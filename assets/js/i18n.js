/* ==========================================================================
   الترجمة — عربي / إنجليزي
   كل نص في الصفحة عنده data-i18n، والقاموس ده هو اللي بيغيّره.
   اللغة بتتحفظ في المتصفح، والاتجاه بيتقلب لوحده (RTL / LTR).
   ========================================================================== */
(function () {
  var DICT = {
    ar: {
      'nav.tool': 'الأداة',
      'nav.templates': 'النماذج',
      'nav.articles': 'المقالات',
      'nav.about': 'عن الموقع',
      'nav.menu': 'القائمة',
      'nav.footer': 'روابط الفوتر',
      'footer.tagline': 'أداة مجانية لعمل سيرة ذاتية بالعربي والإنجليزي.',
      'lang.switch': 'تبديل لغة الموقع',

      'hero.h1': 'اعمل سيرة ذاتية بالعربي أو الإنجليزي ونزّلها PDF مجاناً',
      'hero.lead': 'اكتب بياناتك، وشوف السيرة بتتبني قدامك لحظة بلحظة، وفي الآخر اطبعها PDF نظيفة بمقاس A4. عربي أو إنجليزي، من غير تسجيل، ومن غير ما بياناتك تطلع من جهازك.',

      'form.basic': 'البيانات الأساسية',
      'form.name': 'الاسم الكامل',
      'form.name.ph': 'محمد سعيد عبد الحميد',
      'form.role': 'المسمى الوظيفي اللي بتدوّر عليه',
      'form.role.ph': 'محاسب عام',
      'form.role.hint': 'مثال: محاسب عام، مهندس مدني، مدرس لغة إنجليزية.',
      'form.email': 'الإيميل',
      'form.phone': 'الموبايل',
      'form.city': 'المدينة',
      'form.city.ph': 'القاهرة، مصر',
      'form.linkedin': 'لينكدإن (اختياري)',
      'form.linkedin.ph': 'linkedin.com/in/username',

      'form.summary': 'نبذة عنك',
      'form.summary.label': '3 أو 4 سطر يشرحوا خبرتك وبتدوّر على إيه',
      'form.summary.ph': 'محاسب بخبرة 4 سنين في شركات التجارة والتوزيع، متخصص في إعداد القوائم المالية ومطابقات البنوك. بدوّر على فرصة في شركة كبيرة فيها نظام محاسبة واضح.',
      'form.summary.hint': 'ده أول حاجة المسؤول بيقراها، فخليها محددة وبدون كلام عام.',

      'form.exp': 'الخبرة العملية',
      'form.addExp': '+ أضف خبرة',
      'exp.item': 'خبرة {n}',
      'exp.remove': 'حذف',
      'exp.role': 'المسمى الوظيفي',
      'exp.role.ph': 'محاسب عام',
      'exp.company': 'الشركة',
      'exp.company.ph': 'شركة النيل للتجارة',
      'exp.from': 'من',
      'exp.from.ph': '2022',
      'exp.to': 'إلى',
      'exp.to.ph': 'حتى الآن',
      'exp.desc': 'إيه اللي عملته (سطر لكل نقطة)',
      'exp.desc.ph': 'إعداد القوائم المالية الشهرية\nمطابقة حسابات البنوك',

      'form.edu': 'التعليم',
      'form.addEdu': '+ أضف مؤهل',
      'edu.item': 'مؤهل {n}',
      'edu.degree': 'المؤهل',
      'edu.degree.ph': 'بكالوريوس تجارة — شعبة محاسبة',
      'edu.school': 'الجامعة أو المعهد',
      'edu.school.ph': 'جامعة القاهرة',
      'edu.year': 'سنة التخرج',
      'edu.year.ph': '2020',

      'form.skills': 'المهارات واللغات',
      'form.skills.label': 'المهارات (افصل بينهم بفاصلة)',
      'form.skills.ph': 'إكسل المتقدم، إعداد القوائم المالية، التحليل المالي، QuickBooks',
      'form.languages': 'اللغات',
      'form.languages.ph': 'العربي (اللغة الأم)، الإنجليزي (جيد جداً)',
      'form.courses': 'دورات وشهادات (سطر لكل واحدة، اختياري)',
      'form.courses.ph': 'شهادة إكسل المتقدم — 2021',

      'form.photo': 'الصورة الشخصية (اختياري)',
      'photo.choose': 'اختار صورة',
      'photo.remove': 'امسح الصورة',
      'photo.round': 'قص دائري',
      'photo.none': 'مفيش صورة',
      'photo.show': 'أظهر الصورة في السيرة',
      'photo.atsNote': 'الصورة والبيانات الشخصية مش بتظهر في قالب الدولي (ATS).',
      'photo.hint': 'الصورة بتفضل على جهازك ومش بتترفع لأي مكان، وبتظهر في السيرة المطبوعة.',

      'form.personal': 'بيانات شخصية (اختياري)',
      'personal.dob': 'تاريخ الميلاد',
      'personal.dob.ph': '10 أغسطس 1999',
      'personal.nationality': 'الجنسية',
      'personal.nationality.ph': 'مصري',
      'personal.marital': 'الحالة الاجتماعية',
      'personal.military': 'الموقف من التجنيد',
      'personal.address': 'العنوان',
      'personal.address.ph': 'المعادي، القاهرة',
      'marital.none': '—',
      'marital.single': 'أعزب',
      'marital.married': 'متزوج',
      'marital.divorced': 'منفصل',
      'marital.widowed': 'أرمل',
      'military.none': '—',
      'military.done': 'أديت الخدمة',
      'military.exempt': 'معافى',
      'military.postponed': 'مؤجل',
      'military.na': 'لا ينطبق',

      'form.style': 'شكل السيرة',
      'form.style.group': 'اختيار شكل السيرة',
      'style.classic': 'كلاسيك',
      'style.modern': 'حديث',
      'style.minimal': 'بسيط',
      'style.pro': 'مصري',
      'style.ats': 'دولي (ATS)',
      'style.hint': 'المصري بيحط الصورة والبيانات الشخصية اللي أصحاب العمل في مصر بيطلبوها. الدولي (ATS) عمود واحد ونص بس، من غير صورة ولا بيانات شخصية، وده الأنسب للتقديم برّه مصر ولأنظمة التوظيف الآلية.',
      'style.hint.extra': 'تقدر تغيّر الشكل في أي وقت، والبيانات بتفضل زي ما هي.',

      'form.tips': 'مراجعة سريعة',
      'tips.score': '{done} من {total}',
      'tips.1': 'اكتب اسمك الكامل زي ما هو في البطاقة',
      'tips.2': 'حدد مسمى وظيفي واضح (مش «باحث عن عمل»)',
      'tips.3': 'سيب وسيلة تواصل واحدة على الأقل',
      'tips.4': 'نبذة من 3 لـ4 سطر تشرح خبرتك',
      'tips.5': 'خبرة واحدة على الأقل بنقط مكتوبة',
      'tips.6': '5 مهارات على الأقل',
      'tips.7': 'أضف مؤهلك الدراسي',

      'preview.download': '⬇ نزّل السيرة PDF',
      'preview.demo': 'بيانات تجريبية',
      'preview.reset': 'امسح الكل',
      'preview.note': 'معاينة A4 · بتتحفظ أوتوماتيك',
      'preview.hint': 'زر التنزيل بيفتح نافذة الطباعة: اختار <strong>«حفظ كـ PDF»</strong> أو <strong>«Save as PDF»</strong>، ومقاس الورق A4. لو لون السيرة مش ظاهر، فعّل خيار «رسومات الخلفية / Background graphics» في نافذة الطباعة.',
      'mobile.download': '⬇ نزّل PDF',
      'mobile.preview': 'شوف المعاينة',
      'reset.confirm': 'هل تريد مسح كل البيانات؟ مش هينفع نرجعها.',

      'how.h2': 'إزاي الأداة بتشتغل',
      'how.c1h': '1. اكتب بياناتك',
      'how.c1p': 'الاسم، الخبرة، التعليم، المهارات. كل حاجة بتتحفظ في متصفحك أوتوماتيك، فلو قفلت الصفحة ورجعت تكمل من نفس الجهاز.',
      'how.c2h': '2. شوف السيرة قدامك',
      'how.c2p': 'المعاينة بمقاس A4 بالظبط، وبتتحدث وأنت بتكتب. تقدر تبدّل بين خمس أشكال وتشوف الفرق فوراً.',
      'how.c3h': '3. اطبع PDF',
      'how.c3p': 'زر التنزيل بيفتح طباعة المتصفح، والمتصفح هو اللي بيرسم العربي، فالحروف بتطلع موصولة ومظبوطة مش مقطّعة. الإنجليزي بيطلع بنفس الطريقة واتجاه من الشمال.',
      'how.privacy': 'بياناتك وصورتك مش بتترفع لأي سيرفر: كل الحساب بيحصل في متصفحك، وإحنا مش بنشوف حاجة.',

      'cta.h2': 'عايز سيرة مصممة بدل الجاهزة؟',
      'cta.p': 'لو محتاج سيرة بتصميم مخصص وتنسيق لشركة معينة، أقدر أعملهالك بنفسي على فايفر.',
      'cta.btn': 'شوف الخدمة على فايفر',

      'articles.h2': 'مقالات تساعدك تكتب سيرة أحسن',
      'articles.note': 'المقالات مكتوبة بالعربي.',
      'art1.h': 'سيرة ذاتية بدون خبرة: إزاي تملأ صفحة كاملة',
      'art1.p': 'مشروع التخرج، التدريبات، العمل التطوعي، والمهارات. أمثلة جاهزة تنقلها زي ما هي.',
      'art2.h': 'سيرة ذاتية لطالب جامعي: من أول سطر لآخر سطر',
      'art2.p': 'ترتيب الأقسام، إيه اللي تحطه وإيه اللي تسيبه، وأمثلة لنبذة تناسب طالب في سنة تالتة.',
      'art3.h': '10 أخطاء في السيرة الذاتية بتضيع عليك الفرصة',
      'art3.p': 'من «باحث عن عمل» في المسمى الوظيفي، لصورة مش محتاجة، لإيميل غريب. وإزاي تصلح كل واحد.',
      'articles.read': 'اقرأ المقال',

      'faq.h2': 'أسئلة شائعة',
      'faq.q1': 'هل الأداة مجانية فعلاً؟',
      'faq.a1': 'أيوه، ومفيش نسخة مدفوعة مخفية. بتكتب، بتنزّل، وخلاص. لو حبيت سيرة بتصميم مخصص، ده خدمة منفصلة على فايفر واختيارية بالكامل.',
      'faq.q2': 'هل بياناتي وصورتي بتترفع على الموقع؟',
      'faq.a2': 'لأ. الأداة بتشتغل جوه متصفحك، والبيانات والصورة بتتحفظ في التخزين المحلي للمتصفح على جهازك بس. مفيش سيرفر بيستقبل حاجة.',
      'faq.q3': 'ليه بستخدم طباعة المتصفح بدل زر تنزيل مباشر؟',
      'faq.a3': 'لأن العربي في مكتبات الـPDF الجاهزة بيتكسر: الحروف بتتفصل والاتجاه بيتقلب. طباعة المتصفح بتستخدم نفس المحرك اللي بيرسم الصفحة، فالنتيجة مظبوطة، وبتديك تحكم في المقاس والهوامش.',
      'faq.q4': 'السيرة بتطلع أكتر من صفحة، أعمل إيه؟',
      'faq.a4': 'قلّل النقط في كل خبرة لـ3 نقط، واشيل الخبرات الأقدم من 10 سنين لو مش ليها علاقة، وقلل المسافات من إعدادات الطباعة. سيرة لشخص خبرته أقل من 10 سنين الأحسن تبقى صفحة واحدة.',
      'faq.q5': 'هل السيرة بتشتغل مع أنظمة التوظيف (ATS)؟',
      'faq.a5': 'القوالب هنا نص حقيقي مش صورة، وترتيب الأقسام واضح، وده اللي بتقدر أنظمة التوظيف تقراه. بس تجنّب تحط بياناتك جوه جدول أو صورة، وخلي المسميات واضحة.',
      'faq.q6': 'أقدر أفتح السيرة وأعدّلها بعدين؟',
      'faq.a6': 'أيوه، على نفس الجهاز ونفس المتصفح: البيانات بتتحفظ لوحدها وبتظهر لما ترجع. لو مسحت بيانات المتصفح بتتمسح معاها، فنزّل الـPDF بعد ما تخلص.',
      'faq.q7': 'السيرة تطلع عربي ولا إنجليزي؟',
      'faq.a7': 'اللي تختاره من زرار اللغة فوق: عربي بترتيب من اليمين، أو إنجليزي بترتيب من الشمال. البيانات نفسها واحدة، بس العناوين والاتجاه بيتغيّروا.',

      'cv.summary': 'نبذة عني',
      'cv.experience': 'الخبرة العملية',
      'cv.education': 'التعليم',
      'cv.skills': 'المهارات',
      'cv.languages': 'اللغات',
      'cv.courses': 'الدورات والشهادات',
      'cv.name.ph': 'اسمك الكامل',
      'cv.role.ph': 'المسمى الوظيفي',
      'cv.dob': 'تاريخ الميلاد',
      'cv.nationality': 'الجنسية',
      'cv.marital': 'الحالة الاجتماعية',
      'cv.military': 'الموقف من التجنيد',
      'cv.address': 'العنوان',
      'cv.empty': 'اكتب بياناتك في الفورم، والمعاينة هتتحدث هنا لحظة بلحظة.',
      'cv.listSep': '، ',
      'cv.photoAlt': 'الصورة الشخصية'
    },

    en: {
      'nav.tool': 'Tool',
      'nav.templates': 'Templates',
      'nav.articles': 'Articles',
      'nav.about': 'About',
      'nav.menu': 'Menu',
      'nav.footer': 'Footer links',
      'footer.tagline': 'A free CV builder — Arabic and English.',
      'lang.switch': 'Switch site language',

      'hero.h1': 'Build a CV in Arabic or English and download it as a PDF — free',
      'hero.lead': 'Type your details and watch the CV build itself as you go, then print it to a clean A4 PDF. Arabic or English, no sign-up, and nothing leaves your device.',

      'form.basic': 'Basic details',
      'form.name': 'Full name',
      'form.name.ph': 'Mohamed Saeed Abdel Hamid',
      'form.role': 'The job title you are applying for',
      'form.role.ph': 'Accountant',
      'form.role.hint': 'e.g. Accountant, Civil Engineer, English teacher.',
      'form.email': 'Email',
      'form.phone': 'Mobile',
      'form.city': 'City',
      'form.city.ph': 'Cairo, Egypt',
      'form.linkedin': 'LinkedIn (optional)',
      'form.linkedin.ph': 'linkedin.com/in/username',

      'form.summary': 'About you',
      'form.summary.label': '3 or 4 lines on your experience and what you are after',
      'form.summary.ph': 'Accountant with 4 years in trading and distribution, focused on monthly financial statements and bank reconciliations. Looking for a role in a larger company with a clear accounting system.',
      'form.summary.hint': 'This is the first thing a recruiter reads, so keep it specific.',

      'form.exp': 'Work experience',
      'form.addExp': '+ Add experience',
      'exp.item': 'Experience {n}',
      'exp.remove': 'Remove',
      'exp.role': 'Job title',
      'exp.role.ph': 'Accountant',
      'exp.company': 'Company',
      'exp.company.ph': 'Nile Trading Co.',
      'exp.from': 'From',
      'exp.from.ph': '2022',
      'exp.to': 'To',
      'exp.to.ph': 'Present',
      'exp.desc': 'What you did (one line per bullet)',
      'exp.desc.ph': 'Prepared the monthly financial statements\nReconciled bank accounts every month',

      'form.edu': 'Education',
      'form.addEdu': '+ Add qualification',
      'edu.item': 'Qualification {n}',
      'edu.degree': 'Qualification',
      'edu.degree.ph': 'BSc in Commerce — Accounting',
      'edu.school': 'University or institute',
      'edu.school.ph': 'Cairo University',
      'edu.year': 'Graduation year',
      'edu.year.ph': '2020',

      'form.skills': 'Skills and languages',
      'form.skills.label': 'Skills (separate with commas)',
      'form.skills.ph': 'Advanced Excel, financial statements, financial analysis, QuickBooks',
      'form.languages': 'Languages',
      'form.languages.ph': 'Arabic (native), English (very good)',
      'form.courses': 'Courses and certificates (one per line, optional)',
      'form.courses.ph': 'Advanced Excel certificate — 2021',

      'form.photo': 'Photo (optional)',
      'photo.choose': 'Choose a photo',
      'photo.remove': 'Remove photo',
      'photo.round': 'Circular crop',
      'photo.none': 'No photo',
      'photo.show': 'Show the photo in the CV',
      'photo.atsNote': 'The photo and personal details are hidden in the International (ATS) template.',
      'photo.hint': 'The photo stays on your device and is never uploaded. It appears in the printed CV.',

      'form.personal': 'Personal details (optional)',
      'personal.dob': 'Date of birth',
      'personal.dob.ph': '10 August 1999',
      'personal.nationality': 'Nationality',
      'personal.nationality.ph': 'Egyptian',
      'personal.marital': 'Marital status',
      'personal.military': 'Military service',
      'personal.address': 'Address',
      'personal.address.ph': 'Maadi, Cairo',
      'marital.none': '—',
      'marital.single': 'Single',
      'marital.married': 'Married',
      'marital.divorced': 'Divorced',
      'marital.widowed': 'Widowed',
      'military.none': '—',
      'military.done': 'Completed',
      'military.exempt': 'Exempt',
      'military.postponed': 'Postponed',
      'military.na': 'Not applicable',

      'form.style': 'CV style',
      'form.style.group': 'Choose the CV style',
      'style.classic': 'Classic',
      'style.modern': 'Modern',
      'style.minimal': 'Minimal',
      'style.pro': 'Egyptian',
      'style.ats': 'International (ATS)',
      'style.hint': 'The Egyptian style carries the photo and the personal details Egyptian employers ask for. International (ATS) is single column, plain text, with no photo and no personal details: the safer choice for applications outside Egypt and for automated screening.',
      'style.hint.extra': 'You can switch the style any time; your details stay as they are.',

      'form.tips': 'Quick check',
      'tips.score': '{done} of {total}',
      'tips.1': 'Use your full name as it appears on your ID',
      'tips.2': 'Give a clear job title (not "job seeker")',
      'tips.3': 'Leave at least one way to reach you',
      'tips.4': 'A 3 to 4 line summary of your experience',
      'tips.5': 'At least one role with bullet points',
      'tips.6': 'At least 5 skills',
      'tips.7': 'Add your education',

      'preview.download': '⬇ Download CV as PDF',
      'preview.demo': 'Sample data',
      'preview.reset': 'Clear all',
      'preview.note': 'A4 preview · saved automatically',
      'preview.hint': 'The download button opens the print dialog: choose <strong>"Save as PDF"</strong> and A4 paper. If the colours are missing, turn on "Background graphics" in the print dialog.',
      'mobile.download': '⬇ Download PDF',
      'mobile.preview': 'See the preview',
      'reset.confirm': 'Clear all the data? This cannot be undone.',

      'how.h2': 'How the tool works',
      'how.c1h': '1. Type your details',
      'how.c1p': 'Name, experience, education, skills. Everything is saved in your browser automatically, so you can close the page and pick up where you left off on the same device.',
      'how.c2h': '2. Watch the CV build',
      'how.c2p': 'The preview is exactly A4 and updates as you type. Switch between five styles and see the difference instantly.',
      'how.c3h': '3. Print to PDF',
      'how.c3p': 'The download button opens your browser print dialog. The browser draws the Arabic itself, so the letters stay joined and correct, and English prints the same way, left to right.',
      'how.privacy': 'Your details and photo are never uploaded: everything happens in your browser and we never see them.',

      'cta.h2': 'Want a designed CV instead?',
      'cta.p': 'If you need a custom design, or a version tailored to one company, I can do that for you on Fiverr.',
      'cta.btn': 'See the service on Fiverr',

      'articles.h2': 'Articles to help you write a better CV',
      'articles.note': 'The articles are written in Arabic.',
      'art1.h': 'A CV with no experience: how to fill a whole page',
      'art1.p': 'Graduation project, training, volunteering and skills. Examples you can copy as they are.',
      'art2.h': 'A CV for a university student, line by line',
      'art2.p': 'Section order, what to include and what to leave out, and summary examples for a third-year student.',
      'art3.h': '10 CV mistakes that cost you the job',
      'art3.p': 'From "job seeker" as a title, to an unnecessary photo, to an odd email address. And how to fix each one.',
      'articles.read': 'Read the article',

      'faq.h2': 'Common questions',
      'faq.q1': 'Is the tool really free?',
      'faq.a1': 'Yes, with no hidden paid tier. You type, you download, that is it. A custom-designed CV is a separate, optional service on Fiverr.',
      'faq.q2': 'Are my details and photo uploaded anywhere?',
      'faq.a2': 'No. The tool runs inside your browser and your details and photo are kept in the browser local storage on your own device. No server receives them.',
      'faq.q3': 'Why use the browser print dialog instead of a download button?',
      'faq.a3': 'Because Arabic breaks in most PDF libraries: letters get separated and the direction flips. The browser print uses the same engine that draws the page, so the result is correct and you control the paper size and margins.',
      'faq.q4': 'The CV runs to more than one page. What should I do?',
      'faq.a4': 'Keep three bullets per role, drop anything older than ten years that is not relevant, and tighten the spacing in the print settings. With under ten years of experience, one page is better.',
      'faq.q5': 'Does the CV work with applicant tracking systems (ATS)?',
      'faq.a5': 'These templates are real text, not images, with a clear section order, which is what an ATS can read. Avoid putting your details inside a table or an image, and keep job titles plain.',
      'faq.q6': 'Can I come back and edit the CV later?',
      'faq.a6': 'Yes, on the same device and browser: your details are saved automatically and appear when you return. Clearing the browser data clears them too, so download the PDF when you are done.',
      'faq.q7': 'Will the CV come out in Arabic or English?',
      'faq.a7': 'Whichever you pick from the language switch at the top: Arabic right to left, or English left to right. It is the same set of details; only the headings and the direction change.',

      'cv.summary': 'PROFESSIONAL SUMMARY',
      'cv.experience': 'EXPERIENCE',
      'cv.education': 'EDUCATION',
      'cv.skills': 'TECHNICAL SKILLS',
      'cv.languages': 'LANGUAGES',
      'cv.courses': 'CERTIFICATIONS AND TRAINING',
      'cv.name.ph': 'Your full name',
      'cv.role.ph': 'Job title',
      'cv.dob': 'Date of birth',
      'cv.nationality': 'Nationality',
      'cv.marital': 'Marital status',
      'cv.military': 'Military service',
      'cv.address': 'Address',
      'cv.empty': 'Start typing in the form and the preview updates here as you go.',
      'cv.listSep': ', ',
      'cv.photoAlt': 'Profile photo'
    }
  };

  var KEY = 'cvsite.lang';
  var lang = 'ar';
  try {
    var saved = localStorage.getItem(KEY);
    if (saved === 'en' || saved === 'ar') lang = saved;
  } catch (e) {}

  window.SITE_I18N = DICT;
  window.siteLang = function () { return lang; };
  window.t = function (key, vars) {
    var table = DICT[lang] || DICT.ar;
    var s = table[key];
    if (s === undefined) s = DICT.ar[key];
    if (s === undefined) s = key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(String(vars[k]));
      });
    }
    return s;
  };

  function apply() {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang-btn') === lang ? 'true' : 'false');
    });

    var name = (window.SITE_CONFIG && window.SITE_CONFIG.name) || '';
    var pageTitle = document.body.getAttribute(lang === 'en' ? 'data-title-en' : 'data-title') || '';
    var tagline = (window.SITE_CONFIG && window.SITE_CONFIG.tagline) || '';
    document.title = pageTitle ? (name + ' · ' + pageTitle) : (name + (tagline ? ' · ' + tagline : ''));
  }

  function setLang(next) {
    if (next !== 'ar' && next !== 'en') return;
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }
  window.setSiteLang = setLang;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    apply();
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-btn')); });
    });
  });
})();
