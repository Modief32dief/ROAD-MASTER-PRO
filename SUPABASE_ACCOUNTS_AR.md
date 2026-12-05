# تفعيل الحسابات (إصدار 9.5) — خطوات لمرة واحدة

التطبيق يدعم الآن: إنشاء حساب بالبريد + كلمة مرور، الدخول بكود البريد، تغيير كلمة المرور، رفع/استعادة البيانات، وحذف الحساب من داخل التطبيق (مطلوب في Google Play).
**الحسابات لا تعمل إلا بعد ربط مشروع Supabase الخاص بك:**

1. أنشئ مشروعاً مجانياً في https://supabase.com ثم افتح **SQL Editor** وشغّل ملف `SUPABASE_SETUP.sql` كاملاً.
2. **Authentication → Providers → Email**: فعّل Email وفعّل Password sign-ins.
   - «Confirm email»: مفعّل = المستخدم يؤكد بريده قبل الدخول (الأفضل). مغلق = دخول فوري بعد التسجيل.
3. **Authentication → Email Templates**: اضبط قالب Magic Link/OTP ليحتوي `{{ .Token }}` (انظر `SUPABASE_EMAIL_TEMPLATE_AR.md`) حتى يعمل «الدخول بكود».
4. **Project Settings → API**: انسخ `Project URL` و `Publishable/anon key` (وليس service_role!) في `app-config.json`:
   ```json
   { "supabaseUrl": "https://xxxx.supabase.co", "supabaseKey": "sb_publishable_...", "supportEmail": "you@example.com", "requireAccount": false }
   ```
   اجعل `requireAccount` قيمته `true` إذا أردت إجبار كل مستخدم على إنشاء حساب قبل الاستخدام. الافتراضي `false` (يظهر عرض إنشاء الحساب أول مرة ويمكن المتابعة كضيف).
5. انشر دالة حذف الحساب: `supabase functions deploy delete-account`
6. **للبريد الحقيقي بكميات كبيرة**: الخدمة المجانية تحدّ عدد رسائل البريد في الساعة؛ اربط SMTP خاص (Authentication → SMTP Settings) قبل الإطلاق العام.
7. شغّل `npm install && npm test && npm run build` ثم اختبر التسجيل والدخول والحذف بحساب تجريبي.

ملاحظة Google Play: أضف رابط صفحة حذف الحساب/الخصوصية في نموذج Data safety (سياسة الخصوصية موجودة في `privacy-policy.html`).
