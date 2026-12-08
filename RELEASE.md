# تقرير إصدار بيننا | Between Us

## المنتج

[نسخة الويب](https://fahad627.github.io/Ggg/) · [سياسة الخصوصية](https://fahad627.github.io/Ggg/privacy.html) · [الدعم](https://fahad627.github.io/Ggg/support.html)

لعبة رومانسية للزوجين البالغين على جهاز واحد. تتكوّن من ١٢ جولة موزعة على ثلاث مراحل، مع أسئلة وتحديات وأظرف مخفية، وإمكانية تخطي أي بطاقة، ومؤقت اختياري، وملخص للجلسة. المحتوى غزل وحوار ناضج وقد اختير أسلوبه مع مراعاة إرشادات مراجعة المتجر 1.1.4.

| البند | الحالة |
|---|---|
| المحتوى | ٥٠٤ بطاقات ثنائية اللغة بنصوص مستقلة، موزعة على ١٦٨ موضوعًا. لكل بطاقة عنوان مرتبط بمحتواها، وصياغة سعودية وإنجليزية طبيعية. |
| التخصيص | خمس فئات لمدة العلاقة. يعطي الاختيار الأولوية لبطاقات الفئة، ثم يدوّر البطاقات المشتركة، ثم يعود للأقدم عرضًا. |
| الخصوصية | لا حسابات أو إعلانات أو تتبّع. الإعدادات ومعرّفات البطاقات المعروضة تحفظ محليًا مع زر مسح السجل. |
| العمل دون إنترنت | نسخة الويب تتطلب تحميلًا أوليًا. تطبيق SwiftUI يضمّ البطاقات والصوت في الحزمة. |
| الشراء | الخطة هي تطبيق مدفوع مقدمًا مرة واحدة. السعر السعودي المطلوب 29.99 ريال، ويُتحقق من النقطة المتاحة عند إعداد التسعير. نسخة الويب متاحة للعب مجانًا في الرابط أعلاه. |
| iOS | مشروع Xcode أصلي، أيقونة للمتجر، بيان خصوصية، ومعرّف حزمة مقترح `com.fahad627.betweenus`. إصدار المتجر يتطلب التحقق على iPhone والتوقيع ومراجعة Apple. |

## تحرير المحتوى ومراجعه

أعيدت كتابة البطاقات بالعربية السعودية والإنجليزية على مستوى كل سؤال ونشاط. استُخدمت مبادئ معرفة الشريك، والتقدير، والاستماع، والوقت المشترك، والتدرج في الإفصاح لتنظيم الجولات. النصوص مؤلفة للتطبيق، والتخصيص بحسب مدة العلاقة اختيار تحريري.

استُرشد بمقال معهد غوتمان الذي يشرح خرائط الحب وعلاقتها بكتاب John Gottman، The Seven Principles for Making Marriage Work، وبمقال Anita Chlipala عن الأسئلة المفتوحة المرتبط بكتابها First Comes Us. روجعت أيضًا إرشادات Greater Good in Action حول التدرج وتبادل الإجابات في تمرين 36 Questions for Increasing Closeness. تمت مراجعة المواد المنشورة على المواقع التالية. المحتوى مقتبس من أفكارها العامة بصياغة جديدة. اللعبة منتج مستقل.

- [خرائط الحب وعلاقتها بكتاب The Seven Principles for Making Marriage Work](https://www.gottman.com/blog/the-sound-relationship-house-build-love-maps/)
- [مقال Anita Chlipala المرتبط بكتاب First Comes Us](https://www.gottman.com/blog/10-questions-happy-couples-constantly-asking-one-another/)
- [إرشادات التدرج في الإفصاح من Greater Good in Action](https://ggia.berkeley.edu/practice/36_questions_for_increasing_closeness/)

## نتائج التحقق

نجحت ١٨ حالة اختبار: ١٠ للمحرك، و٤ في Chromium، و٤ في WebKit. شُغّلت نسخة الويب المنشورة بعد قطع اتصال المتصفح فعليًا. نجح بناء تطبيق iOS في Xcode للمحاكي وفحص حزمة البطاقات والصوت وبيان الخصوصية. يبقى اختبار iPhone فعلي قبل إرسال إصدار المتجر.

- اختبارات محرك اللعب تتحقق من البطاقات واللغتين، وتصعيد الجولات، وتدوير ١٨ جلسة كاملة لكل مدة قبل التكرار عند عرض جميع البطاقات، وتحمل مشاكل التخزين.
- اختبارات المتصفح تغطي الجلسة الكاملة والأظرف والمؤقت وتبديل اللغة ومسح السجل والتحميل دون اتصال وواجهة بعرض ٣٢٠ بكسل.
- [نتائج المحرك وChromium وWebKit](https://github.com/fahad627/Ggg/actions/runs/47923015843/job/146990832819) · [بناء iOS وفحص الحزمة](https://github.com/fahad627/Ggg/actions/runs/47921396641/job/146985062129) · [تشغيل المحاكي وصور iPhone](https://github.com/fahad627/Ggg/actions/runs/47923015843)

## نص صفحة App Store

| الحقل | العربية | English |
|---|---|---|
| الاسم | بيننا | Between Us |
| العنوان الفرعي | لعبة رومانسية للزوجين | A private game for couples |
| الوصف الترويجي | ١٢ جولة من الغزل والضحك والحوار. اختارا مدة علاقتكما، وافتحا أول بطاقة. | Twelve rounds of playful conversation and romance. Choose how long you have been together and open the first card. |
| الوصف | بيننا لعبة رومانسية للزوجين البالغين. تدرّجا من أسئلة خفيفة إلى اعترافات لطيفة وتحديات مشتركة وأظرف مفاجآت. اختارا مدة علاقتكما ليقترح التطبيق بطاقات تناسبكما. كل بطاقة اختيارية، ويمكن اللعب بالعربية والإنجليزية دون اتصال ودون حساب. | Between Us is a romantic card game for adult couples. Move from light questions to candid conversation, shared challenges, and sealed surprises. Choose how long you have been together for a session tailored to you. Play in Arabic or English, offline, with no account. Every card is optional. |
| كلمات البحث | زوجين،رومانسية،بطاقات،أسئلة،تحديات،لعبة | couples,romance,cards,conversation,date night,questions |
| الفئة المقترحة | ألعاب / بطاقات | Games / Card |

ملاحظة المراجعة: التطبيق يعمل دون اتصال ولا يتطلب حساباً. لاختباره اختَر مدة العلاقة وأكّد أن اللاعبين بالغان، ثم ابدأ. الأظرف في الجولات ٤ و٨ و١٢ ويمكن تخطّيها. الشراء من صفحة App Store لتثبيت التطبيق.

## ما يتطلب حساب الناشر

1. تسجيل معرّف الحزمة النهائي وإنشاء سجل التطبيق واختيار فريق التوقيع. التأكد من توفر الاسم في واجهة المتجر المطلوبة.
2. إتمام عقد التطبيقات المدفوعة والبيانات البنكية والضريبية، وتعيين المتجر السعودي والسعر المتاح المطابق لـ 29.99 ريال. السعر يُضبط في App Store Connect.
3. إدخال رابط الخصوصية العام ورابط الدعم بعد اعتماد قناة التواصل، وإكمال استبيان العمر وإفصاحات الخصوصية والتوفر. التصنيف النهائي تحدده Apple.
4. تشغيل جلسة على iPhone حقيقي والتحقق من الصوت، والتعريب، والوضع دون اتصال، وVoiceOver. التقاط صور المتجر من التطبيق وتوقيع الأرشيف ورفعه إلى TestFlight ثم إرساله للمراجعة.

[إرشادات مراجعة Apple](https://developer.apple.com/app-store/review/guidelines/) · [متطلبات SDK](https://developer.apple.com/support/upcoming-requirements/requirement-20260428a) · [تسعير App Store](https://developer.apple.com/help/app-store-connect/manage-app-pricing/set-a-price/) · [الخصوصية في App Store Connect](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy)
