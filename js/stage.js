let servicesY=()=>0;   // scroll position where Services is fully revealed (used by nav.js)
if(!NOG){
/* ---------- stage scroll: hero → stepped ivory mask → capabilities (ZRK style) ----------
   Stage 1 hero visible, no mask · Stage 2 uneven page-coloured columns grow up from the bottom, each on its
   own schedule and in hard steps, until the screen is covered · Stage 3 the columns keep rushing upward out of
   the frame, dissolving · Stage 4 the Services content cascades in. Tied to scroll, so it also plays in reverse. */
const MCOLS=[9,13,7,11,8,12,10,9,11,10], STEPS=10, r1=rng(23);
$('#m1').innerHTML=MCOLS.map(w=>`<b style="flex:${w} 0 0;height:0%"></b>`).join('');
const stageTl=G.timeline({onUpdate:()=>{hdrTone();heroOn=stageTl.progress()<.6},scrollTrigger:{trigger:'.stage-wrap',start:'top top',end:'bottom bottom',scrub:.6}})
 // the title and the text block stay fully visible until the stepped mask covers them — only a gentle parallax
 .to('.hero h1',{y:-24,duration:6,ease:'none'},0)
 .to('.hero .desc',{y:-16,duration:6,ease:'none'},0)
 .to('.plane img',{xPercent:-10,yPercent:9,duration:6,ease:'none'},0);
$$('#m1 b').forEach(col=>{
  const start=2.4+r1()*1.4, dur=1.6+r1()*1.2;          // fill window ≈ 2.4 → 6.4
  stageTl.fromTo(col,{height:'0%'},{height:'100%',duration:Math.min(dur,6.4-start),ease:'none',
    modifiers:{height:v=>Math.round(parseFloat(v)/100*STEPS)/STEPS*100+'%'}},start); // hard steps
});
// Stage 3 — the blocks don't stop: under the full cover the hero is swapped for the (still empty) Services
// background, then every column keeps rushing upward out of the frame, each on its own schedule, in hard
// steps and dissolving as it goes, leaving a perfectly clean ivory screen.
stageTl.set('.hero',{autoAlpha:0},6.45).set('.caps',{autoAlpha:1},6.45);
const r2=rng(41);
$$('#m1 b').forEach(col=>{
  const start=6.5+r2()*.9, dur=.9+r2()*.6;            // exit window ≈ 6.5 → 8.0
  stageTl.fromTo(col,{yPercent:0},{yPercent:-100,duration:dur,ease:'power2.in',
    modifiers:{yPercent:v=>Math.round(v/100*STEPS)/STEPS*100}},start)
   .to(col,{opacity:0,duration:dur*.6,ease:'none'},start+dur*.4);
});
// Stage 4 — only once the last block has gone does the next section's content cascade in
stageTl
 .set('#m1',{autoAlpha:0},8.05)
 .fromTo('.caps .cc',{opacity:0,y:14},{opacity:1,y:0,duration:.9,stagger:.25,ease:'power1.out'},8.15)
 .to({},{duration:.6},10.35);   // short hold so the section rests fully revealed before the page scrolls on
stageST=stageTl.scrollTrigger; hdrTone();
servicesY=()=>{const s=stageTl.scrollTrigger;return s.start+(s.end-s.start)*.995};
}
