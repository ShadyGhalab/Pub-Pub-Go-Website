(() => {
  "use strict";
  const bar=document.querySelector("[data-atlas-view]");
  if(bar){
    const buttons=[...bar.querySelectorAll("[data-atlas-mode]")];
    const setMode=mode=>{if(mode!=="gallery"&&mode!=="compact")return;document.body.classList.toggle("atlas-compact",mode==="compact");for(const b of buttons)b.setAttribute("aria-pressed",String(b.dataset.atlasMode===mode));};
    for(const b of buttons)b.addEventListener("click",()=>setMode(b.dataset.atlasMode));
    bar.hidden=false;setMode("gallery");
  }
  const data=document.getElementById("compare-levels"),controls=document.querySelector("[data-compare-controls]"),grid=document.querySelector("[data-compare-grid]"),summary=document.querySelector("[data-compare-summary]");
  if(!data||!controls||!grid||!summary)return;
  let levels;try{levels=JSON.parse(data.textContent);}catch{return;}
  if(!Array.isArray(levels)||levels.length!==28)return;
  const a=controls.querySelector("[data-compare-a]"),b=controls.querySelector("[data-compare-b]"),swap=controls.querySelector("[data-compare-swap]");
  if(!a||!b||!swap)return;
  const params=new URLSearchParams(location.search);
  const find=v=>levels.find(l=>String(l.id)===v);
  if(find(params.get("a")))a.value=params.get("a");if(find(params.get("b")))b.value=params.get("b");
  const duration=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
  function node(tag,txt,cls){const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n;}
  function card(l){const article=node("article",null,"compare-world"),img=node("img"),copy=node("div"),dl=node("dl");
    img.src="../assets/puppies/world-"+String(l.id).padStart(2,"0")+"-happy.png";img.alt="";img.width=256;img.height=256;img.loading="lazy";img.decoding="async";
    copy.append(node("p",l.access,"compare-label"),node("h3",l.name));
    for(const [label,value] of [["Course length",duration(l.duration)],["Finish points",l.goal],["Collectible",l.collectible],["Play style",l.style],["Special rule",l.special?"Yes":"No"]]){const div=node("div");div.append(node("dt",label),node("dd",String(value)));dl.append(div);}
    const link=node("a","See world "+l.id+" details","field-link");link.href="#world-"+String(l.id).padStart(2,"0");copy.append(dl,link);article.append(img,copy);return article;
  }
  function render(){const left=find(a.value),right=find(b.value);if(!left||!right)return;grid.replaceChildren(card(left),card(right));const diff=Math.abs(left.duration-right.duration),points=Math.abs(left.goal-right.goal);summary.textContent="Base course lengths: "+duration(left.duration)+" and "+duration(right.duration)+". Finish targets: "+left.goal+" and "+right.goal+" points. "+(left.id===right.id?"Same world selected.":"Difference: "+diff+" seconds and "+points+" finish points.");}
  a.addEventListener("change",render);b.addEventListener("change",render);swap.addEventListener("click",()=>{const value=a.value;a.value=b.value;b.value=value;render();});controls.hidden=false;render();
})();
