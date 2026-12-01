/* Website-only optimal route hints and in-page records. No storage or networking. */
(function installCoach(globalThis){
"use strict";
function solve(engine,course,state){
 const rows=course.rows, memo=new Map();
 function visit(step,lane,shield){
  if(step>=rows.length)return {points:0,hits:0,blocks:0,moves:[]};
  const key=step+":"+lane+":"+Number(shield);
  if(memo.has(key))return memo.get(key);
  let best=null;
  for(let target=Math.max(0,lane-1);target<=Math.min(3,lane+1);target++){
   for(const action of engine.actions){
    const tile=rows[step][target], outcome=engine.resolve(tile,action,shield), tail=visit(step+1,target,outcome.shield);
    const candidate={points:outcome.points+tail.points,hits:Number(outcome.hit)+tail.hits,blocks:Number(outcome.blocked)+tail.blocks,moves:[{lane:target,action,tile,points:outcome.points},...tail.moves]};
    if(!best||candidate.points>best.points||(candidate.points===best.points&&candidate.hits<best.hits)||(candidate.points===best.points&&candidate.hits===best.hits&&candidate.blocks<best.blocks))best=candidate;
   }
  }
  memo.set(key,best);return best;
 }
 const result=visit(state.step,state.lane,!!state.shield), projected=state.score+result.points;
 return {...result,projected,reachable:projected>=course.goal};
}
function createRecords(){
 const scores=new Map();
 const key=(id,guided)=>id+":"+(guided?"guided":"independent");
 function save(id,guided,state){const k=key(id,guided),previous=scores.get(k),better=!previous||state.score>previous.score||(state.score===previous.score&&state.hits<previous.hits);if(better)scores.set(k,{score:state.score,hits:state.hits});return {better,previous:previous?{...previous}:null,best:{...scores.get(k)}};}
 function get(id,guided){const r=scores.get(key(id,guided));return r?{...r}:null;}
 return Object.freeze({save,get});
}
globalThis.PupTrailCoach=Object.freeze({solve,createRecords});
})(globalThis);
