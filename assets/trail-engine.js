/* Untimed browser-only route game. Its authored rules do not simulate native physics. */
(() => {
  "use strict";
  const actions=Object.freeze(["run","jump","bark","boost"]);
  const tiles=Object.freeze({
    path:Object.freeze({label:"Clear path",tip:"Any action passes safely.",art:null}),
    treat:Object.freeze({label:"Treat",tip:"Collect with any action: +2.",art:"game/web-demo/bone.png"}),
    gold:Object.freeze({label:"Golden reward",tip:"Collect with any action: +5.",art:"game/web-demo/golden-bone.png"}),
    cone:Object.freeze({label:"Cone",tip:"Jump for +3, or avoid its lane.",art:"objects/cone.png"}),
    target:Object.freeze({label:"Bark target",tip:"Bark for +4; other actions pass it.",art:null}),
    hoop:Object.freeze({label:"Hoop",tip:"Jump for +6; other actions pass it.",art:null}),
    pad:Object.freeze({label:"Boost pad",tip:"Boost for +5; other actions pass it.",art:null}),
    shield:Object.freeze({label:"Shield",tip:"Collect one shield and +1 point with any action.",art:null}),
    ice:Object.freeze({label:"Ice",tip:"Jump to clear the ice for +3, or avoid its lane.",art:null}),
    ball:Object.freeze({label:"Football",tip:"Bark for +5 or jump safely for +3.",art:"objects/toyBall.png"})
  });
  const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  function resolve(tile,action,shield){
    if(!has(tiles,tile)||!actions.includes(action))return null;
    const event={points:0,hit:false,blocked:false,shield:!!shield,message:"Clear path."};
    let hazard=false;
    if(tile==="treat"){event.points=2;event.message="Treat collected.";}
    else if(tile==="gold"){event.points=5;event.message="Golden reward collected.";}
    else if(tile==="shield"){event.points=1;event.shield=true;event.message="Shield ready. It protects against one hit.";}
    else if(tile==="cone"||tile==="ice"){if(action==="jump"){event.points=3;event.message="Clean jump.";}else hazard=true;}
    else if(tile==="ball"){if(action==="bark"){event.points=5;event.message="Bark goal!";}else if(action==="jump"){event.points=3;event.message="Ball cleared with a jump.";}else hazard=true;}
    else if(tile==="target"){event.points=action==="bark"?4:0;event.message=event.points?"Bark target cleared.":"Passed the bark target.";}
    else if(tile==="hoop"){event.points=action==="jump"?6:0;event.message=event.points?"Hoop jump!":"Passed the hoop.";}
    else if(tile==="pad"){event.points=action==="boost"?5:0;event.message=event.points?"Boost pad bonus!":"Passed the boost pad.";}
    if(hazard){if(event.shield){event.shield=false;event.blocked=true;event.message="Shield absorbed the hit.";}else{event.hit=true;event.message="Obstacle hit. Try a jump or another lane next time.";}}
    return event;
  }
  function createTrail(course){
    if(!course||!Number.isInteger(course.goal)||course.goal<0||!Array.isArray(course.rows)||!course.rows.length||course.rows.length>40||course.rows.some(row=>!Array.isArray(row)||row.length!==4||row.some(tile=>!has(tiles,tile))))throw new TypeError("Invalid trail");
    const rows=course.rows.map(row=>row.slice()),goal=course.goal;
    let step=0,lane=1,selected=1,score=0,hits=0,blocked=0,shield=false,streak=0,bestStreak=0;
    const log=[];
    function state(){return {step,total:rows.length,lane,selected,score,goal,hits,blocked,shield,streak,bestStreak,done:step===rows.length,won:step===rows.length&&score>=goal,current:rows[step]?.slice()||null,next:rows[step+1]?.slice()||null,log:log.map(e=>({...e}))};}
    function selectLane(value){if(step>=rows.length||!Number.isInteger(value)||value<0||value>3||Math.abs(value-lane)>1)return false;selected=value;return true;}
    function act(action){
      if(step>=rows.length||!actions.includes(action))return false;
      const tile=rows[step][selected],out=resolve(tile,action,shield);
      if(!out)return false;
      lane=selected;shield=out.shield;score+=out.points;hits+=Number(out.hit);blocked+=Number(out.blocked);
      streak=out.points>0?streak+1:0;bestStreak=Math.max(bestStreak,streak);
      log.push({turn:step+1,lane:lane+1,tile,action,points:out.points,hit:out.hit,blocked:out.blocked,message:out.message});
      step++;return true;
    }
    return Object.freeze({state,selectLane,act});
  }
  // Exhaustive dynamic program over lane/shield states to check authored courses.
  function bestPossible(course){
    createTrail(course);
    let states=new Map([["1:0",0]]);
    for(const row of course.rows){
      const next=new Map();
      for(const [key,score] of states){const [lane,shield]=key.split(":").map(Number);
        for(let l=Math.max(0,lane-1);l<=Math.min(3,lane+1);l++)for(const action of actions){const out=resolve(row[l],action,shield===1),k=l+":"+Number(out.shield),s=score+out.points;if(!next.has(k)||s>next.get(k))next.set(k,s);}
      }
      states=next;
    }
    return Math.max(...states.values());
  }
  globalThis.PupTrailEngine=Object.freeze({actions,tiles,resolve,createTrail,bestPossible});
})();
