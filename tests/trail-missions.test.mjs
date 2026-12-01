import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import "../assets/trail-engine.js";
import "../assets/trail-coach.js";
import "../assets/trail-missions.js";
const html=readFileSync(new URL("../play/index.html",import.meta.url),"utf8");
const courses=JSON.parse(html.match(/<script type="application\/json" id="trail-courses">([\s\S]*?)<\/script>/)[1]);
function verify(assert,e,c,m,courses){
 let count=0;const ck=(ok,msg)=>{assert(ok,msg);count++},results=[];
 // Independent forward state DP over lane, shield, capped streak, best streak flag and blocked flag.
 function independent(course,id,state){
  const safe=id!=="streak";if(safe&&state.hits)return null;
  let states=new Map([[JSON.stringify([state.lane,Number(state.shield),Math.min(6,state.streak),Number(state.bestStreak>=6),Number(state.blocked>=1)]),state.score]]);
  for(let step=state.step;step<course.rows.length;step++){
   const next=new Map();for(const [key,score] of states){const [lane,shield,streak,met,blocked]=JSON.parse(key);
    for(let target=Math.max(0,lane-1);target<=Math.min(3,lane+1);target++)for(const action of e.actions){const r=e.resolve(course.rows[step][target],action,!!shield);if(safe&&r.hit)continue;
     const n=r.points?Math.min(streak+1,6):0,k=JSON.stringify([target,Number(r.shield),n,Number(met||n>=6),Number(blocked||r.blocked)]),v=score+r.points;if(!next.has(k)||v>next.get(k))next.set(k,v);
    }
   }states=next;
  }
  let best=-Infinity;for(const [key,score] of states){const [,, ,met,blocked]=JSON.parse(key);if((id==="streak"&&!met)||(id==="rescue"&&!blocked))continue;best=Math.max(best,score);}
  return best>=course.goal?best:null;
 }
 for(const course of courses){
  const row={course:course.id,goal:course.goal};
  for(const mission of m.missions){
   const game=e.createTrail(course),plan=m.solve(e,course,game.state(),mission.id);
   ck(!!plan,course.id+" "+mission.id+" achievable");ck(plan.projected===independent(course,mission.id,game.state()),course.id+" "+mission.id+" optimum");
   for(const move of plan.moves){
    ck(game.selectLane(move.lane),course.id+" legal lane");ck(game.act(move.action),course.id+" legal move");
    const s=game.state(),remaining=m.solve(e,course,s,mission.id);ck(remaining?.projected===plan.projected,course.id+" optimum continuation");ck(remaining?.projected===independent(course,mission.id,s),course.id+" independent continuation");
   }
   const final=game.state();ck(m.earned(mission.id,course,final),course.id+" mission complete");ck(final.score===plan.projected,course.id+" actual score");row[mission.id]=plan.projected;
   const notes=m.review(e,c,course,final.log);ck(notes.length===course.rows.length,"review length");ck(notes.every(n=>n.lost>=0),"nonnegative loss");ck(notes.reduce((sum,n)=>sum+n.lost,0)===e.bestPossible(course)-final.score,"telescoping score loss");
  }
  const low=e.createTrail(course);
  for(let turn=0;turn<course.rows.length;turn++){low.act("run");const s=low.state();for(const mission of m.missions){const expected=independent(course,mission.id,s),actual=m.solve(e,course,s,mission.id);ck((actual?.projected??null)===expected,"partial route feasibility "+course.id+" "+mission.id);}}
  const end=low.state(),notes=m.review(e,c,course,end.log);ck(notes.reduce((sum,n)=>sum+n.lost,0)===e.bestPossible(course)-end.score,"suboptimal review sum");
  results.push(row);
 }
 const passport=m.createPassport(),course=courses[0],game=e.createTrail(course),plan=m.solve(e,course,game.state(),"clean");
 ck(passport.count(courses,false)===0,"empty passport");ck(passport.save(course,false,game.state()).length===0,"unfinished game no badge");
 for(const step of plan.moves){game.selectLane(step.lane);game.act(step.action);}
 const final=game.state(),unlocked=passport.save(course,false,final);
 ck(unlocked.includes("clean"),"clean unlocked");ck(passport.save(course,false,final).length===0,"no duplicate badges");ck(passport.has(course.id,"clean",false)&&!passport.has(course.id,"clean",true),"mode isolation");ck(passport.save(course,true,final).includes("clean"),"guided badge");ck(passport.count(courses,true)===passport.count(courses,false),"separate mode counts");ck(!passport.has(courses[1].id,"clean",false),"course isolation");
 const seen=new Set(),start=Date.UTC(2026,0,1);
 for(let i=0;i<18;i++){const a=m.daily(courses,new Date(start+i*86400000)),b=m.daily(courses,new Date(start+i*86400000+86399999));ck(a.course===b.course&&a.mission===b.mission&&a.date===b.date,"UTC daily stable");seen.add(a.course+":"+a.mission);}
 ck(seen.size===18,"all mission/course pairs rotate");ck(m.daily(courses,new Date(start+18*86400000)).course===m.daily(courses,new Date(start)).course,"rotation repeat");ck(m.daily(courses,new Date(NaN))===null,"invalid date guard");
 return {count,results};
}
console.log(verify(assert.ok,globalThis.PupTrailEngine,globalThis.PupTrailCoach,globalThis.PupTrailMissions,courses));
