import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {localLibrary} from '../web/local-library.mjs';
import {games} from '../web/catalog.mjs';
import {createSession,transition,publicView,serializeSession,restoreSession} from '../core/game-engine.mjs';
const read = path => JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'));
const rendered=read('../content/presentation-library.json');
const premiumSnapshot=read('../docs/final-excellence/baseline-catalog.json');
const review=read('../content/presentation-review.json');
const baseline=read('../content/archive/wifee-547-before-premium.json');
const premium=read('../content/premium-refinement.json');
const edits=read('../content/premium-edits.json');
const deck=localLibrary(rendered);
const settings={untimed:true,durationMinutes:0,rounds:60,level:5,maxStage:5,journeyEnabled:true};
const event=(state,type,extras={})=>transition(state,{type,role:state.activeRole,...extras});
test('release presents Together and After Hours with a reviewed bilingual catalog',()=>{
  assert.deepEqual(games.map(g=>g.id),['story','afterhours']);
  assert.ok(deck.every(c=>games.some(g=>g.id===c.game)));
  assert.ok(deck.every(c=>!Object.hasOwn(c,'duration')));
  assert.ok(deck.every(c=>c.kind==='choice'?c.tags.includes('guessing')&&c.options.length===3:!c.options));
  for(const game of games)assert.ok(deck.some(c=>c.game===game.id&&!c.premium));
  for(const language of ['ar','en']) {
    const texts = deck.map(c=>c.text[language].normalize('NFKC').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase());
    assert.equal(new Set(texts).size,deck.length);
  }
});
test('editorial decisions remove their targets and keep the stronger counterparts',()=>{
  const ids=new Set(rendered.map(c=>c.id));
  for(const [id,decision] of Object.entries(review.retired)) {
    assert.ok(!ids.has(id),id);
    if(decision.retainedID)assert.ok(baseline.some(c=>c.id===decision.retainedID),decision.retainedID);
    // The historical counterpart must have an explicit new decision, even if its entire theme is now retired.
    if(decision.retainedID)assert.ok(premium.decisions.some(d=>d.id===decision.retainedID));
  }
  for(const [id,edit] of Object.entries(review.rewrites)) {
    const card=baseline.find(c=>c.id===id);assert.ok(card,id);
    assert.deepEqual(card.text,edit.text,id);
    const live=rendered.find(c=>c.id===id);
    if(live)assert.deepEqual(premiumSnapshot.find(c=>c.id===id).text,edits[id]?.text??edit.text,id);
    else assert.equal(premium.decisions.find(d=>d.id===id)?.action,'retire',id);
  }
  assert.ok(rendered.some(c=>c.text.ar.includes('بيننا')),'Natural uses of بيننا remain');
});
for(const game of games)test('local game starts without names or deadline: '+game.id,()=>{
  const s=createSession(game.id,{...settings,maxStage:game.id==='story'?1:5},deck.filter(c=>!c.premium));
  assert.equal(s.sessionDeadline,null);assert.equal(s.phase,'hidden');
  assert.equal(restoreSession(serializeSession(s)).id,s.id);
  assert.ok(publicView(s,s.activeRole).availableActions.includes('reveal'));
});
test('Together contains open conversation, secret guessing and direct challenges',()=>{
  const s=createSession('story',settings,deck,[],()=>0.5);
  assert.equal(s.deck[0].kind,'question');
  assert.ok(s.deck.some(c=>c.tags.includes('guessing')));
  assert.ok(s.deck.some(c=>c.tags.includes('playful-challenge')));
  assert.deepEqual(s.deck.map(c=>c.stage),s.deck.map(c=>c.stage).sort((a,b)=>a-b));
});
test('a guessing answer remains private across restore and cannot be replaced by an open question',()=>{
  let s=createSession('story',{...settings,maxStage:1},deck,[],()=>0.5);
  while(!s.current.tags.includes('guessing'))s=event(s,'skip');
  s=event(s,'reveal');s=event(s,'answer',{value:s.current.options[0].id});
  assert.equal(s.phase,'hidden');
  s=restoreSession(serializeSession(s));
  const view=publicView(s,s.activeRole);
  assert.equal(view.current,null);assert.deepEqual(view.answers,{});
  s=event(s,'reveal');assert.equal(s.phase,'guess');
  s=event(s,'guess',{value:s.current.options[0].id});
  assert.equal(s.result.match,true);
  s=transition(s,{type:'next',role:s.role});assert.equal(s.score.completed,1);
});
for(const age of [1,2,3,4,5])for(const level of [1,2,3,4,5])for(const paid of [false,true]) {
  test(`both experiences finish with age ${age}, ceiling ${level}, paid ${paid}`,()=>{
    for(const game of games) {
      let s=createSession(game.id,{...settings,relationshipAge:age,level,maxStage:level},deck.filter(c=>paid||!c.premium),[],()=>0.4);
      const ids=new Set();let guard=0;
      while(s.status==='active'&&guard++<5000) {
        if(s.phase==='hidden')s=event(s,'reveal');
        else if(s.phase==='path-choice')s=event(s,'choose-path',{path:'heart'});
        else if(s.phase==='consent')s=event(s,'consent');
        else if(s.phase==='guess')s=event(s,'guess',{value:s.current.options[0].id});
        else if(s.phase==='answer'&&s.current.kind==='choice')s=event(s,'answer',{value:s.current.options[0].id});
        else {
          assert.ok(!ids.has(s.current.id));ids.add(s.current.id);
          assert.ok(s.current.stage<=level);
          assert.ok(s.current.age===0||s.current.age===age);
          if(!paid)assert.equal(s.current.premium,false);
          s=transition(s,{type:s.phase==='result'?'next':'done',role:s.role});
        }
      }
      assert.equal(s.status,'complete');assert.equal(ids.size,s.score.completed);
    }
  });
}
