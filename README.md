# WIFEE – وايفي

لعبتان للزوجين: **سوا** تجمع السوالف والذكريات والتخمين والتحديات في جلسة متدرجة، و**آخر السهرة** للغزل واللحظات الرومانسية الاختيارية. محتوى مجاني للتجربة، وشراء واحد عبر Apple يفتح محتوى اللعبتين. لا اشتراك إجباري ولا إعلانات.

الاسم الظاهر بالعربية وايفي وبالإنجليزية WIFEE. تبقى «بيننا» كلمة طبيعية داخل الأسئلة. معرّفات التطبيق والمشتريات ومفاتيح البيانات القديمة محفوظة للتوافق مع الجلسات والمشتريات السابقة.

## التشغيل والتحقق

المتطلبات: Node.js 24 وnpm. بناء iPhone واختبارات المحاكي تحتاج macOS وXcode 26.2.

```sh
npm ci --ignore-scripts --no-audit --no-fund
node content/build-library.mjs --check
node scripts/build-presentation-review.mjs --check
npm run audit:content
npm test
npm run build
npm start
```

للتحقق المرئي من كامل المحتوى داخليًا:

```sh
npm run build:review
npx playwright install chromium webkit
npx playwright test
npm run build
BETWEEN_UI_MODE=production npx playwright test
```

النسخة الإنتاجية تقتصر على المحتوى المجاني ما لم يوجد استحقاق Apple داخل تطبيق iPhone. نسخة المراجعة تفتح المحتوى للاختبار وتعرض علامة واضحة. الشراء والاستعادة في تطبيق iPhone يستخدمان منتج StoreKit غير استهلاكي واحد: `com.fahad627.betweenus.fullunlock`. السعر الفعلي يعرض من المتجر.

## المحتوى

المكتبة المعروضة تحتوي 198 بطاقة بالعربية والإنجليزية، منها 70 بطاقة مجانية. جرى استبعاد 349 بطاقة إضافية من مكتبة الـ547 في جولة التنقية، مع حفظ جميع الأرشيفات، وإعادة صياغة البطاقات المفتوحة؛ خيارات الإجابة الجاهزة محصورة في التخمين. الأدوار والتخطي وحدود الطرفين والتدرج العاطفي محفوظة.

- `content/library.json`: مصدر المكتبة القديمة، محفوظ لتوافق المحركات والجلسات السابقة.
- `ios/BetweenUs/Game.swift`: تطبيق التحرير واختيار البطاقات داخل iPhone.
- `content/presentation-review.json`: قرارات جولة التحرير السابقة محفوظة.
- `content/premium-refinement.json` و`content/premium-edits.json`: قرارات مراجعة جميع البطاقات الـ547 والتعديلات الفعلية.
- [التقرير التفصيلي والسجل الكامل](docs/premium-review/index.md): المحاسبة والتوزيع والدرجات الذاتية والمقارنات والمراجع والقيود.
- `content/presentation-library.json`: النص النهائي المعروض، متطابق مع إسقاط iPhone؛ تستخدمه نسخة الويب أيضًا.
- [سجل المراجعة](docs/wifee-final-review.md): النطاق والقرارات وطريقة التحقق.

بعد تعديل قرارات التحرير، شغّل `node scripts/build-presentation-review.mjs`. على macOS، شغّل التدقيق الذي يقيّم مصدر Swift نفسه:

```sh
swiftc -O ios/BetweenUs/Game.swift scripts/native-content-audit/main.swift -o /tmp/wifee-audit
/tmp/wifee-audit content/library.json /tmp/wifee-review
```

يصدر التدقيق `native-presentation-library.json` ويرفض اختلافه عن النسخة المعتمدة. بعد مراجعة التغييرات، حدّث `content/presentation-library.json` من المخرج ثم أعد التدقيق. لا يُعتمد فحص التشابه النصي وحده لإثبات اختلاف المعنى.

## البنية والخصوصية

`ios/` يحتوي تطبيق SwiftUI وStoreKit والتخزين المشفر، و`web/` واجهة الويب، و`core/` المحركات المتوافقة مع البيانات القديمة. المحركات القديمة تبقى تفاصيل تنفيذ، والكتالوج الظاهر لعبتان فقط. `server/` يحتفظ بخدمة الغرف القديمة للاختبار؛ وصف الإطلاق الحالي يركز على اللعب من جهاز واحد.

اللعب المحلي بدون حساب. يمكن حفظ الجلسة واستكمالها وحذف بيانات اللعب. الإجابات السرية لا تظهر قبل الكشف، ويحتفظ التطبيق بالموافقة قبل الأنشطة التي تحتاجها. راجع [الخصوصية](docs/privacy.md) و[الشروط](docs/terms.md)، و[تعليمات iPhone](ios/README.md).

تنفّذ GitHub Actions اختبارات المحركات والمحتوى والمتصفحات، وتدقيق Swift وبناء iPhone واختبارات XCTest وUI والأرشفة. يُعتمد سجل التشغيل الفعلي لكل commit، ولا تعني الاختبارات الآلية اكتمال اختبار جهاز iPhone فعلي أو النشر في App Store.
