// Exercises the actual presented web engine with the app's untimed launch settings.
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import { localLibrary } from '../web/local-library.mjs';
import { createSession, transition, publicView, serializeSession, restoreSession } from '../core/game-engine.mjs';
const [catalogPath, output] = process.argv.slice(2);
if (!catalogPath || !output) throw Error('Usage: node scripts/final-excellence-matrix.mjs <catalog.json> <output.json>');
const library = localLibrary(JSON.parse(readFileSync(catalogPath, 'utf8')));
const seeded = seed => () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0) / 4294967296);
const rows=[];
const counts=xs=>Object.fromEntries([...new Set(xs)].sort().map(x=>[x,xs.filter(y=>y===x).length]));
function run(game, level, age, paid, seed, history=[], skip=false) {
  const maxStage=!paid&&game==='story'?1:level;
  const allowed=library.filter(c=>paid||!c.premium);
  const settings={untimed:true,durationMinutes:0,rounds:60,journeyEnabled:true,level,maxStage,relationshipAge:age};
  let s=createSession(game,settings,allowed,history,seeded(seed));
  const eligible=s.pool.length, planned=s.deck.length, ids=[], cards=[], stages=[], mechanics=[];
  let steps=0, guesses=0, consents=0, skips=0,resumes=0;
  const event=(type,extra={})=>transition(s,{type,role:s.activeRole,...extra});
  while(s.status==='active') {
    assert.ok(steps++<2000,'session must terminate');
    if(s.phase==='path-choice') { s=event('choose-path',{path:'heart'});continue; }
    const card=s.current; assert.ok(card&&card.stage<=Math.min(level,maxStage)&&[0,age].includes(card.age));
    assert.ok(paid||!card.premium,'paid prompt exposed to free player');
    assert.ok(['either','together',s.role].includes(card.role),'wrong role');
    if(s.phase==='hidden') {
      assert.equal(publicView(s,s.activeRole).current,null);
      if(!ids.includes(card.id)) { ids.push(card.id);cards.push(card);stages.push(card.stage);mechanics.push(card.kind); }
      if(skip&&ids.length%7===0&&!s.handoffPhase) { s=event('skip');skips++;continue; }
      s=event('reveal');
    } else if(s.phase==='consent') { consents++;s=event('consent'); }
    else if(s.phase==='answer'&&card.kind==='choice') {
      guesses++;s=event('answer',{value:card.options[0].id});
      s=restoreSession(serializeSession(s));resumes++;
      assert.deepEqual(publicView(s,s.activeRole).answers,{});assert.equal(publicView(s,s.activeRole).current,null);
    } else if(s.phase==='guess') { assert.deepEqual(publicView(s,s.activeRole).answers,{});s=event('guess',{value:card.options[0].id}); }
    else if(s.phase==='result') { s=transition(s,{type:'next',role:s.role}); }
    else if(s.phase==='answer') { s=transition(s,{type:'done',role:s.role}); }
    else throw Error('Unexpected '+s.phase);
    if(steps===5) {s=restoreSession(serializeSession(s));resumes++;}
  }
  assert.equal(s.status,'complete');assert.equal(new Set(ids).size,planned);assert.deepEqual(stages,[...stages].sort((a,b)=>a-b));
  assert.equal(s.score.completed+skips,planned);assert.equal(s.current,null);
  return {eligible,planned,stages:counts(stages),mechanics:counts(mechanics),guesses,consents,skips,resumes,ids,opener:ids[0],roleCounts:counts(cards.map(c=>c.role)),repeated:ids.filter(id=>history.includes(id)).length};
}
for(const game of ['story','afterhours'])for(let level=1;level<=5;level++)for(let age=1;age<=5;age++)for(const paid of [false,true])for(const seed of [11,29,73]) {
  const row={game,level,age,paid,seed};
  try {const first=run(game,level,age,paid,seed);const second=run(game,level,age,paid,seed+1,first.ids,true);Object.assign(row,{first,second,status:'PASS'});}
  catch(error){Object.assign(row,{status:'FAIL',error:String(error.stack??error)});}
  rows.push(row);
}
for (const row of rows) for (const key of ['first','second']) if (row[key]) {
  const {ids,...stats}=row[key];
  row[key]={...stats,orderedIDsSHA256:createHash('sha256').update(JSON.stringify(ids)).digest('hex')};
}
writeFileSync(output,JSON.stringify(rows)+'\n');
console.log(JSON.stringify({scenarios:rows.length,passed:rows.filter(r=>r.status==='PASS').length,failed:rows.filter(r=>r.status==='FAIL').length,sessionRuns:rows.filter(r=>r.status==='PASS').length*2,errors:[...new Set(rows.filter(r=>r.error).map(r=>r.error.split('\n')[0]))]},null,2));
if(rows.some(r=>r.status==='FAIL')) process.exitCode=1;
