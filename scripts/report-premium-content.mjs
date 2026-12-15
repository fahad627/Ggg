import {readFile,writeFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const read=async p=>JSON.parse(await readFile(new URL(p,root),'utf8'));
const before=await read('content/archive/wifee-547-before-premium.json');
// Historical report must always regenerate from the immutable end of that review.
const after=await read('docs/final-excellence/baseline-catalog.json');
const {decisions,baseline,method}=await read('content/premium-refinement.json');
const rubric=await read('content/premium-rubric.json');
const proposals=(await read('content/archive/quality-pass-proposals.json')).decisions;
const old=new Map(before.map(c=>[c.id,c])),live=new Map(after.map(c=>[c.id,c]));
const tally=(xs,key)=>Object.fromEntries([...new Set(xs.map(key))].sort().map(k=>[k,xs.filter(x=>key(x)===k).length]));
const score=p=>Object.entries(rubric.weights).reduce((s,[k,w])=>s+rubric.profiles[p][k]*w/100,0);
const mean=(xs,fn)=>xs.reduce((s,x)=>s+fn(x),0)/xs.length;
const kept=decisions.filter(d=>d.action!=='retire');
const counts=tally(decisions,d=>d.action);
const proposalCounts=tally(proposals,p=>decisions.find(d=>d.id===p.id).action);
if(decisions.length!==547||after.length!==198||counts.keep!==112||counts.rewrite!==86||counts.retire!==349)throw Error('Review accounting changed; independently review report assumptions');
if(decisions.some(d=>!old.has(d.id)||!d.reason))throw Error('Incomplete individual review');
for(const d of kept)if(score(d.afterProfile)<9.5||rubric.criticalGates[d.afterProfile])throw Error(`Unresolved editorial gate ${d.id}`);
const headers=['id','action','concept','principle','reason','retainedID','comparisonChain','before_ar','after_ar','before_en','after_en','score_before','score_after',...Object.keys(rubric.weights).flatMap(k=>[k+'_before',k+'_after'])];
const quote=s=>'"'+String(s??'').replaceAll('"','""')+'"';
const rows=decisions.map(d=>[d.id,d.action,d.concept,d.principle,d.reason,d.retainedID??d.counterpartOutcome,(d.comparisonChain??[]).join(' → '),old.get(d.id).text.ar,live.get(d.id)?.text.ar,old.get(d.id).text.en,live.get(d.id)?.text.en,score(d.beforeProfile).toFixed(2),d.afterProfile?score(d.afterProfile).toFixed(2):'',...Object.keys(rubric.weights).flatMap(k=>[rubric.profiles[d.beforeProfile][k],d.afterProfile?rubric.profiles[d.afterProfile][k]:''])]);
const csv='\uFEFF'+[headers,...rows].map(row=>row.map(quote).join(',')).join('\n')+'\n';
const esc=x=>String(x??'—').replaceAll('|','\\|').replaceAll('\n',' ');
const changes=['# المقارنة الكاملة للتعديلات الـ86','', 'النصان قبل وبعد لكل تعديل، بما في ذلك العناوين والخيارات والعمر والمرحلة والوسوم. البطاقات المستبعدة وسائر الدرجات في [السجل الكامل](cards.csv).'];
for(const d of decisions.filter(d=>d.action==='rewrite')){
 const a=old.get(d.id),b=live.get(d.id);changes.push('',`## ${d.id}`,'',d.reason,'','| الحقل | قبل | بعد |','| --- | --- | --- |');
 for(const key of new Set([...Object.keys(a),...Object.keys(b)]))if(JSON.stringify(a[key])!==JSON.stringify(b[key])){
  if(['title','text'].includes(key))for(const lang of ['ar','en'])changes.push(`| ${key}.${lang} | ${esc(a[key][lang])} | ${esc(b[key][lang])} |`);
  else changes.push(`| ${key} | ${esc(JSON.stringify(a[key]))} | ${esc(JSON.stringify(b[key]))} |`);
 }
}
const type=x=>x.game==='afterhours'?'رومانسية':x.game==='mind'?'تخمين':x.game==='timed'?'تحديات':'سوالف وحكايات';
const sections=['# WIFEE — تقرير التنقية التحريرية النهائية','',`تاريخ المراجعة: 12 ديسمبر 2026. البداية: main عند \`${baseline}\`. فرع التنفيذ: [review/wifee-premium-refinement](https://github.com/fahad627/Ggg/tree/review/wifee-premium-refinement). اقتراحات الجودة مأخوذة من الفرع المنفصل ومحفوظة في الأرشيف، دون استبدال تطويرات main.`, '',
'هذه مراجعة محتوى وتوافق جلسات محفوظة؛ لا إضافة مزايا، ولا تغيير للاسم أو التصميم أو الهوية أو الوضع الليلي أو قواعد الشراء أو معرفاته أو الخصوصية. صفحة Pull Request لهذا الفرع هي سجل نتائج CI الفعلية وآخر commit وحالة الدمج؛ لا تعد هذه الصفحة نجاحا للاختبارات قبل انتهاء التشغيل.', '',
'## النتيجة والمحاسبة','', '| القرار | العدد |','| --- | ---: |',`| قبل | ${before.length} |`,`| اعتماد دون تغيير | ${counts.keep} |`,`| صقل أو إعادة صياغة أو تصحيح بيانات | ${counts.rewrite} |`,`| استبعاد من المكتبة الفعالة | ${counts.retire} |`,'| معرفات بطاقات جديدة | 0 |',`| بعد | ${after.length} |`,'',
'الجودة مقدمة على العدد. بعض إعادة الصياغة جوهرية وتغير التفاعل تحت المعرف نفسه، خاصة afterhours-006 و035 و048؛ ليست إضافات عددية مخفية. فُصلت بيانات التعديل عن الأرشيف الأصلي، وتفاصيل كل حقل محفوظة.', '',
`المجاني: ${before.filter(c=>!c.premium).length} ← ${after.filter(c=>!c.premium).length}. المدفوع: ${before.filter(c=>c.premium).length} ← ${after.filter(c=>c.premium).length}. لم تتغير أهلية شراء أي بطاقة باقية، ولم تنقل بطاقة مجانية إلى الدفع. ارتفعت حصة المجاني نسبيا لأن التنقية استبعدت حشوا مدفوعا كثيرا.`, '',
'## توزيع المحتوى','', '| النوع | قبل | بعد | مجاني بعد |','| --- | ---: | ---: | ---: |'];
for(const k of ['سوالف وحكايات','تخمين','تحديات','رومانسية'])sections.push(`| ${k} | ${before.filter(c=>type(c)===k).length} | ${after.filter(c=>type(c)===k).length} | ${after.filter(c=>type(c)===k&&!c.premium).length} |`);
sections.push('', '| التجربة / المرحلة | 1 | 2 | 3 | 4 | 5 |','| --- | ---: | ---: | ---: | ---: | ---: |');
for(const game of ['story','afterhours'])sections.push(`| ${game==='story'?'سوا (التخمين والتحدي مدمجان)':'آخر السهرة'} | ${[1,2,3,4,5].map(s=>after.filter(c=>(game==='story'?c.game!=='afterhours':c.game==='afterhours')&&c.stage===s).length).join(' | ')} |`);
sections.push('', '| الدور | قبل | بعد |','| --- | ---: | ---: |');
for(const role of ['together','either','husband','wife'])sections.push(`| ${role} | ${before.filter(c=>c.role===role).length} | ${after.filter(c=>c.role===role).length} |`);
sections.push('', 'لكل فئة مدة زواج من الخمس محتوى صالح في المراحل الخمس للتجربتين، بما لا يقل عن بطاقتين في كل مرحلة. هذا حد لتنوع الاختيار وليس ادعاء بكفاية إعادة اللعب بلا نهاية. تقتصر اختيارات الإجابة على التخمين؛ التمثيل والتخمين الشفهي لا يضيفان أزرار إجابات.', '',
'## مراجعة المقترحات الـ44','',`النتيجة المستقلة: ${proposalCounts.retire??0} استبعاد، ${proposalCounts.rewrite??0} إنقاذ بإعادة صياغة، ${proposalCounts.keep??0} إبقاء دون تغيير. مثال: mind-054 احتفظت به لاختلاف الطرق الحقيقي؛ afterhours-006 و035 وtimed-023 و025 أُنقذت بتحويلها إلى تفاعل محدد. تمت مراجعة بقية المكتبة كذلك.`, '',
'## أسباب الاستبعاد','', '| السبب الغالب / رمز المعايرة | العدد |','| --- | ---: |');
const reasons={D:'تكرار الفكرة أو الجواب أو الآلية',L:'تعليمات أو إرشاد عام وقيمة لعب ضعيفة',G:'خيال متكلف أو سيناريو عام',S:'تمرين مدرسي أو طفولي',V:'غموض',A:'خلل وضوح أو أدوار',P:'الفكرة أقل تميزا رغم قابلية الصقل',W:'كلفة إنقاذ لا تبرر البقاء'};
for(const [key,n]of Object.entries(tally(decisions.filter(d=>d.action==='retire'),d=>d.beforeProfile)))sections.push(`| ${reasons[key]??key} (${key}) | ${n} |`);
sections.push('', 'تفصيل الاستبعاد لكل بطاقة وبديلها الفعال عند وجوده في CSV، وسلسلة المقارنة في JSON. استبعدت بعض العائلات كاملة دون اختراع بديل عددي. لم يحذف الأرشيف أو التقرير السابق.', '',
'## المعايير والدرجات وحدودها','',
'الأوزان هي أوزان الطلب نفسها. الدرجات حكم تحريري ذاتي بمعايرات معلنة ذات تسعة أبعاد، وليست قياسات مستقلة لكل بعد أو نتائج تجربة مع زوجين. رُبطت كل بطاقة بمعايرة وسبب فردي بعد قراءتها؛ استخدام معايرات مشتركة يجعل الأرقام قابلة لإعادة الحساب ولا يخلق أدلة تجريبية. بوابات الوضوح والملاءمة والتكرار أقوى من المتوسط. المستبعد لا يحصل على صفر بعد الحذف؛ يخرج من متوسط المكتبة.', '',
'| المعيار | الوزن | قبل: جميع 547 | قبل: الباقية نفسها | بعد: الباقية |','| --- | ---: | ---: | ---: | ---: |');
for(const [key,w]of Object.entries(rubric.weights))sections.push(`| ${key} | ${w}% | ${mean(decisions,d=>rubric.profiles[d.beforeProfile][key]).toFixed(2)} | ${mean(kept,d=>rubric.profiles[d.beforeProfile][key]).toFixed(2)} | ${mean(kept,d=>rubric.profiles[d.afterProfile][key]).toFixed(2)} |`);
sections.push(`| المتوسط الموزون | 100% | ${mean(decisions,d=>score(d.beforeProfile)).toFixed(2)} | ${mean(kept,d=>score(d.beforeProfile)).toFixed(2)} | ${mean(kept,d=>score(d.afterProfile)).toFixed(2)} |`, '',
'الجدول يفصل تحسن الاختيار بالحذف عن تحسين البطاقات الباقية. اجتياز 9.5 في هذا التقدير الداخلي لا يثبت أن المنتج حقق 9.5 لدى العملاء. لا يوجد اختبار لعب ميداني أو مراجع سعودي مستقل ثانٍ في هذه الجولة، ولا ندعي الوصول المثبت إلى 9.5/10. التقييم النهائي للمتعة يحتاج هذه الأدلة. ملف CSV يعرض الدرجات التسع قبل وبعد لكل بطاقة، ويترك ما بعد الاستبعاد فارغا.', '',
'## ما عولج فعليا','',
'- إعطاء آخر السهرة تفاعلات رومانسية خاصة: صوت الدلع، إعادة أول غزل، كلمة على الكف، ورقة حب للغد، ومسك الختام بكلمة مرتبطة بتفصيل فعلي. خفضت من 42 إلى 18 دون نقل حشو سوا إليها.',
'- حذف الحشو والتمارين العامة والتكرار عبر التجربتين، مع الحفاظ على البطاقات الخمس التي حددها المستخدم حرفيا.',
'- تصحيح غموض الضمائر، وتبسيط السعودية، وإعادة كتابة الإنجليزية بعد كل تعديل نصي. تمت مراجعة خيارات التخمين أيضا؛ صححت خيارات mind-026 لتطابق السؤال الجديد مع ثبات معرفات الاختيارات.',
'- نقل فطور وتخمين طبخة وإعلان مكان إلى مراحل خفيفة، ونقل التمشية الرومانسية والانجذاب إلى الرابعة. توسيع أهلية العمر لبعض الأسئلة العامة فقط، دون تغيير شراء البطاقة.',
'- مولد واحد يجمع القرارات القديمة والجديدة ويكتب إسقاط Swift وكتالوج الويب وقائمة الاستبعاد؛ تدقيق Swift يشغل المصدر الفعلي ويقارن كل حقل بالمكتبة المعتمدة.',
'- ترقية الجلسات المحفوظة في iOS والويب: منع عودة المستبعد في القادم أو الاحتياطي، تحديث الصياغات، مسح الإجابات السرية والموافقة عند تغير البطاقة الحالية، احترام المرحلة والعمر والأدوار، وحفظ السابق المكتمل والبطاقات الخاصة. الجلسة التي لا يبقى فيها محتوى تنتهي، ولا تعاد بطاقة محذوفة.',
'- كشف تشغيل XCTest أن اختبار تحديث النص القديم كان يختار بطاقة عشوائية من الكتالوج التاريخي، وقد تكون مستبعدة، ثم يتوقع بقاءها. صُححت بياناته لبطاقة فعالة ثابتة، مع التحقق من مسح جواب النص والاختيارات القديمة، وبقاء الجواب إن لم تتغير البطاقة. لم يُضعف منع عودة المستبعد.',
'- بقيت خيارات الموافقة والتخطي كما هي. حذفت وسم spoken عن تفاعلي الكف وبوسة الجبين لتمر الحركتان الاختياريتان من مسار الموافقة القائم.', '',
'## التحقق والتنفيذ','',
'الأوامر القابلة للإعادة: `node content/build-library.mjs --check`، `node scripts/build-presentation-review.mjs --check`، `node scripts/report-premium-content.mjs --check`، `npm run audit:content`، `npm test`، `npm run build` و`npm run build:review`.', '',
'تغطي اختبارات المحتوى محاسبة البطاقات والمقترحات، اكتمال العربية والإنجليزية، انفراد النصوص والمعرفات، منع الخيارات خارج التخمين، بوابات التحرير، ثبات مجانية كل بطاقة باقية، و100 حالة إعداد للعب التجربتين عبر خمسة أعمار وخمسة مستويات والمجاني والمدفوع. تشمل اختبارات الاستئناف الإجابات القديمة والخيارات المعدلة وبقاء الإجابة غير المتغيرة والمحذوف التاريخي والحديث والأدوار والتكرار والبطاقات الخاصة والنفاد.', '',
'CI يحتفظ بتدقيق كتالوج Swift الفعلي، اختبارات iOS الوحدوية وUI وStoreKit والشراء والاستعادة، بناء المحاكي وأرشيف Release غير الموقع، وChromium/WebKit للمراجعة والإنتاج. نتائجها الفعلية وروابط التشغيل وعدد الاختبارات تسجل في وصف Pull Request بعد اكتمالها. لا ينفذ Xcode على مضيف Linux المحلي؛ نجاح CI على macOS هو الدليل المطلوب.', '',
'## نقاط الضعف المتبقية والجاهزية','',
'- آخر السهرة أكثر تركيزا، لكنه 18 بطاقة؛ حد المستوى الأول يتيح افتتاحيتين فقط. إعادة جلسة على نفس المستوى ستعيد محتوى أسرع من سوا. لم نخف هذه المقايضة بزيادة الحشو.',
'- الانفراد الدلالي حكم تحريري؛ توجد مجاورة مقصودة بين الذاكرة والتقدير والغزل، موثقة في مراجعة المعنى، ولم يستخدم اختبار دلالي آلي بوصفه شهادة أصالة.',
'- استلهام المبادئ عام وقابل للتفسير، وليس اعتمادا علميا لكل سؤال. لا قياس نفسي أو وعود علاجية.',
'- اختبار iPhone بمحاكاة Apple وStoreKit ونجاح archive لا يساوي اختبارا على جهازك المادي، ولا توزيعا موقعا أو TestFlight. التوقيع وفريق Apple لم يتغيرا.', '',
'## الأدلة التفصيلية','',
'- [السجل الكامل: 547 بطاقة، القرارات، الأسباب، البدائل والدرجات والنصوص قبل وبعد](cards.csv)',
'- [جميع التعديلات الـ86، مقارنة كل حقل](changes.md)',
'- [مراجعة المعنى والأزواج المتقاربة](semantic-review.md)',
'- [المراجع الأصلية وحدود الربط بكل مبدأ](principles.md)',
'- [المعايرات والأوزان](../../content/premium-rubric.json)',
'- [سجل القرارات المصدر](../../content/premium-refinement.json)',
'- [الأرشيف الأصلي: 547 بطاقة](../../content/archive/wifee-547-before-premium.json)',
'- [المقترحات الأصلية الـ44](../../content/archive/quality-pass-proposals.json)',
'- [تقرير المراجعة السابق محفوظ](../wifee-final-review.md)', '',
`منهج السجل: ${method}`,'');
const stats={baseline,before:before.length,after:after.length,decisions:counts,proposals:proposalCounts,free:after.filter(c=>!c.premium).length,types:tally(after,type),principles:tally(kept,d=>d.principle),editorialScore:{beforeAll:mean(decisions,d=>score(d.beforeProfile)),beforeRetained:mean(kept,d=>score(d.beforeProfile)),afterRetained:mean(kept,d=>score(d.afterProfile)),validatedByPlayerTesting:false}};
const files=[['docs/premium-review/cards.csv',csv],['docs/premium-review/changes.md',changes.join('\n')+'\n'],['docs/premium-review/index.md',sections.join('\n')],['docs/premium-review/summary.json',JSON.stringify(stats,null,2)+'\n']];
for(const [path,content]of files){if(process.argv.includes('--check')){if(await readFile(new URL(path,root),'utf8')!==content)throw Error(`Stale ${path}`);}else await writeFile(new URL(path,root),content);}
console.log(JSON.stringify(stats));
