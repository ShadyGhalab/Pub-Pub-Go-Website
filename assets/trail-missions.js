/* Optional browser missions, deterministic UTC rotation, visit-only passport and route review. */
(function installMissions(globalThis){
"use strict";
const missions=Object.freeze([
 Object.freeze({id:"clean",name:"Careful Paws",description:"Reach the course score goal with zero unshielded hits."}),
 Object.freeze({id:"streak",name:"Combo Pup",description:"Reach the course score goal with a scoring streak of at least six turns."}),
 Object.freeze({id:"rescue",name:"Shield Hero",description:"Reach the course score goal, absorb at least one hit with a shield and finish with zero unshielded hits."})
]);
const find=id=>missions.find(m=>m.id===id);
function earned(id,course,s){return !!find(id)&&s.done&&s.score>=course.goal&&(id==="clean"?s.hits===0:id==="streak"?s.bestStreak>=6:s.hits===0&&s.blocked>=1);}
function progress(id,course,s){
 const score=s.score+"/"+course.goal+" points";
 if(id==="clean")return score+" · "+s.hits+" unshielded hits (need 0)";
 if(id==="streak")return score+" · best streak "+s.bestStreak+"/6";
 if(id==="rescue")return score+" · "+s.blocked+"/1 shield blocks · "+s.hits+" unshielded hits (need 0)";
 return score;
}
// Constraint-aware search. The capped streak/mission flag is sufficient to describe future feasibility.
function solve(engine,course,state,id){
 if(!find(id))return null;
 const safe=id==="clean"||id==="rescue";if(safe&&state.hits>0)return null;
 const memo=new Map(),initialMet=id==="clean"||(id==="streak"?state.bestStreak>=6:state.blocked>=1);
 function visit(step,lane,shield,streak,met){
  if(step>=course.rows.length)return met?{points:0,hits:0,blocks:0,moves:[]}:null;
  const key=[step,lane,Number(shield),id==="streak"?streak:0,Number(met)].join(":");
  if(memo.has(key))return memo.get(key);
  let best=null;
  for(let l=Math.max(0,lane-1);l<=Math.min(3,lane+1);l++)for(const action of engine.actions){
   const tile=course.rows[step][l],r=engine.resolve(tile,action,shield);
   if(safe&&r.hit)continue;
   const nextStreak=id==="streak"?(r.points?Math.min(streak+1,6):0):0;
   const metNext=met||(id==="streak"&&nextStreak>=6)||(id==="rescue"&&r.blocked);
   const tail=visit(step+1,l,r.shield,nextStreak,metNext);if(!tail)continue;
   const candidate={points:r.points+tail.points,hits:Number(r.hit)+tail.hits,blocks:Number(r.blocked)+tail.blocks,moves:[{lane:l,action,tile,points:r.points},...tail.moves]};
   if(!best||candidate.points>best.points||(candidate.points===best.points&&candidate.hits<best.hits)||(candidate.points===best.points&&candidate.hits===best.hits&&candidate.blocks<best.blocks))best=candidate;
  }
  memo.set(key,best);return best;
 }
 const result=visit(state.step,state.lane,!!state.shield,Math.min(state.streak,6),initialMet);
 if(!result||state.score+result.points<course.goal)return null;
 return {...result,projected:state.score+result.points,reachable:true};
}
function daily(courses,date=new Date()){
 const day=Math.floor(date.getTime()/86400000),length=courses.length*missions.length;
 if(!length||!Number.isFinite(day))return null;
 const index=((day%length)+length)%length;
 return {course:courses[index%courses.length].id,mission:missions[Math.floor(index/courses.length)].id,date:date.toISOString().slice(0,10)};
}
function createPassport(){
 const entries=new Set(),key=(id,mission,guided)=>id+":"+mission+":"+Boolean(guided);
 function has(id,mission,guided){return entries.has(key(id,mission,guided));}
 function save(course,guided,state){const unlocked=[];for(const m of missions){if(earned(m.id,course,state)&&!has(course.id,m.id,guided)){entries.add(key(course.id,m.id,guided));unlocked.push(m.id);}}return unlocked;}
 function count(courses,guided){return courses.reduce((total,c)=>total+missions.filter(m=>has(c.id,m.id,guided)).length,0);}
 return Object.freeze({has,save,count});
}
// Compare attainable total score before and after each actual move. Differences telescope to the final score gap.
function review(engine,coach,course,log){
 const replay=engine.createTrail(course),notes=[];
 for(const item of log){
  const before=coach.solve(engine,course,replay.state()),move=before.moves[0];
  if(!replay.selectLane(item.lane-1)||!replay.act(item.action))throw new Error("Invalid route history");
  const after=coach.solve(engine,course,replay.state()),lost=before.projected-after.projected;
  notes.push({turn:item.turn,lost,alternative:move});
 }
 return notes;
}
globalThis.PupTrailMissions=Object.freeze({missions,find,earned,progress,solve,daily,createPassport,review});
})(globalThis);
