(() => {
  const app=document.querySelector("#app")||document.querySelector(".gallery-review");
  if(!app)return;
  document.body.classList.add("orch-gallery");
  const controls=document.createElement("nav");
  controls.className="gallery-controls";controls.setAttribute("aria-label","דפדוף בתמונות");
  controls.innerHTML='<button type="button" data-step="-1">הזן הקודם</button><output aria-live="polite"></output><button type="button" data-step="1">הזן הבא</button><button type="button" data-choice="-1">תמונה קודמת</button><output aria-live="polite"></output><button type="button" data-choice="1">תמונה הבאה</button>';
  document.body.append(controls);
  let index=0,picture=0;
  const choices=()=>Array.from(app.querySelectorAll("article,.card,figure")).filter(e=>!e.closest("article.variety")||e.matches("article.variety"));
  const show=()=>{
    const rows=choices();index=Math.max(0,Math.min(index,rows.length-1));
    rows.forEach((r,i)=>{r.hidden=i!==index;});
    for(const section of app.querySelectorAll("section")){const contained=rows.filter(r=>section.contains(r));if(contained.length)section.hidden=!contained.includes(rows[index]);}
    const candidates=Array.from(rows[index]?.querySelectorAll("label.choice")||[]);
    picture=Math.max(0,Math.min(picture,candidates.length-1));
    candidates.forEach((r,i)=>r.hidden=i!==picture);
    const [recordOut,photoOut]=controls.querySelectorAll("output");
    recordOut.value=rows.length?String(index+1)+" / "+rows.length:"0 / 0";
    photoOut.value=candidates.length?String(picture+1)+" / "+candidates.length:"";
    photoOut.hidden=candidates.length<2;
    controls.querySelector('[data-step="-1"]').disabled=index===0;
    controls.querySelector('[data-step="1"]').disabled=index>=rows.length-1;
    for(const el of controls.querySelectorAll("[data-choice]")){
      el.hidden=candidates.length<2;el.disabled=Number(el.dataset.choice)<0?picture===0:picture>=candidates.length-1;
    }
  };
  controls.addEventListener("click",e=>{
    const b=e.target.closest("button");if(!b||b.disabled)return;
    if(b.dataset.step){index+=Number(b.dataset.step);picture=0;}else picture+=Number(b.dataset.choice);
    show();
  });
  new MutationObserver(show).observe(app,{childList:true,subtree:true});
  show();
})();
