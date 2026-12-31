# Systematica

## النشر على Railway
1. ارفع الملفات على GitHub repo.
2. Railway: New Project > Deploy from GitHub repo.
3. Variables: ضيف `OPENAI_API_KEY` (واختياري `OPENAI_MODEL`).
4. Settings > Networking > Generate Domain.

## تجربة محلية
`OPENAI_API_KEY=... npm start` وافتح http://localhost:3000

## تعديل المحتوى
كله في `content.js`.

## مهم
حط حد صرف شهري في حساب OpenAI. الـ rate limit في الكود تقريبي.
