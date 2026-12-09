# X-MOOD PLATFORM — Simulation Lab

**الرؤية:** عالمك للتعارف والتواصل الاجتماعي وبوابتك للإعلان والاقتصاد والتكنولوجيا الرقمية.

- الاسم الرسمي: **X-MOOD PLATFORM**
- المستودع المختبر التابع: `productionhome2022-hash/x-mood-5000-simulation-lab`
- المستودع الأساسي: [x-mood-platform](https://github.com/productionhome2022-hash/x-mood-platform)
- الفرع المعتمد للعمل: `main`
- صاحب القرار النهائي: **Super Owner**
- الدستور الحاكم: [دستور X-MOOD PLATFORM — 8 ديسمبر 2026](docs/governance/X-MOOD_PLATFORM_SUPREME_GOVERNANCE_CONSTITUTION_2026-12-08.md)

## الهوية التقنية وأصول العلامة المعتمدة

- معرف Android `namespace` و`applicationId` وحزمة Kotlin لـ`MainActivity` ومعرف iOS `PRODUCT_BUNDLE_IDENTIFIER` لهدف Runner: `com.mawdda.platform.app`.
- معرف iOS للاختبارات فقط: `com.mawdda.platform.app.RunnerTests`.
- معرف الحزمة ليس Firebase App ID؛ يجب الحفاظ على تسجيلات Firebase ومشروعات Production وNon-production منفصلة كما يلي:

| البيئة | المنصة | Firebase Project | Firebase App ID |
|---|---|---|---|
| Production | Android | `mawda-app-2026` | `1:697303475139:android:0aad1a52d2276f273ed376` |
| Production | iOS | `mawda-app-2026` | `1:697303475139:ios:7be58cfe1ac9c4c23ed376` |
| Non-production | Android | `mawda-platform-nonprod-2026` | `1:12102454568:android:5f8907b71af845cfa2141d` |
| Non-production | iOS | `mawda-platform-nonprod-2026` | `1:12102454568:ios:c03ae42bbcfca114a2141d` |

- أصل الشعار الكامل: `assets/Xmodule platform logo web.webp` — Git Blob SHA: `18d4df6c72c1f9a4c8fc6bf3ebdf74d3abffff33`.
- أصل الرمز المستقل: `assets/Xmodule platform symbol web.webp` — Git Blob SHA: `9f92699df158556b8b7480d4839bccede735d867`.
- أصل Light: `assets/landing_cinematic_hero.webp` — Git Blob SHA: `d6e1cbc99cc54cdcbc27ae6f6291d5d1c1640f15`.
- أصل Dark وSystem: `assets/file_000000006c9c8210a6de5d8d15df75c3.png` — Git Blob SHA: `0dde9d0b4ac663b7e31853804b0d3573333dff94`.
- الأصول الأربعة أعلاه متحققة الوجود ومتطابقة بين المستودعين على `main`. يمنع استبدالها أو إعادة إنشائها دون قرار Super Owner.
- يحظر ظهور المعرف الخاطئ `com.X-MOOD PLATFORM.platform.app` في الإعدادات الفعالة أو سكربتات التهيئة أو اختبارات العقود أو وثائق الإطلاق الحالية. تحفظ السجلات التاريخية دون تعديل.
- المرجع الحاكم التفصيلي: **المادة 14** من [دستور X-MOOD PLATFORM الكامل](docs/governance/X-MOOD_PLATFORM_SUPREME_GOVERNANCE_CONSTITUTION_2026-12-08.md).

## التبعية والمرجعية

هذا المستودع مختبر تابع لـ X-MOOD PLATFORM، وليس منصة مستقلة ولا مرجعاً حاكماً منفصلاً. يخضع للدستور الكامل المرتبط أعلاه، وهو مطابق للدستور المنشور في المستودع الأساسي. لا يحول وصف «مختبر» أو وجود أدوات المحاكاة إلى إذن بالتشغيل أو النشر أو الإنتاج.

## ضوابط المختبر

- العمل والتطوير والاختبار والتوثيق على `main` فقط؛ لا يُنشأ أو يُستخدم فرع آخر دون موافقة مسبقة وصريحة ومحددة من Super Owner.
- تشغيل أو تفعيل أو إعادة أو استئناف محاكاة 5000 شخصية، أو أي اختبار تحميل يعادل نطاقها، محظور دون موافقة مستقلة مسبقة وصريحة ومحددة من Super Owner لكل تشغيل.
- تعديل ملفات المختبر أو بناء الكود أو إجراء اختبارات محلية لا يمثل موافقة على تشغيل المحاكاة.
- نتائج المختبر لا تعني اعتماد الإنتاج، ولا تمنح إذناً بالنشر أو تغيير Firebase الحي أو الفوترة أو التأثير في بيانات وأعضاء حقيقيين.
- يجب إكمال اختبارات التطوير التقنية المتاحة وتوثيق نتائجها قبل طلب اختبار الأجهزة الفعلية.
- النشر والإنتاج والاختبارات على الأجهزة الفعلية من اختصاص Super Owner وحده وبعد موافقته الصريحة.

## فصل النتائج

يجب التمييز في السجلات بين الاختبارات المحلية وCI والمحاكيات وFirebase Emulator واختبارات التحميل والأجهزة الفعلية والإنتاج. لا يُدعى نجاح اختبار لم ينفذ، ولا تُعامل نتائج المحاكي كدليل على نجاح جهاز فعلي.

هذا README لا يعلن تشغيل محاكاة 5000 شخصية أو اكتمال اختبارات أو اعتماد إنتاجي. تُوثق النتائج الفعلية بأدلتها.
