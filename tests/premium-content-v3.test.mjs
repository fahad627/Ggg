import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {localLibrary} from '../web/local-library.mjs';
import {retiredPresentationIDs} from '../web/presentation-retired.mjs';
import {createSession, transition, serializeSession, refreshSessionContent, publicView, restoreSession} from '../core/game-engine.mjs';
const read = path => JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'));
const before=read('../content/archive/wifee-547-before-premium.json');
const cards=read('../content/presentation-library.json');
const premiumSnapshot=read('../docs/final-excellence/baseline-catalog.json');
const {decisions}=read('../content/premium-refinement.json');
const edits=read('../content/premium-edits.json');
const rubric=read('../content/premium-rubric.json');
const proposals=read('../content/archive/quality-pass-proposals.json').decisions;
const deck=localLibrary(cards);
const settings={untimed:true,durationMinutes:0,level:5,maxStage:5,journeyEnabled:true,relationshipAge:1};
const score=profile=>Object.entries(rubric.weights).reduce((n,[key,weight])=>n+profile[key]*weight/100,0);

test('premium ledger accounts individually for all 547 originals and every proposed exclusion',()=>{
  assert.equal(before.length,547); assert.equal(decisions.length,547);
  assert.deepEqual([...new Set(decisions.map(d=>d.id))].sort(),before.map(c=>c.id).sort());
  assert.equal(proposals.length,44);
  for(const p of proposals)assert.ok(decisions.some(d=>d.id===p.id));
  assert.ok(proposals.some(p=>decisions.find(d=>d.id===p.id).action==='keep'));
  assert.ok(proposals.some(p=>decisions.find(d=>d.id===p.id).action==='rewrite'));
  assert.equal(cards.length,198);
  assert.equal(cards.filter(c=>!c.premium).length,70);
  for(const d of decisions){
    const original=before.find(c=>c.id===d.id), active=cards.find(c=>c.id===d.id);
    assert.ok(d.reason.length>=15&&d.concept&&d.principle,d.id);
    assert.ok(rubric.profiles[d.beforeProfile],d.id);
    if(d.action==='retire'){
      assert.ok(!active&&retiredPresentationIDs.has(d.id),d.id);
      if(d.retainedID)assert.ok(cards.some(c=>c.id===d.retainedID),d.id);
      if(d.beforeProfile==='D')assert.ok(d.retainedID||d.counterpartOutcome==='whole-theme-retired',d.id);
    }else{
      assert.ok(active&&!retiredPresentationIDs.has(d.id),d.id);
      assert.equal(active.premium,original.premium,'Entitlement changed: '+d.id);
      assert.ok(score(rubric.profiles[d.afterProfile])>=9.5,d.id);
      assert.ok(!rubric.criticalGates[d.afterProfile],d.id);
      assert.deepEqual(premiumSnapshot.find(c=>c.id===d.id),d.action==='keep'?original:{...original,...edits[d.id]},d.id);
    }
  }
  const concepts=decisions.filter(d=>d.action!=='retire').map(d=>d.concept);
  assert.equal(new Set(concepts).size,concepts.length,'Editorial concept collision requires review');
});

test('every retained stage remains available at every relationship age, with balanced secret choices',()=>{
  for(const age of [1,2,3,4,5])for(const game of ['story','afterhours'])for(const stage of [1,2,3,4,5]){
    const eligible=deck.filter(c=>c.game===game&&c.stage===stage&&(c.age===0||c.age===age));
    assert.ok(eligible.length>=2,`${game} stage ${stage}, age ${age}`);
  }
  for(const card of cards){
    for(const field of ['text','title']){
      assert.match(card[field].ar,/\p{Script=Arabic}/u,card.id);
      assert.match(card[field].en,/[A-Za-z]/,card.id);
      assert.doesNotMatch(card[field].en,/\p{Script=Arabic}/u,card.id);
      assert.equal(card[field].ar.trim(),card[field].ar);assert.equal(card[field].en.trim(),card[field].en);
    }
    if(card.game==='mind'){
      assert.equal(card.options.length,3);
      for(const language of ['ar','en'])assert.equal(new Set(card.options.map(o=>o.label[language])).size,3);
    }else assert.equal(card.options,undefined,card.id);
  }
});

