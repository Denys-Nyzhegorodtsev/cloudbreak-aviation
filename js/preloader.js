if(!NOG){
/* ---------- preloader ---------- */
const intro=G.timeline({paused:true})
 .from('.hero h1 .ln span',{yPercent:110,duration:1.1,ease:'power4.out',stagger:.12},.2)
 .from('.plane',{xPercent:42,yPercent:-40,opacity:0,duration:2.2,ease:'power3.out'},0)
 .from('#hdr, .hero .desc',{opacity:0,y:-10,duration:.8,stagger:.15},.5);
const wide=innerWidth>700, lt=G.timeline();
if(wide){
  const shift=$('#lm').offsetWidth/2+28;
  lt.to('#ll,#lr',{opacity:1,filter:'blur(8px)',duration:.9,ease:'power2.out'})
    .to('#ll',{x:-shift,filter:'blur(0px)',duration:1.1,ease:'power3.inOut'},'+=.15')
    .to('#lr',{x:shift,filter:'blur(0px)',duration:1.1,ease:'power3.inOut'},'<')
    .to('#lm',{opacity:1,duration:.8,ease:'power1.out'},'-=.7');
} else lt.to('#ll,#lr',{opacity:1,filter:'blur(0px)',duration:1.4,ease:'power2.out'});
lt.add(()=>{G.set('#m0 .g',{yPercent:COVER});$('#loader').style.display='none';intro.play()},'+=.7')
  .to('#m0 .g',{yPercent:OUT,duration:1.3,ease:'power2.inOut'});
}
