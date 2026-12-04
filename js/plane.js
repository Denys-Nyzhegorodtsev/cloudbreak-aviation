if(!NOG){
/* ---------- plane: holds position, rides the air ---------- */
/* smooth, calm flight: slow banking, a gentle rise and fall, and a long glide forward along the heading
   and back — long periods on different lengths, no jitter */
G.to('.pi',{rotation:-1.5,duration:6.5,ease:'sine.inOut',yoyo:true,repeat:-1,delay:.4});
G.to('.pi',{y:-12,duration:4.8,ease:'sine.inOut',yoyo:true,repeat:-1});
G.to('.pi',{x:-26,yPercent:3.5,scale:1.02,duration:7.5,ease:'sine.inOut',yoyo:true,repeat:-1,delay:1});
const qx=G.quickTo('.plane','x',{duration:1.4,ease:'power3'}), qy=G.quickTo('.plane','y',{duration:1.4,ease:'power3'});
addEventListener('pointermove',e=>{qx((e.clientX/innerWidth-.5)*-28);qy((e.clientY/innerHeight-.5)*-18)});
}
