import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createSession,transition,publicView,restoreSession,serializeSession,GAME_IDS} from '../core/game-engine.mjs';
import {adaptationScore,keepsake} from '../core/adaptive.mjs';
import {track,exportAnalytics} from '../core/analytics.mjs';
import {weeklyExperience,unlockedRewards,recommendGame} from '../core/retention.mjs';
const library=JSON.parse(fs.readFileSync(new URL('../content/library.json',import.meta.url)));
const act=(s,type,fields={})=>transition(s,{type,role:s.activeRole,...fields});
function advance(state) {
  const type=state.phase;
  if(type==='path-choice')return act(state,'choose-path',{path:'heart'});
  if(type==='doors')return act(state,'choose-door',{door:state.doors[0].id});
  if(type==='hidden')return act(state,'reveal');
  if(['answer','second-answer','guess'].includes(type)) {
    if(state.current.kind==='choice')return act(state,type==='guess'?'guess':'answer',{value:state.current.options[0].id});
    if(state.gameId==='moments')return act(state,'answer',{value:{label:'A private memory',date:state.activeRole==='husband'?'2020-01-01':'2021-01-01'}});
    if(['lines','messages'].includes(state.gameId))return act(state,'answer',{value:'PRIVATE TEXT DO NOT EXPORT'});
    return act(state,'done');
  }
  if(type==='consent')return act(state,'consent');
  if(type==='timer-ready')return act(state,'start-timer',{now:1000});
  if(type==='timer-running')return act(state,'timer-expired',{now:181000});
  if(type==='timer-done')return state.gameId==='unspoken'?act(state,'judge',{success:true,role:state.role}):act(state,'done');
  if(type==='ordering')return act(state,'order',{value:['husband','wife']});
  if(type==='reveal-wait') {
    if(state.revealAt!==null)return act(state,'reveal-messages',{now:3000});
    return act(state,'set-reveal-time',{revealAt:2000,now:1000});
  }
  if(type==='result')return act(state,'next',{role:state.role});
  throw Error('Unhandled '+type);
}
for(const game of GAME_IDS)test('V3 real library: every round of '+game+' completes without skips',()=>{
  let s=createSession(game,{rounds:5,journeyEnabled:true,durationMinutes:0},library,[],()=>0.3);
  for(let step=0;s.status==='active'&&step<120;step++) {
    const view=publicView(s,s.activeRole);
    if(s.phase==='hidden')assert.equal(view.current,null);
    s=advance(s);
  }
  assert.equal(s.status,'complete');assert.equal(s.score.completed,5);
  assert.equal(new Set(s.outcomes.map(x=>x.cardId)).size,5);
  assert.deepEqual(s.answers,{});
  assert.ok(!JSON.stringify(keepsake(s)).includes('PRIVATE'));
});
test('story secret opener is available to every relationship age and honors an explicit lower ceiling',()=>{
  for(let age=1;age<=5;age++) {
    const s=createSession('story',{rounds:5,journeyEnabled:true,relationshipAge:age,partnerLevels:{husband:5,wife:2}},library);
    assert.equal(s.current.kind,'choice');assert.equal(s.current.stage,1);
    assert.ok(s.deck.every(c=>c.stage<=2));
    assert.equal(s.settings.maxStage,2);
  }
});
test('story choices stay secret through handoff and return from serialization',()=>{
  let s=createSession('story',{rounds:5,journeyEnabled:true},library);
  s=act(s,'reveal');s=act(s,'answer',{value:s.current.options[0].id});
  const view=publicView(s,'wife');assert.equal(view.current,null);assert.deepEqual(view.answers,{});
  s=restoreSession(serializeSession(s));s=act(s,'reveal');assert.equal(publicView(s,'wife').answers.husband,undefined);
  s=act(s,'answer',{value:s.current.options[1].id});assert.equal(s.phase,'result');assert.equal(s.result.match,false);
});
test('path choice is gated, saved and does not relax exclusions',()=>{
  let s=createSession('story',{rounds:5,journeyEnabled:true,excludedTags:['travel']},library);
  assert.throws(()=>act(s,'choose-path',{path:'heart'}));
  while(s.roundIndex===0)s=advance(s);
  assert.equal(s.phase,'path-choice');
  s=act(s,'choose-path',{path:'play'});assert.equal(s.phase,'hidden');
  assert.equal(restoreSession(serializeSession(s)).journey.path,'play');
  assert.ok(s.deck.every(c=>!c.tags.includes('travel')));
});
test('skipping reduces a topic priority while respecting unseen role-compatible cards',()=>{
  let s=createSession('story',{rounds:10,journeyEnabled:true,maxStage:1},library);
  const tags=s.current.tags;s=act(s,'skip');
  for(const tag of tags)assert.equal(s.signals.skippedTags[tag],1);
  assert.ok(adaptationScore({kind:'question',tags},s.settings,s.signals)<adaptationScore({kind:'question',tags:[]},s.settings,s.signals));
  assert.equal(s.score.completed,0);
});
test('three correct guesses unlock one optional unused bonus, never an automatic round',()=>{
  let s=createSession('mind',{rounds:5,journeyEnabled:true},library);
  while(!(s.roundIndex===2&&s.phase==='result'))s=advance(s);
  assert.equal(s.rounds,5);assert.equal(s.streak,3);assert.equal(s.points,45);
  assert.ok(publicView(s).availableActions.includes('bonus'));
  s=act(s,'bonus',{role:s.role});assert.equal(s.rounds,6);
  assert.equal(new Set(s.deck.map(x=>x.id)).size,6);
  assert.throws(()=>act(s,'bonus',{role:s.role}));
});
test('lines offers a real conversation followup without collecting another private response',()=>{
  let s=createSession('lines',{rounds:5,journeyEnabled:true},library);
  while(s.phase!=='result')s=advance(s);
  s=act(s,'choose-followup',{path:'plan'});assert.equal(s.phase,'followup');assert.equal(s.followup,'plan');
  assert.deepEqual(publicView(s).answers,{});
  s=act(s,'next');assert.equal(s.phase,'hidden');assert.equal(s.followup,null);
});
test('rare curtain door has unique eligible content and never exceeds partner comfort',()=>{
  let s=createSession('curtain',{rounds:5,journeyEnabled:true,partnerLevels:{husband:5,wife:2}},library);
  while(s.roundIndex<2)s=advance(s);
  assert.ok(s.doors.some(door=>door.rare));assert.equal(new Set(s.doors.map(door=>door.card.id)).size,s.doors.length);
  assert.ok(s.doors.every(door=>door.card.stage<=2));
});
test('analytics requires opt-in, scrubs arbitrary fields and caps retention',()=>{
  const properties={game:'mind',stage:2,players:{husband:'PRIVATE'},answer:'SECRET',message:'SECRET',relationshipAge:4,url:'SECRET'};
  assert.deepEqual(track([],false,'session_started',properties),[]);
  const queue=track([],true,'session_started',properties,0);
  assert.deepEqual(queue,[{name:'session_started',at:'1970-01-01T00:00:00.000Z',game:'mind',stage:2}]);
  assert.equal(track(queue,true,'arbitrary',properties).length,1);
  const exported=JSON.stringify(exportAnalytics([...queue,{name:'game_selected',at:'2026-01-01',game:'PRIVATE',answer:'SECRET'}]));
  assert.ok(!/PRIVATE|SECRET/.test(exported));
  assert.equal(track(Array(1000).fill(queue[0]),true,'app_opened').length,1000);
});
test('weekly invitations change on Riyadh Monday and suggestions stay within entitlement',()=>{
  const sunday=Date.parse('2026-12-06T20:59:59Z'),monday=sunday+1000;
  assert.notEqual(weeklyExperience(sunday).id,weeklyExperience(monday).id);
  assert.equal(weeklyExperience(monday).id,weeklyExperience(monday+86400000).id);
  assert.equal(recommendGame([{game:'mind',moments:5}],['mind','unspoken']),'unspoken');
  assert.deepEqual(unlockedRewards([]),{starlight:false,hiddenPath:false});
  assert.equal(unlockedRewards(['different-night']).starlight,true);
});

test('a five-island path changes the next interaction from the eligible reserve',()=>{
  let s=createSession('story',{rounds:5,journeyEnabled:true},library,[],()=>0.3);
  while(s.roundIndex===0)s=advance(s);
  const before=s.current.id;
  const currentTags=s.current.tags;
  const path=currentTags.includes('memories')?'wonder':'heart';
  const target=s.pool.find(c=>c.stage===2&&c.id!==before&&!s.deck.some(d=>d.id===c.id));
  assert.ok(target);
  // Give the unused eligible interaction the selected path's topic; selection
  // must reach beyond a deck containing only one card per island.
  target.tags=path==='wonder'?['dreams']:['memories'];
  s=act(s,'choose-path',{path});
  assert.notEqual(s.current.id,before);
  assert.equal(s.current.stage,2);
  assert.equal(s.rounds,5);
});
