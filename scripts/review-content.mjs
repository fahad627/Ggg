import fs from 'node:fs';
import {edits} from '../content/v3-edits.mjs';
const cards=JSON.parse(fs.readFileSync(new URL('../content/library.json',import.meta.url)));
const revised=new Set(edits.map(c=>c.id));
const stop=new Set('a an the i me my you your our we us it its is are was were be been to of for from on in and or with that this what which when how would could one each other partner then first about something share tell'.split(' '));
const tokens=text=>[...new Set(text.toLowerCase().match(/[a-z]+/g).filter(w=>w.length>2&&!stop.has(w)).map(w=>w.replace(/(ing|ed|s)$/,'')))];
const sets=cards.map(c=>tokens(c.text.en)),frequency=new Map();
for(const words of sets)for(const word of words)frequency.set(word,(frequency.get(word)??0)+1);
const vectors=sets.map(words=>new Map(words.map(w=>[w,Math.log((cards.length+1)/(frequency.get(w)+1))+1])));
const norms=vectors.map(v=>Math.sqrt([...v.values()].reduce((s,x)=>s+x*x,0)));
const candidates=[];
for(let a=0;a<cards.length;a++)for(let b=a+1;b<cards.length;b++){
 let dot=0;for(const [word,value] of vectors[a])dot+=value*(vectors[b].get(word)??0);
 const score=dot/(norms[a]*norms[b]);if(score>=.55)candidates.push({first:cards[a].id,second:cards[b].id,similarity:Number(score.toFixed(3)),firstText:cards[a].text.en,secondText:cards[b].text.en});
}
candidates.sort((a,b)=>b.similarity-a.similarity);
const category=c=>c.tags.some(t=>['romance','closeness'].includes(t))?'romance':c.kind==='choice'?'discovery':c.tags.includes('play')?'play':c.kind==='action'?'interaction':'emotional';
const mix={};for(const c of cards)mix[category(c)]=(mix[category(c)]??0)+1;
const csv=[['id','game','stage','relationship_age','role','kind','category_proxy','arabic_words','english_words','bilingual_structure','editorial_status','fun_culture_semantics'],...cards.map(c=>[c.id,c.game,c.stage,c.age,c.role,c.kind,category(c),c.text.ar.split(/\s+/).length,c.text.en.split(/\s+/).length,'pass',revised.has(c.id)?'V3 individually authored':'existing content; specialist review pending','requires couple beta and bilingual editorial judgment'])].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n');
fs.mkdirSync(new URL('../docs/v3/evidence/',import.meta.url),{recursive:true});
fs.writeFileSync(new URL('../docs/v3/evidence/content-inventory.csv',import.meta.url),csv+'\n');
const report={total:cards.length,individuallyRevised:revised.size,primaryCategoryProxy:mix,roles:cards.reduce((a,c)=>(a[c.role]=(a[c.role]??0)+1,a),{}),method:'English TF-IDF bag-of-stemmed-words cosine >= 0.55. Candidate discovery only; does not certify semantic originality.',candidates};
fs.writeFileSync(new URL('../docs/v3/evidence/content-review.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
