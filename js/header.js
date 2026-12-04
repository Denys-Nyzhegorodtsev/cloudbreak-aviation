/* Transparent header: white text over the photos (hero, slider), dark text over ivory */
const hdr=$('#hdr'), menu=$('#menu');
let stageST=null; const stageTlP=()=>stageST&&stageST.animation?stageST.animation.progress():0;  // set by stage.js
function hdrTone(){
  const y=hdr.offsetHeight/2;
  let overHero=stageST?stageTlP()<.58:scrollY<innerHeight*.9;
  const m=$('#m1');
  if(overHero&&stageST&&m){ // while the mask fills, go dark once most columns already reach the header
    const cols=[...m.children], top=m.offsetHeight-hdr.offsetHeight;
    if(cols.length&&cols.filter(c=>c.offsetHeight>=top).length/cols.length>=.4) overHero=false; }
  const s=$('#insights'), r=s&&s.getBoundingClientRect(), overSlider=!!r&&r.top<=y&&r.bottom>y;
  hdr.classList.toggle('light',!(overHero||overSlider));
}
addEventListener('scroll',()=>hdrTone(),{passive:true});
hdrTone();
