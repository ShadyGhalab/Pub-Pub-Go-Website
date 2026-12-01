/* Native source reference: GameSessionRules.swift and GameScene.swift. */
(() => {
  "use strict";
  const bounded=(n,min,max)=>Math.min(max,Math.max(min,Number.isFinite(Number(n))?Number(n):min));
  const integer=(n,max=1000000)=>Math.floor(bounded(n,0,max));
  function targets(duration){const d=bounded(duration,1,10000),three=Math.max(10,Math.round(d/9));return {twoStreak:Math.floor(three/2),threeStreak:three,twoHits:Math.max(4,Math.round(d/22)),threeHits:Math.max(2,Math.round(d/45))};}
  function stars(level,score,streak,hits,objectives){const t=targets(level.duration),cleared=integer(score)>=level.goal,s=integer(streak),h=integer(hits),o=integer(objectives);let rating=0;if(cleared){rating=s>=t.threeStreak&&h<=t.threeHits&&(!level.sideObjectives||o>=2)?3:s>=t.twoStreak&&h<=t.twoHits?2:1;}return {rating,cleared,targets:t};}
  function multiplier(star,fever){return star&&fever?3:star||fever?2:1;}
  function bonusTime(duration,current,requested){const cap=Math.min(30,Math.max(10,bounded(duration,1,10000)*0.1)),bank=bounded(current,0,cap),total=Math.min(cap,bank+bounded(requested,0,30));return {cap,bank,total,added:Math.max(0,total-bank)};}
  function checkpoint(level,elapsed,score){const time=bounded(elapsed,0,level.duration),remaining=level.duration-time,needed=Math.max(0,level.goal-integer(score)),pace=remaining>0?needed/remaining:null;return {remaining,needed,pace,eligible:time>0&&remaining>0&&pace<=3};}
  globalThis.PupStrategyRules=Object.freeze({targets,stars,multiplier,bonusTime,checkpoint,integer});
})();
