# إعداد تسجيل الدخول بالكود (OTP) في Supabase

التطبيق صار يسجّل الدخول بكود من 6 أرقام يصل للبريد بدل رابط (الرابط لا يرجع للتطبيق داخل أندرويد).

## 1) قوالب البريد
من Supabase: **Authentication → Email Templates** عدّل القالبين **Magic Link** و **Confirm signup** (الثاني يُرسل للمستخدم الجديد أول مرة)، واجعل نص القالب فيه الكود:

```html
<h2>كود الدخول إلى ROAD ENGINEERING PRO</h2>
<p>اكتب هذا الكود في التطبيق:</p>
<h1>{{ .Token }}</h1>
<p>الكود صالح لفترة قصيرة. إذا لم تطلبه فتجاهل هذه الرسالة.</p>
```

## 2) إعدادات الدخول
- **Authentication → Providers → Email**: فعّل Email. طول الكود الافتراضي 6 أرقام.
- **Authentication → URL Configuration**: ضع رابط GitHub Pages في Site URL.

## 3) خادم البريد (مهم قبل النشر)
خادم البريد الافتراضي في Supabase محدود جداً (عدد رسائل قليل في الساعة) ومخصص للتجربة فقط.
قبل النشر للمستخدمين، فعّل **Custom SMTP** (من Authentication → SMTP Settings) بخدمة مثل Resend أو Brevo أو بريد نطاقك، وضع اسم المرسل وبريد المرسل.

## 4) جدول المزامنة
شغّل ملف `SUPABASE_SETUP.sql` مرة واحدة من SQL Editor.

## 5) ربط التطبيق
افتح `app-config.json` وضع:
```json
{
  "supabaseUrl": "https://xxxx.supabase.co",
  "supabaseKey": "sb_publishable_...",
  "supportEmail": "your-email@example.com"
}
```
المفتاح Publishable مصمم ليكون علنياً، والحماية تأتي من سياسات RLS في ملف SQL. **لا تضع Service Role Key أبداً.**
