# بيننا | Between Us

لعبة رومانسية للزوجين البالغين على جهاز واحد. تتدرج ١٢ جولة من المرح إلى حوار أكثر صراحةً، مع تحديات مشتركة وأظرف للمفاجآت. يمكن تخطّي أي بطاقة.

[العبا على الويب](https://fahad627.github.io/Ggg/) · [الخصوصية](https://fahad627.github.io/Ggg/privacy.html) · [تقرير الإصدار](RELEASE.md)

## التشغيل والتحقق

شغّل خادم ملفات ثابت في جذر المستودع، مثل `python3 -m http.server 8000`، ثم افتح `http://localhost:8000`. يحتاج الويب تحميلًا أوليًا عبر HTTPS أو localhost لتفعيل العمل دون اتصال. تطبيق iOS يضم كل المحتوى في حزمته.

```sh
node scripts/build-cards.mjs --check
node --test tests/game.test.mjs
npm install --no-save --no-package-lock playwright@1.57.0
npx playwright install chromium webkit
node --test tests/browser.test.mjs
PLAYWRIGHT_ENGINE=webkit node --test tests/browser.test.mjs
```

يقرأ مولّد البطاقات `cards.txt` ويكتب `cards.json` المشترك بين الويب وiOS. لكل جولة ١٤ موضوعًا، ولكل موضوع ثلاثة نصوص مستقلة بالعربية والإنجليزية، أي ٤٢ بطاقة مختلفة. يحتوي كل سطر محتوى على تسعة حقول مفصولة بعلامة |، تشمل فئة العلاقة والعنوانين وثلاثة أزواج من النصوص. تُحفظ معرّفات البطاقات ثابتة عند إعادة تحرير النصوص. إن تغيّرت الأصول المضمّنة في الويب، عدّل رقم ذاكرة التخزين في `sw.js` ضمن الإصدار نفسه.

على macOS افتح `ios/BetweenUs.xcodeproj` في Xcode 26 أو أحدث. يستهدف المشروع iPhone بنظام iOS 17 فما بعد. للتحقق من حزمة المحاكي دون توقيع:

```sh
xcodebuild -project ios/BetweenUs.xcodeproj -scheme BetweenUs \
  -configuration Release -destination 'generic/platform=iOS Simulator' \
  CODE_SIGNING_ALLOWED=NO build
```
