# WIFEE — current release decision

16 December 2026: the iPhone commercial model is **Paid App, one-time upfront App Store purchase**. All 198 cards are included in Together, including the former After Hours cards. No IAP, subscription, paywall, internal restore or entitlement lookup. The existing web commercial model is unchanged. Price, signing, App Store Connect settings, and launch require owner approval. See [paid-app implementation](docs/paid-app/Implementation.md).

---

Historical release notes below describe the earlier version, not current iOS requirements.

# جاهزية بيننا — الإصدار الثاني

الإصدار الجديد على فرع `develop/world-for-two`، ويُراجع عبر Pull Request قبل اعتماده للمستخدمين. نقطة الرجوع للإصدار السابق `b7035e1`.

## ما نُفّذ

- هوية مستقلة بالأزرق الليلي والسماوي والغروب والنعناعي والكريمي، وشعار هندسي وأيقونات جديدة.
- عشرة مشاهد ثلاثية الأبعاد أصلية في Three.js، ومشاهد SceneKit أصلية لتطبيق iPhone.
- محركات مستقلة للألعاب العشرة، وخمس جزر متدرجة في حكايتنا.
- مكتبة ١٠٠٨ تفاعلات أصلية ثنائية اللغة، وأداة مراجعة آلية موثّقة الحدود.
- إخفاء المحتوى وتسليم الدور وإجابات سرية ومقارنة ونقاط وتحديات ومؤقتات.
- تخصيص الأسماء والمدة والجولات والمواضيع، وحفظ واستكمال محلي، وبطاقات خاصة وإنجازات.
- خادم غرف اختياري مع أمان الأدوار والإصدارات والرموز والانتهاء والتخزين المشفر.
- StoreKit 2 حقيقي في iPhone، وقفل مصادقة الجهاز وتغطية الشاشة عند الخروج وحماية الملفات.
- صفحة هبوط ودعم وخصوصية وشروط وأسئلة شائعة، ومواد تسويق ودراسة منافسين وخطة إطلاق.

## حدود الاعتماد التجاري

1. يُحتاج تشغيل اختبارات المتصفح وXcode على GitHub Actions واعتماد النتائج الفعلية والمرفقات. محركات Node والمحتوى والغرف اجتازت فحوصها المحلية، أما المشاهد المرئية وStoreKit فتُعتمد من اختبارات المنصة.
2. يحتاج اللعب من جوالين إلى مضيف HTTPS عام وسر تخزين وخيارات اتصال وسياسة احتفاظ يملكها الناشر. غرف الألعاب المدفوعة تحتاج إضافة تحقق استحقاقات Apple من جهة الخادم.
3. يلزم حساب Apple Developer وسجل التطبيق ومنتج الشراء والاتفاقيات والضرائب والبنك. اختبارات Sandbox الفعلية والتوقيع وTestFlight والمراجعة الخارجية متبقية.
4. يلزم فحص على iPhone فعلي للصوت وFace ID والأداء واستهلاك البطارية وVoiceOver وDynamic Type، واختيار صور المتجر من نتائج التطبيق الفعلية.
5. السعر 19.99 ريال مقترح يحتاج اعتماد الجدوى ونقطة المتجر. لا توجد عروض خصم أو أرقام إيرادات مفترضة.

للتفاصيل، [متطلبات النشر](docs/release-readiness.md) و[تشغيل الغرف](server/README.md) و[تهيئة iPhone](ios/README.md). تُحدّث نتائج الاختبارات هنا عند وصول السجل الآلي.
