import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {localLibrary} from '../web/local-library.mjs';
import {createSession,transition,serializeSession,refreshSessionContent,publicView} from '../core/game-engine.mjs';
import {retiredPresentationIDs} from '../web/presentation-retired.mjs';
const raw = p=>readFileSync(new URL(p,import.meta.url));
const read = p=>JSON.parse(raw(p));
const before=read('../docs/final-excellence/baseline-catalog.json');
const after=read('../content/presentation-library.json');
const edits=read('../content/final-excellence-edits.json');
const launchEdits=read('../content/launch-review-edits.json');
const decisions=read('../docs/final-excellence/card-decisions.json');
const weights=[20,15,15,15,10,10,5,5,5];
const score=a=>a.reduce((n,x,i)=>n+x*weights[i],0);
const final=before.map(c=>({...c,...edits[c.id]}));
const old=localLibrary(before),live=localLibrary(after);
const find=(arr,id)=>arr.find(c=>c.id===id);
const settings={untimed:true,durationMinutes:0,level:5,maxStage:5,journeyEnabled:true,relationshipAge:1};

test('immutable baseline and all 198 reviewed slots reconcile exactly with final overlay',()=>{
  assert.equal(createHash('sha256').update(raw('../docs/final-excellence/baseline-catalog.json')).digest('hex'),'c67bd1084085a850bfc463176a3c57bd76efd045640b1cd9a75ff7843272d965');
  assert.equal(before.length,198);assert.equal(after.length,198);assert.equal(decisions.length,198);
  assert.deepEqual(decisions.map(d=>d.id),before.map(c=>c.id));
  assert.deepEqual(after,final.map(c=>({...c,...launchEdits[c.id]})));
  assert.equal(new Set(after.map(c=>c.id)).size,198);
  assert.equal(after.filter(c=>!c.premium).length,70);
  assert.equal(after.filter(c=>c.game==='afterhours').length,18);
  for(const [i,c] of final.entries()) {
    const b=before[i],d=decisions[i],e=edits[c.id];
    for(const k of ['id','game','age','stage','role','premium','kind','tags','intro','duration'])assert.deepEqual(c[k],b[k],`${c.id}:${k}`);
    assert.ok(d.reason.length>=15&&d.group,d.id);
    assert.equal(d.scores.length,9);assert.equal(d.afterScores.length,9);
    assert.ok([...d.scores,...d.afterScores].every(x=>Number.isFinite(x)&&x>=0&&x<=10));
    if(e){assert.equal(d.decision,'REFINE');assert.notDeepEqual(c,b);assert.deepEqual(e,d.edit);assert.ok(score(d.afterScores)>score(d.scores),c.id);}
    else {assert.equal(d.decision,'KEEP');assert.deepEqual(d.scores,d.afterScores);assert.deepEqual(c,b);}
    for(const field of ['title','text'])for(const lang of ['en','ar'])assert.ok(c[field][lang].trim().length>0);
    if(b.options)assert.deepEqual(c.options.map(o=>o.id),b.options.map(o=>o.id));
    else assert.equal(c.options,undefined);
  }
  assert.deepEqual(Object.keys(edits).sort(),decisions.filter(d=>d.decision==='REFINE').map(d=>d.id).sort());
});

test('launch editorial edits preserve card and choice identity and tag romantic prompts',()=>{
  for(const [i,card] of after.entries()){
    const previous=final[i];
    for(const key of ['id','game','age','stage','role','premium','kind','intro','duration']){
      assert.deepEqual(card[key],previous[key],`${card.id}:${key}`);
    }
    assert.deepEqual(card.options?.map(option=>option.id),previous.options?.map(option=>option.id));
    for(const field of ['title','text'])for(const lang of ['en','ar'])assert.ok(card[field][lang].trim().length>0);
  }
  assert.ok(after.filter(card=>card.game==='afterhours').every(card=>card.tags.includes('romance')));
  assert.ok(find(after,'timed-023').tags.includes('romance'));
  assert.ok(!find(after,'story-r2-t13-v2').tags.includes('travel'));
});

test('all modified guesses discard a stale secret and retain entitlement, identity and reserve',()=>{
  const changed=after.filter(c=>c.game==='mind'&&(edits[c.id]||launchEdits[c.id]));assert.ok(changed.length>0);
  for(const c of changed){
    const was=find(old,c.id), now=find(live,c.id);let s=createSession('story',settings,[was],[],()=>0.5);
    s=transition(s,{type:'reveal',role:s.activeRole});s=transition(s,{type:'answer',role:s.activeRole,value:was.options[0].id});
    assert.equal(s.phase,'hidden');assert.ok(s.answers.husband);
    const r=refreshSessionContent(serializeSession(s),live,retiredPresentationIDs);
    assert.deepEqual(r.current,now);assert.deepEqual(r.answers,{});assert.deepEqual(r.consents,{});
    assert.equal(r.phase,'hidden');assert.deepEqual(publicView(r,r.activeRole).answers,{});assert.equal(publicView(r,r.activeRole).current,null);
    assert.deepEqual(r.pool,[now]);assert.equal(was.premium,now.premium);
  }
});

test('changed spoken prompt preserves previously completed card and clears current answer only',()=>{
  const done=find(old,'story-r3-t3-v1'),was=find(old,'story-r3-t2-v1'),now=find(live,was.id);
  const state=createSession('story',settings,[done,was],[],()=>0.5);
  const saved={...state,deck:[done,was],pool:[done,was],rounds:2,roundIndex:1,role:'wife',activeRole:'wife',phase:'answer',revealed:true,current:was,answers:{wife:'old text'},score:{...state.score,completed:1}};
  const r=refreshSessionContent(serializeSession(saved),live,retiredPresentationIDs);
  assert.deepEqual(r.deck[0],done);assert.deepEqual(r.current,now);assert.deepEqual(r.answers,{});assert.equal(r.score.completed,1);assert.equal(r.roundIndex,1);
});
