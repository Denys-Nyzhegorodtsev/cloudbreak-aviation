if(!NOG){
// footer name: the footer sits at the very end of the page, so a scroll-scrubbed reveal could never finish —
// instead it plays once the footer comes into view: blur → sharp, faint → full, rising and settling into place
G.fromTo('#big',{filter:'blur(24px)',opacity:0,yPercent:18,scale:.96},
  {filter:'blur(0px)',opacity:1,yPercent:0,scale:1,duration:1.6,ease:'power3.out',
   scrollTrigger:{trigger:'footer',start:'top 80%',toggleActions:'play none none reverse'}});
}
