# PixelDZ — متجر ألعاب أندرويد

متجر ألعاب عربي بتصميم شبابي وتأثيرات ثلاثية الأبعاد، مبني بـ Next.js. يعرض الألعاب ويحمّل ملفات APK من GitHub Releases، ويحفظ البيانات في Supabase.

## التشغيل المحلي

```bash
npm install
cp .env.example .env.local
npm run dev
```

افتح `http://localhost:3000`. بدون إعداد Supabase ستظهر ست ألعاب تجريبية.

## إعداد Supabase

1. أنشئ مشروعاً مجانياً على [supabase.com](https://supabase.com).
2. من SQL Editor نفّذ محتوى `supabase/schema.sql`.
3. من Project Settings → API انسخ:
   - `Project URL` إلى `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` إلى `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` إلى `SUPABASE_SERVICE_ROLE_KEY` (لا تشاركه أبداً).
4. اختر كلمة مرور قوية (16 حرفاً فأكثر) وضعها في `ADMIN_PASSWORD`. الـ API يرفض القيمة الافتراضية `change-me-now`.
5. ضع رابط موقعك النهائي في `NEXT_PUBLIC_SITE_URL` (يُستخدم في sitemap ومعاينة المشاركة).

> إن كان جدول `games` موجوداً من نسخة سابقة، نفّذ `supabase/schema.sql` مرة أخرى: ينشئ دالة `increment_downloads` اللازمة لعدّاد التنزيلات.

## نشر ملفات APK على GitHub Releases

1. أنشئ مستودعاً على GitHub (يمكن أن يكون خاصاً أو عاماً).
2. من صفحة Releases اضغط `Draft a new release`.
3. اختر Tag مثل `v1.0.0` وارفع ملف APK.
4. انسخ رابط الملف، ويبدو هكذا:

```text
https://github.com/USERNAME/REPO/releases/download/v1.0.0/game.apk
```

5. افتح `/dashboard` في الموقع، أدخل كلمة مرور المدير، وأضف اللعبة. من نفس اللوحة يمكنك تمييز الألعاب أو حذفها.

> يجب أن ينتهي الرابط بـ `.apk` ويكون من `github.com/.../releases/download/...`، وإلا يرفضه الـ API.

## النشر على Vercel

1. ارفع المشروع إلى GitHub.
2. اذهب إلى [vercel.com](https://vercel.com) واستورد المستودع.
3. أضف متغيرات البيئة نفسها من `.env.local`.
4. اضغط Deploy. ستحصل على رابط مجاني مثل `pixeldz.vercel.app`.

## ما الجديد في هذه النسخة

- **أمان:** مقارنة كلمة المرور بزمن ثابت، وقفل بعد 5 محاولات فاشلة لمدة 15 دقيقة، وتحقق صارم من كل الحقول، وحصر رابط APK على GitHub Releases، ورفض روابط الغلاف غير https، وترويسات أمان، وقيود على مستوى قاعدة البيانات.
- **عدّاد تنزيلات حقيقي:** زر التحميل يمر عبر `/api/download/[slug]` الذي يزيد العدّاد (مرة واحدة لكل متصفح كل ساعة) ثم يحوّل إلى APK.
- **الألعاب الجديدة تظهر خلال دقيقة** (ISR) وفوراً بعد الإضافة من اللوحة (`revalidatePath`).
- **لوحة إدارة:** إضافة وتمييز وحذف، واختيار لون اللعبة.
- **إحصائيات الصفحة الرئيسية حقيقية** بدل الأرقام الثابتة.
- **SEO:** عنوان ووصف وصورة معاينة لكل لعبة، و`sitemap.xml` و`robots.txt`، وصفحة 404.

## ملاحظات

- لا تحتاج بطاقة دفع دولية: GitHub وSupabase وVercel توفر خططاً مجانية.
- ملف APK يجب أن يكون أقل من 2 GiB لكل ملف على GitHub Releases.
- أندرويد قد يطلب السماح بتثبيت التطبيقات من مصادر خارج المتجر.
- تحديد المحاولات محفوظ في ذاكرة الخادم، وعلى Vercel (serverless) يعمل بشكل جزئي. للحماية الكاملة استخدم Upstash Redis أو Vercel Firewall.
- لتغيير اسم المتجر، عدّل `components/Navbar.tsx` و`app/layout.tsx`.

## هيكل المشروع

```text
app/                 الصفحات وAPI
components/          مكونات الواجهة
lib/                 جلب البيانات، التحقق، صلاحيات الإدارة
types/               أنواع TypeScript
supabase/schema.sql  مخطط قاعدة البيانات
public/covers/       أغلفة تجريبية
```
