(() => {
  "use strict";
  const root=document.querySelector("[data-field-filters]");if(!root)return;
  const get=n=>root.querySelector("[data-field-"+n+"]"),query=get("query"),role=get("role"),art=get("art"),count=get("count"),clear=get("clear"),empty=document.querySelector("[data-field-empty]");
  const cards=[...document.querySelectorAll("[data-field-object]")],groups=[...document.querySelectorAll("[data-field-group]")];
  if(![query,role,art,count,clear,empty].every(Boolean))return;
  const params=new URLSearchParams(location.search),preset=params.get("role");
  if([...role.options].some(o=>o.value===preset))role.value=preset;
  art.checked=params.get("art")==="1";
  function update(){
    const terms=query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let shown=0;
    for(const card of cards){const match=(!role.value||card.dataset.role===role.value)&&(!art.checked||card.dataset.art==="yes")&&terms.every(t=>card.dataset.search.includes(t));card.hidden=!match;if(match)shown++;}
    for(const group of groups){group.hidden=!group.querySelector("[data-field-object]:not([hidden])");const link=document.querySelector('.field-quick nav a[href="#'+group.id+'"]');if(link)link.hidden=group.hidden;}
    empty.hidden=shown!==0;count.textContent=shown+" of "+cards.length+" objects";
  }
  function reset(){query.value="";role.value="";art.checked=false;try{history.replaceState(history.state,"",location.pathname+location.hash);}catch{}update();}
  function reveal(){const target=document.getElementById(location.hash.slice(1));if(target?.hidden&&(target.hasAttribute("data-field-object")||target.hasAttribute("data-field-group"))){reset();requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));}}
  query.addEventListener("input",update);role.addEventListener("change",update);art.addEventListener("change",update);clear.addEventListener("click",()=>{reset();query.focus();});window.addEventListener("hashchange",reveal);
  root.hidden=false;update();reveal();
})();
