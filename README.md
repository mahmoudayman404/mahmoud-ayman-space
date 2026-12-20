# Mahmoud Ayman — Personal Space (النسخة الكاملة)

موقع شخصي كامل، صفحة واحدة، مبني من البرومبت اللي محمود كتبه بالحرف — بكل السكاشن اللي طلبها.

## إيه اللي جواه

| السكشن | التفاصيل |
|---|---|
| **Hero** | صورته، الاسم، العنوان المهني، مقدمة، زر "Information About Me" وزر "Contact Me"، وأيقونات السوشيال الستة |
| **Connect** | 6 كروت سوشيال، كل واحد بلونه الرسمي، وكلها بتفتح المكان الصح |
| **About** | التقرير الشخصي كامل: A الهدف المهني · B المهارات التقنية (15 مهارة + 60% إجمالي) · C المهارات الشخصية (10) · D معوقات التعلم (5) · E الـ24 ساعة (donut تفاعلي) · F الروتين اليومي (timeline) · G الرؤية المستقبلية |
| **Learning** | 6 شهادات بصورها الحقيقية — بالضغط على أي واحدة تفتح السكان كامل |
| **Projects** | 6 مشاريع، كل واحد بيفتح تفاصيله: YOLOv11 (بفيديو الديمو) · شات بوت تليجرام n8n · باريس · منصة Mahmoud Ayman AI · ATM · Task Manager |
| **Contact** | واتساب + إيميل + لينكدإن |
| **الوضع الليلي** | مفتاح في الهيدر، والاختيار بيتحفظ في `localStorage` |

## الملفات

```
index.html                  الصفحة
assets/css/style.css        كل التنسيقات
assets/js/main.js           الثيم، المنيو، الأنيميشن، الـdonut، الـlightbox
assets/img/profile.jpg|webp صورة البروفايل على خلفية بيضاء
assets/img/certs/           صور الشهادات (كاملة + مصغرات)
assets/img/icons/           أيقونات السوشيال
assets/video/turtle-demo.mp4 فيديو مشروع التلوث البلاستيكي
```

## تشغيل محلي

```bash
python -m http.server 8000
```
وبعدها افتح `http://localhost:8000`. (لازم سيرفر محلي، مش دبل كليك، لأن الخطوط والملفات بتتحمّل بمسارات نسبية.)

## النشر

### GitHub Pages
1. repo جديد `mahmoud-ayman-space` واختاره Public.
2. ارفع كل الملفات (المجلد كامل).
3. Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save.
4. اللينك: `https://mahmoudayman404.github.io/mahmoud-ayman-space/`

### Cloudflare Pages
1. Workers & Pages → Create → Pages → Upload assets.
2. اسم المشروع `mahmoud-ayman-space`.
3. اسحب مجلد المشروع كامل → Deploy.
4. اللينك: `https://mahmoud-ayman-space.pages.dev`

### Netlify
اسحب المجلد على [app.netlify.com/drop](https://app.netlify.com/drop) — بيشتغل على طول.

## حاجات تستحق المعرفة

- **الخطوط** (Sora + Inter) بتيجي من Google Fonts، فمحتاج إنترنت. لو النت قطع، الموقع بيفتح بخط النظام وشكله يفضل تمام.
- **الصورة** اسمها `profile.jpg` و`profile.webp`. لو غيّرتها حافظ على نفس الأسماء.
- **الألوان**: أول بلوك في `style.css` — متغيّرات `:root` للوضع النهاري و`[data-theme="dark"]` لليلي.
- **نسب المهارات**: كل مهارة عندها `style="--w:75%"` في الـHTML — غيّر الرقم وبس.
- **الـ24 ساعة**: الـdonut مقسوم 3 أجزاء × 33.3% (8 + 8 + 8 = 24). لو غيّرت الساعات، لازم تعدّل الـ`stroke-dasharray` في `style.css` والجدول في الـHTML.
- **الشهادات**: صور حقيقية من البورتفولو بتاعه، مضغوطة (كل صورة ~120KB والمصغّرة ~45KB).
