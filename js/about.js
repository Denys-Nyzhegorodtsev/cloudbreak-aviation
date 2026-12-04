/* ---------- About heading: split into letters ---------- */
const h2=$('#h2'); h2.setAttribute('aria-label',h2.textContent);
h2.innerHTML=h2.textContent.split(' ').map(w=>`<span class="wd" aria-hidden="true">${[...w].map(c=>`<span class="ch">${c}</span>`).join('')}</span>`).join(' ');

if(!NOG){
// CoMinVi-style fill: all lines fill left→right together behind a slanted front; a letter's start depends on
// its x and y position, and each letter fades over a wide window so the edge is a soft gradient.
let h2Tl;
function buildH2(){
  if(h2Tl){h2Tl.scrollTrigger.kill();h2Tl.kill()}
  const chars=$$('#h2 .ch'), box=$('#h2').closest('h2').getBoundingClientRect(), W=box.width||1, SPREAD=.72, FADE=.28;
  h2Tl=G.timeline({scrollTrigger:{trigger:'#h2',start:'top 82%',end:'bottom 38%',scrub:.5}});
  // the front is a slanted line (bottom-left → top-right): lower lines start later, by SLANT px of x per px of y
  const SLANT=3.4, H=box.height||1, SPAN=W+H*SLANT;
  chars.forEach(c=>{const r=c.getBoundingClientRect(), x=r.left-box.left, y=r.top+r.height/2-box.top;
    h2Tl.fromTo(c,{color:'#cfc7bd'},{color:'#2b211b',duration:FADE,ease:'none'},Math.max(0,Math.min(1,(x+y*SLANT)/SPAN))*SPREAD)});
}
document.fonts.ready.then(buildH2);
addEventListener('resize',()=>{clearTimeout(buildH2.t);buildH2.t=setTimeout(()=>{buildH2();ScrollTrigger.refresh()},250)});
}
