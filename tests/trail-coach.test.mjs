import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import "../assets/trail-engine.js";
import "../assets/trail-coach.js";
const html=readFileSync(new URL("../play/index.html",import.meta.url),"utf8");
const courses=JSON.parse(html.match(/<script type="application\/json" id="trail-courses">([\s\S]*?)<\/script>/)[1]);
function verify(assert,e,coach,courses){
 let checked=0;const results=[];
 assert(courses.length===6,"six courses");assert(new Set(courses.map(c=>c.id)).size===6,"unique IDs");
 for(const c of courses){
  const game=e.createTrail(c),base=game.state(),plan=coach.solve(e,c,base),maximum=e.bestPossible(c);
  assert(plan.projected===maximum,c.id+" maximum");assert(plan.reachable,c.id+" goal");assert(plan.moves.length===c.rows.length,c.id+" move count");
  for(const move of plan.moves){assert(game.selectLane(move.lane),c.id+" legal lane");assert(game.act(move.action),c.id+" legal action");const s=game.state();assert(s.log.at(-1).points===move.points,c.id+" points");const remaining=coach.solve(e,c,s);assert(remaining.projected===maximum,c.id+" optimal continuation");checked+=4;}
  const end=game.state();assert(end.done&&end.won&&end.score===maximum,c.id+" finish");assert(end.hits===plan.hits,c.id+" hits");
  for(let step=0;step<=c.rows.length;step++)for(let lane=0;lane<4;lane++)for(const shield of [false,true]){
   const s={step,lane,shield,score:7};const result=coach.solve(e,c,s);
   // Independent forward dynamic program, keeping only highest score for each ending lane/shield.
   let states=new Map([[lane+":"+Number(shield),0]]);
   for(let j=step;j<c.rows.length;j++){const next=new Map();for(const [k,value] of states){const [l,sh]=k.split(":").map(Number);for(let n=Math.max(0,l-1);n<=Math.min(3,l+1);n++)for(const a of e.actions){const r=e.resolve(c.rows[j][n],a,!!sh),key=n+":"+Number(r.shield);next.set(key,Math.max(next.get(key)??-Infinity,value+r.points));}}states=next;}
   const score=Math.max(...states.values());assert(result.points===score&&result.projected===score+7,c.id+" state maximum");assert(result.reachable===(score+7>=c.goal),c.id+" feasibility");
   let prev=lane,active=shield,points=0,hits=0;for(let j=0;j<result.moves.length;j++){const m=result.moves[j];assert(Math.abs(m.lane-prev)<=1,c.id+" route adjacency");const r=e.resolve(c.rows[step+j][m.lane],m.action,active);points+=r.points;hits+=Number(r.hit);prev=m.lane;active=r.shield;}
   assert(points===score&&hits===result.hits,c.id+" route accounting");checked+=3+result.moves.length;
  }
  results.push({id:c.id,turns:c.rows.length,goal:c.goal,maximum});
 }
 const records=coach.createRecords();assert(records.get("park",false)===null,"empty records");
 assert(records.save("park",false,{score:20,hits:2}).better,"first score");
 assert(!records.save("park",false,{score:19,hits:0}).better,"lower score");
 assert(records.save("park",false,{score:20,hits:1}).better,"tie with fewer hits");
 assert(records.save("park",true,{score:40,hits:0}).better,"guided separate");
 assert(records.get("park",false).score===20&&records.get("park",true).score===40,"separate modes");
 const snapshot=records.get("park",false);snapshot.score=999;assert(records.get("park",false).score===20,"immutable snapshot");assert(records.get("snow",false)===null,"per-course separate");checked+=8;
 return {results,checked};
}
console.log(verify(assert.ok,globalThis.PupTrailEngine,globalThis.PupTrailCoach,courses));