test('flagship prompts remain verbatim and physical romantic gestures use existing consent',()=>{
  for(const id of ['story-r7-t3-v1','afterhours-030','story-r9-t6-v3','story-r9-t9-v1','story-r9-t5-v3']){
    const original=before.find(c=>c.id===id);
    const expected=id==='story-r9-t6-v3'
      ? {...original,title:{ar:'أنتظر رسالتك',en:'Looking forward to your messages'}}
      : original;
    assert.deepEqual(cards.find(c=>c.id===id),expected,id);
  }
  for(const id of ['afterhours-035','afterhours-048']){
    const c=deck.find(c=>c.id===id);assert.ok(!c.tags.includes('spoken'));
    let s=createSession('afterhours',settings,[c]);
    s=transition(s,{type:'reveal',role:s.activeRole});assert.equal(s.phase,'consent');
    s=transition(s,{type:'consent',role:s.activeRole});assert.equal(s.phase,'hidden');
    s=transition(s,{type:'reveal',role:s.activeRole});assert.equal(s.phase,'consent');
    s=transition(s,{type:'consent',role:s.activeRole});assert.equal(s.phase,'answer');
  }
});

function savedWith(list,index=0){
  const base=createSession('story',settings,deck);
  return {...base,deck:list,pool:list,rounds:list.length,roundIndex:index,current:structuredClone(list[index]),stage:list[index].stage,role:index%2?'wife':'husband',activeRole:index%2?'wife':'husband'};
}
test('web resume removes newly and previously retired cards from both upcoming rounds and reserve',()=>{
  const old=localLibrary(before);
  const retired=old.find(c=>c.id==='mind-013'),next=deck.find(c=>c.id==='mind-003');
  const state=savedWith([retired,next]);state.phase='guess';state.answers={husband:'a'};state.consents={husband:true};
  const refreshed=refreshSessionContent(serializeSession(state),deck,retiredPresentationIDs);
  assert.equal(refreshed.current.id,next.id);assert.equal(refreshed.phase,'hidden');
  assert.deepEqual(refreshed.answers,{});assert.deepEqual(refreshed.consents,{});
  assert.ok(!refreshed.pool.some(c=>c.id===retired.id));
  assert.equal(publicView(refreshed,refreshed.activeRole).current,null);
  assert.equal(restoreSession(serializeSession(refreshed)).current.id,next.id);
  const historical={...retired,id:'mind-007'};
  assert.equal(refreshSessionContent(serializeSession(savedWith([historical,next])),deck,retiredPresentationIDs).current.id,next.id);
});
test('edited guessing choices reset saved secrets but unchanged guesses survive intact',()=>{
  const old=localLibrary(before).find(c=>c.id==='mind-026');
  const state=savedWith([old]);state.phase='guess';state.answers={husband:'a'};
  const revised=refreshSessionContent(serializeSession(state),deck,retiredPresentationIDs);
  assert.equal(revised.phase,'hidden');assert.deepEqual(revised.answers,{});
  assert.deepEqual(revised.current.options,deck.find(c=>c.id===old.id).options);
  const unchanged=savedWith([deck.find(c=>c.id==='mind-003')]);unchanged.phase='guess';unchanged.answers={husband:'a'};
  const kept=refreshSessionContent(serializeSession(unchanged),deck,retiredPresentationIDs);
  assert.equal(kept.phase,'guess');assert.deepEqual(kept.answers,unchanged.answers);
});
test('resume preserves completed history and custom cards, removes repetitions, respects changed stages and roles',()=>{
  const old=localLibrary(before),done=old.find(c=>c.id==='story-r2-t2-v3');
  const moved=old.find(c=>c.id==='story-r7-t10-v2');
  const shared=deck.find(c=>c.id==='story-r3-t3-v1');
  const wife=deck.find(c=>c.id==='story-r6-t1-v2');
  const custom={...shared,id:'custom-private',text:{ar:'سؤالنا الخاص',en:'Our private prompt'}};
  const state=savedWith([done,moved,wife,shared,shared,custom],1);state.settings.maxStage=3;state.settings.level=3;state.score.completed=1;
  const refreshed=refreshSessionContent(serializeSession(state),deck,retiredPresentationIDs);
  assert.deepEqual(refreshed.deck[0],done);assert.ok(refreshed.deck.some(c=>c.id===custom.id));
  assert.ok(!refreshed.deck.some(c=>c.id===moved.id));
  assert.equal(new Set(refreshed.deck.map(c=>c.id)).size,refreshed.deck.length);
  for(const [index,card]of refreshed.deck.entries())if(index>=refreshed.roundIndex)assert.ok(['either','together',index%2?'wife':'husband'].includes(card.role));
});
test('a save with no surviving prompts finishes without disclosing or resurrecting its last question',()=>{
  const retired=localLibrary(before).find(c=>c.id==='mind-013');
  const refreshed=refreshSessionContent(serializeSession(savedWith([retired])),deck,retiredPresentationIDs);
  assert.equal(refreshed.status,'complete');assert.equal(refreshed.current,null);assert.deepEqual(refreshed.answers,{});
  assert.equal(restoreSession(serializeSession(refreshed)).status,'complete');
});
