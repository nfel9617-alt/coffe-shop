# Coffee Shop — موقع جاهز للرفع على GitHub Pages

## واش فيه المجلد
- `index.html` الصفحة الرئيسية، و`css/style.css` و`js/app.js` الستايل والمنطق.
- `js/config.js` **الملف الوحيد لي تبدلو**: رابط الـ API ورقم واتساب.
- `assets/` الصور (WebP) والفيديوهات (نسخة للكمبيوتر `hero.mp4` ونسخة خفيفة عمودية للهاتف `hero-m.mp4`).
- `apps-script/Code.gs` الباك إند (Google Sheets + Drive).
- `manifest.webmanifest` و`sw.js` باش الموقع يتثبت كتطبيق ويفتح حتى بلا إنترنت.

## 1) النشر على GitHub Pages
1. فك الضغط على الـ ZIP (GitHub ما يفكوش وحدو).
2. اعمل Repository جديد، ثم **Add file ← Upload files** وجر **محتوى** المجلد (كامل الملفات والمجلدات، `index.html` يكون في الجذر).
3. **Settings ← Pages ← Deploy from a branch ← main / (root)** وبعد دقيقة يطلعلك الرابط.
4. (اختياري) في `index.html` بدل `assets/og.jpg` برابط كامل `https://موقعك/assets/og.jpg` باش تظهر الصورة كي يتشارك الرابط.

## 2) قاعدة البيانات (Google Sheets)
1. اعمل Google Sheet جديد ← **Extensions ← Apps Script** ← الصق `apps-script/Code.gs`.
2. شغل الدالة `setup` مرة وحدة ووافق على الصلاحيات (تنشئ الصفحات Menu وReviews وInfo وOrders).
3. **Project Settings ← Script properties**: بدل `ADMIN_PASSWORD`. وزيد `NOTIFY_EMAIL` بإيميلك إذا تحب إشعار على كل طلب جديد.
4. **Deploy ← New deployment ← Web app** (Execute as: Me، Who has access: Anyone) وانسخ رابط `/exec`.
5. الصق الرابط في `js/config.js` داخل `API: ''`، وارفع الملف لـ GitHub.
6. افتح الموقع، **كبس 5 مرات متتالية على اللوقو** (أو اضغط مطولا عليه في الهاتف)، ادخل الباسوورد، وكبس **Save all to database** مرة وحدة باش ينتقل المنيو الحالي للـ Sheet.

## 3) واش يصير بعدها
- الطلبات: الزبون يكبس Send order، يتسجل في صفحة **Orders** (والسيرفر يحسب الأسعار من المنيو مش من المتصفح)، وتتفتح رسالة واتساب جاهزة على `213549458915`. من الإدارة ← تبويب **Orders** تبدل الحالة (new / preparing / ready / done / cancelled).
- التعليقات: تنزل **pending** وتظهر بعد ما تكبس Approve.
- الصور: ترفعها من الإدارة وتتخزن في Drive (مجلد `CoffeeShop Photos`).
- رقم واتساب: من `js/config.js` (`WA`) أو من الإدارة ← Info.

## ملاحظات
- كل تعديل في `Code.gs` لازم **Deploy ← Manage deployments ← New version**.
- بلا `API` في `config.js` الموقع يخدم في وضع تجريبي (البيانات في المتصفح فقط).
- إذا بدلت ملفات الموقع وما بانتش التغييرات: افتح الصفحة مرة وحدة بـ Ctrl+Shift+R (الـ service worker يعطي الأولوية للنسخة الجديدة من الشبكة).
