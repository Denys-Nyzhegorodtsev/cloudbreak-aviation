/* ---------- far sky: slow drift with an invisible loop ----------
   The sky plate (no clouds) glides very slowly along the jet's axis, the same direction as the clouds but
   much slower, so it reads as the far background. Two copies take turns: while one is near the end of its
   long pass, the other — mirrored, so it never looks like the same picture — fades in from the start.
   The cross-fade is long and the motion tiny, so neither a seam nor a repeat is visible. */
if(!NOG){
  const sky=$('#sky');
  sky.innerHTML='<i class="skyl"></i><i class="skyl flip"></i>';
  const SKY_ANG=30, PASS=70, FADE=14;          // degrees, seconds per pass, seconds of cross-fade
  const SX=Math.cos(SKY_ANG*Math.PI/180), SY=Math.sin(SKY_ANG*Math.PI/180);
  let tls=[];
  function buildSky(){
    tls.forEach(t=>t.kill()); tls=[];
    const vw=sky.clientWidth, vh=sky.clientHeight, mx=Math.round(vw*.14), my=Math.round(mx*SY/SX), ar=16/9;
    let w=vw+mx, h=vh+my; if(w/h<ar) w=Math.ceil(h*ar); else h=Math.ceil(w/ar);
    $$('#sky .skyl').forEach((el,i)=>{
      Object.assign(el.style,{width:w+'px',height:h+'px',top:(vh-h)+'px'});  // anchored bottom-left
      const t=G.timeline({repeat:-1,repeatDelay:PASS-2*FADE,delay:i*(PASS-FADE)})
        .fromTo(el,{x:-(w-vw),y:0},{x:-(w-vw)+mx,y:-my,duration:PASS,ease:'none'},0)
        .fromTo(el,{opacity:i?0:1},{opacity:1,duration:FADE,ease:'sine.inOut'},0)
        .to(el,{opacity:0,duration:FADE,ease:'sine.inOut'},PASS-FADE);
      if(i===0) t.progress(.02);               // the first copy is already in view on load
      tls.push(t);
    });
  }
  buildSky();
  addEventListener('resize',()=>{clearTimeout(buildSky.t);buildSky.t=setTimeout(buildSky,300)});
}
