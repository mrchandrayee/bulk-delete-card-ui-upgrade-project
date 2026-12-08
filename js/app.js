const categoryData=[
  {name:"Documents",count:12,icon:"documents"},
  {name:"Photos",count:24,icon:"photos"},
  {name:"Videos",count:8,icon:"videos"},
  {name:"Music",count:18,icon:"music"},
  {name:"Files",count:15,icon:"files"},
  {name:"Archive",count:5,icon:"archive"}
];
const trashIcon='<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 10v7m4-7v7"/></svg>';
function makeCard(item,premium){
  const svg={
    documents:'<svg viewBox="0 0 24 24"><path d="M3 5.5A1.5 1.5 0 0 1 4.5 4H10l2 2h7.5A1.5 1.5 0 0 1 21 7.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/></svg>',
    photos:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-5 3 3 3-4 5 6"/></svg>',
    videos:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/></svg>',
    music:'<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
    files:'<svg viewBox="0 0 24 24"><path d="M6 3h8l5 5v13H6z"/><path d="M14 3v6h5M9 14h7m-7 3h7"/></svg>',
    archive:'<svg viewBox="0 0 24 24"><path d="M4 7h16v13H4zM3 4h18v3H3zM12 10v7m-3-3 3 3 3-3"/></svg>'
  }[item.icon];
  const label=document.createElement("label");
  label.className=`delete-card ${premium?"premium-card":"basic-card"}`;
  label.innerHTML=`<input type="checkbox" value="${item.name}" data-count="${item.count}"><span class="check"></span><span class="item-icon ${item.icon==="documents"?"blue":item.icon==="photos"?"green":item.icon==="videos"?"red":item.icon==="music"?"purple":item.icon==="files"?"amber":"slate"}">${svg}</span><strong>${item.name}</strong><small>${item.count} items</small>`;
  return label;
}
function setupVersion(version){
  const panel=document.querySelector(`.delete-panel[data-version="${version}"]`);
  const grid=panel.querySelector(".card-grid");
  const button=panel.querySelector("[data-delete]");
  const status=panel.querySelector(".status");
  const premium=version==="premium";
  const empty=panel.querySelector(".empty-state");
  function selectedInputs(){return [...grid.querySelectorAll('input[type="checkbox"]:checked')]}
  function update(){
    const selected=selectedInputs();
    const total=selected.reduce((sum,input)=>sum+Number(input.dataset.count||0),0);
    button.disabled=selected.length===0;
    if(premium){
      button.querySelector(".count").textContent=selected.length;
      const percent=selected.length?Math.round(selected.length/grid.querySelectorAll("input").length*100):0;
      const ring=button.querySelector(".progress-circle");
      ring.style.background=`conic-gradient(#fff ${percent*3.6}deg,rgba(255,255,255,.3) 0deg)`;
      ring.querySelector("span").textContent=`${percent}%`;
    }
    status.textContent=selected.length?`${selected.length} categories selected · ${total} items`:"";
  }
  grid.addEventListener("change",update);
  button.addEventListener("click",()=>{
    const selected=selectedInputs();
    if(!selected.length)return;
    const removed=selected.map(input=>input.value);
    selected.forEach(input=>input.closest(".delete-card").remove());
    status.textContent=`Moved ${removed.length} categories to trash: ${removed.join(", ")}`;
    update();
    if(premium&&grid.children.length===0){
      grid.hidden=true;button.hidden=true;empty.hidden=false;
      status.textContent="";
    }
  });
  if(premium){
    panel.querySelector(".restore-demo").addEventListener("click",()=>{
      grid.replaceChildren(...categoryData.map(item=>makeCard(item,true)));
      grid.hidden=false;button.hidden=false;empty.hidden=true;update();
    });
  }
  update();
}
setupVersion("basic");
setupVersion("premium");
