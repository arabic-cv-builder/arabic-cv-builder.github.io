sitemap.xml — استبدل example.com بدومين الموقع بعد النشر
===========================================================
1) غيّر اسم الموقع من مكان واحد: assets/js/config.js (السطر name)
2) غيّر لينك فايفر من نفس الملف (fiverrUrl)
3) بعد ما تعرف الدومين: افتح sitemap.xml و robots.txt وبدّل example.com بدومينك

نشر الموقع مجاناً على Cloudflare Pages (من غير أي فلوس)
-------------------------------------------------------
1. اعمل حساب مجاني على dash.cloudflare.com
2. من القائمة: Workers & Pages ← Create ← Pages ← Upload assets
3. ارفع محتويات الفولدر ده (كل الملفات: index.html، الصفحات، assets، robots.txt، sitemap.xml)
   ملاحظة: ارفع الملفات نفسها مش الفولدر نفسه، عشان index.html يبقى في الجذر
4. اضغط Deploy، وهيديك لينك على شكل: اسم-عشوائي.pages.dev
5. من Settings ← Custom domains: لو جبت دومين، اربطه هنا (اختياري)

بعد النشر
---------
- افتح اللينك على الموبايل، جرّب تكتب بيانات وتنزّل PDF.
- سجّل الموقع في Google Search Console (مجاني): search.google.com/search-console
  وارفع sitemap.xml عشان جوجل يعرف الصفحات.
- عدّل sitemap.xml و robots.txt بالدومين النهائي.

إزاي تغيّر أي حاجة
-------------------
- اسم الموقع: assets/js/config.js ← name
- لينك فايفر: assets/js/config.js ← fiverrUrl
- الألوان: assets/css/style.css ← المتغيرات في أول الملف (--accent وغيره)
- القوالب (كلاسيك/حديث/بسيط): assets/css/style.css ← أقسام tpl-classic و tpl-modern و tpl-minimal
- نص الفورم: index.html (الأقسام جوه form id="cv-form")
- الطباعة: آخر الملف في style.css ← @media print

الملفات
--------
index.html                 الأداة (الفورم + المعاينة + الطباعة)
templates.html             صفحة النماذج ومقارنة بينهم
cv-without-experience.html مقال: سيرة بدون خبرة
cv-for-students.html       مقال: سيرة طالب جامعي
cv-mistakes.html           مقال: 10 أخطاء في السيرة
about.html                 عن الموقع
privacy.html               سياسة الخصوصية
robots.txt / sitemap.xml   لمحركات البحث
assets/                    الستايل والسكربتات والخط (كله محلي، مفيش طلبات لسيرفرات تانية)

ملاحظة مهمة
------------
الأداة بتشتغل من غير سيرفر: البيانات بتتحفظ في متصفح الزائر بس.
الـPDF بيتعمل من نافذة الطباعة في المتصفح (Save as PDF)، ومقاس الورق A4.
