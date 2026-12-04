if(NOG){
  $$('[data-go]').forEach(a=>a.addEventListener('click',closeMenu));   // plain anchor jumps
} else {
/* ---------- page jump with the stepped mask ---------- */
let jumping=false;
$$('[data-go]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault(); closeMenu(); if(jumping) return; jumping=true;
  const id=a.getAttribute('href'), y=id==='#services'?servicesY():id==='#top'?0:$(id).getBoundingClientRect().top+scrollY;
  G.timeline({onComplete:()=>jumping=false})
   .fromTo('#m0 .g',{yPercent:IN},{yPercent:COVER,duration:.8,ease:'power2.in'})
   .add(()=>{scrollTo({top:y,behavior:'instant'});ScrollTrigger.update()})
   .to('#m0 .g',{yPercent:OUT,duration:1,ease:'power2.out'},'+=.05')
   .add(()=>{const t=id==='#services'?'.caps .cc':`${id} h2, ${id} .big`;
     if(id!=='#top'&&id!=='#services') G.fromTo(t,{opacity:0,y:24},{opacity:1,y:0,duration:.7,stagger:.15,ease:'power2.out',clearProps:'transform'})},'-=.35');
}));
}
