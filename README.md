# تشغيل تطبيق متابعة جسر وادي محسر

## 1) الرفع على استضافة (GitHub Pages مثلاً)
1. أنشئ مستودعاً على github.com وارفع فيه كل ملفات هذا المجلد.
2. Settings ثم Pages ثم Deploy from a branch (main / root).
3. انسخ الرابط الظاهر، مثل https://NAME.github.io/bridge/

## 2) معرف Google (مرة واحدة)
1. من console.cloud.google.com أنشئ مشروعاً وفعّل Google Drive API.
2. أعد شاشة الموافقة: Internal إن كان لشركتكم Google Workspace، وإلا External بوضع Testing وأضف بريد كل مستخدم ضمن Test users.
3. Credentials ثم Create OAuth client ID ثم Web application.
4. في Authorized JavaScript origins ضع https://NAME.github.io (بدون مسار).
5. انسخ Client ID وضعه في ملف config.js.

## 3) الصلاحيات
شارك ملف اللوج ومجلد "PDF جسر وادي محسر" مع المستخدمين بصلاحية عارض.

## 4) التثبيت على الجوال
- أندرويد (Chrome): قائمة ⋮ ثم "تثبيت التطبيق".
- آيفون (Safari): مشاركة ثم "إضافة إلى الشاشة الرئيسية".

## ملاحظات
- رابط الصفحة عام، لكن البيانات لا تظهر إلا بعد دخول حساب له صلاحية على الملفات. الصفحة تحتوي أسماء الأطراف وشعاراتهم ومدير المشروع.
- الدخول ينتهي بعد ساعة تقريباً، فاضغط زر الدخول من جديد.
- التحديث كل 15 دقيقة والتطبيق مفتوح.
