// Lexical retrieval assists editorial review; it is not a semantic-equivalence classifier.
import fs from 'node:fs';
const root=new URL('../',import.meta.url);
const read=p=>JSON.parse(fs.readFileSync(new URL(p,root),'utf8'));
const stop=new Set('وش كل واحد الثاني الطرف بعض لو إذا اذا ان في من على اللي الي شي يكون هذا عن له لها لكم لي الحين سوا قولوا كيف هو هي انت وأنتم إحنا the a an to of if you your each one and or it is i me my we our for would what how could do that this in on with when then just like partner together both let take say tell'.split(' '));
const tokenize=t=>new Set((t.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').match(/[\p{L}\p{N}]+/gu)??[]).filter(x=>!stop.has(x)));
const cosine=(a,b)=>{const n=[...a].filter(x=>b.has(x)).length;return n<2?0:n/Math.sqrt(a.size*b.size);};
const catalog=read(process.argv[2]??'content/presentation-library.json');const decisions=new Map(read('docs/final-excellence/card-decisions.json').map(d=>[d.id,d]));
const signals=catalog.map(c=>['ar','en'].map(l=>tokenize(c.text[l])));const candidates=[];let comparisons=0;for(let i=0;i<catalog.length;i++)for(let j=i+1;j<catalog.length;j++){
 comparisons++;const [a,b]=[catalog[i],catalog[j]];const score=Math.max(cosine(signals[i][0],signals[j][0]),cosine(signals[i][1],signals[j][1]));const group=decisions.get(a.id).group===decisions.get(b.id).group;
 if(score>=.48||group)candidates.push({first:a.id,second:b.id,score:Number(score.toFixed(3)),sameEditorialGroup:group,a:a.text.ar,b:b.text.ar});
}
candidates.sort((a,b)=>b.score-a.score);console.log(JSON.stringify({comparisons,candidates},null,2));
