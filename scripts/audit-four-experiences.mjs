// Validates reviewed content before it can enter the four-experience library.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
export const targets = Object.freeze({story:350,mind:250,timed:200,afterhours:200});
export const freeTargets = Object.freeze({story:70,mind:50,timed:40,afterhours:40});
const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[\\u064b-\\u065f\\u0640]/g,'').replace(/[^\\p{L}\\p{N}]+/gu,' ').trim();
const bilingual = x => typeof x?.ar === 'string' && !!x.ar.trim() && typeof x?.en === 'string' && !!x.en.trim() && /\\p{Script=Arabic}/u.test(x.ar) && /[a-z]/i.test(x.en);
export function audit(cards,{final=false}={}) {
  const errors=[], warnings=[], ids=new Set(), seen={ar:new Set(),en:new Set()}, counts={}, free={};
  for(const c of cards){
    const id=c.id;
    if(!id || ids.has(id)) errors.push('Duplicate or missing ID: '+id);
    ids.add(id);
    if(!Object.hasOwn(targets,c.game)) errors.push(id+': unsupported game');
    counts[c.game]=(counts[c.game]??0)+1;
    if(c.premium===false) free[c.game]=(free[c.game]??0)+1;
    if(!Number.isInteger(c.stage)||c.stage<1||c.stage>5) errors.push(id+': invalid stage');
    if(c.duration!=null) errors.push(id+': timer duration not allowed');
    for(const field of ['title','text']) if(!bilingual(c[field])) errors.push(id+': invalid bilingual '+field);
    if(c.kind==='choice' && (!Array.isArray(c.options)||c.options.length<2)) errors.push(id+': missing options');
    if(c.game==='mind' && c.kind!=='choice') errors.push(id+': guessing requires choices');
    for(const o of c.options??[]) if(!bilingual(o.label)) errors.push(id+': invalid option translation');
    if(new Set((c.options??[]).map(o=>o.id)).size!==(c.options??[]).length) errors.push(id+': duplicate option IDs');
    for(const lang of ['ar','en']){
      const s=c.text?.[lang]; if(typeof s!=='string') continue;
      const n=normalize(s); if(seen[lang].has(n)) errors.push(id+': duplicate '+lang+' prompt'); seen[lang].add(n);
    }
    const copy=JSON.stringify([c.title,c.text,c.options]);
    if(/مؤقت|ثوان|دقيقة|دقايق|دقائق|timer|countdown|seconds?|minutes?/i.test(copy)) warnings.push(id+': inspect temporal wording; not every mention is a timer');
    if(final && (c.review?.status!=='approved'||!c.review?.source||!c.review?.referenceTheme)) errors.push(id+': editorial approval or reference missing');
  }
  if(final) for(const [g,n] of Object.entries(targets)){
    if(counts[g]!==n) errors.push(g+': expected '+n+' cards');
    if(free[g]!==freeTargets[g]) errors.push(g+': incorrect free allocation');
  }
  return {count:cards.length,counts,free,errors,warnings,limitations:'Structural checks only; semantic similarity, translation quality, and source attribution require editorial judgment.'};
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const args=process.argv.slice(2);const path=args.find(x=>!x.startsWith('--'));
  if(!path) throw new Error('Provide a JSON library path');
  const report=audit(JSON.parse(readFileSync(path,'utf8')),{final:args.includes('--final')});
  console.log(JSON.stringify(report,null,2));if(report.errors.length)process.exitCode=1;
}
