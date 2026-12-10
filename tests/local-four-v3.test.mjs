import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {localLibrary} from '../web/local-library.mjs';
import {games} from '../web/catalog.mjs';
import {createSession,transition,publicView,serializeSession,restoreSession} from '../core/game-engine.mjs';
const deck=localLibrary(JSON.parse(readFileSync(new URL('../content/library.json',import.meta.url),'utf8')));
const settings={untimed:true,durationMinutes:0,rounds:60,level:5,maxStage:5,journeyEnabled:true};
const event=(state,type,extras={})=>transition(state,{type,role:state.activeRole,...extras});
test('canonical local library and free allocations',()=>{
  assert.deepEqual(games.map(g=>g.id),['story','mind','timed','afterhours']);
  assert.equal(deck.length,672);
  assert.equal(deck.filter(c=>!c.premium).length,200);
  assert.ok(deck.every(c=>!Object.hasOwn(c,'duration')));
  assert.equal(deck.filter(c=>c.game==='timed').length,56);
  for(const game of games)assert.ok(deck.some(c=>c.game===game.id&&!c.premium));
});
for(const game of games)test('local game starts without names or deadline: '+game.id,()=>{
  const s=createSession(game.id,{...settings,maxStage:game.id==='story'?1:5},deck.filter(c=>!c.premium));
  assert.equal(s.sessionDeadline,null);
  assert.equal(s.phase,'hidden');
  assert.equal(restoreSession(serializeSession(s)).id,s.id);
  assert.ok(publicView(s,s.activeRole).availableActions.includes('reveal'));
});
test('challenge can be completed without a timer',()=>{
  let s=createSession('timed',settings,deck);
  s=event(s,'reveal');
  assert.equal(s.phase,'answer');
  assert.equal(s.timer,null);
  assert.ok(publicView(s,s.activeRole).availableActions.includes('done'));
  s=event(s,'done');
  assert.equal(s.roundIndex,1);
  assert.equal(s.activeRole,'wife');
});
test('romantic action requires two agreements, then completes without a timer',()=>{
  const card=deck.find(c=>c.game==='afterhours'&&c.stage===3&&c.kind==='action');
  let s=createSession('afterhours',{...settings,maxStage:3},[card]);
  s=event(s,'reveal');assert.equal(s.phase,'consent');
  s=event(s,'consent');assert.equal(s.phase,'hidden');
  s=event(s,'reveal');assert.equal(s.phase,'consent');
  s=event(s,'consent');assert.equal(s.phase,'answer');assert.equal(s.timer,null);
  s=event(s,'done');assert.equal(s.status,'complete');
});
test('open-ended deck exceeding 60 rounds restores safely',()=>{
  const pool=deck.filter(c=>c.game==='story'&&c.stage===1).map(c=>({...c,age:0}));
  const s=createSession('story',{...settings,maxStage:1},pool);
  assert.ok(s.rounds>60);
  assert.equal(restoreSession(serializeSession(s)).rounds,s.rounds);
});
