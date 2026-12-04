let heroOn=true;   // stage.js turns the renderer off once the hero is covered
if(!NOG){
/* ---------- flight illusion: still sky, endlessly new clouds ----------
   assets/images/sky.jpg is the sky only (clouds removed) and never moves. Clouds are drawn on a canvas from 8 pieces cut
   out of the photo. Every new cloud picks a random piece, size, depth, mirror and entry point,
   so the sky never repeats. */
const CLOUD_IMGS=[0,1,2,3,4,5,6,7].map(i=>{const im=new Image();im.src=`assets/images/clouds/c${i}.webp`;return im});
const cl=$('#cl'), cx=cl.getContext('2d');
let CW=0,CH=0,DPR=1;
const sizeCl=()=>{DPR=Math.min(devicePixelRatio||1,1.5);CW=cl.clientWidth;CH=cl.clientHeight;cl.width=CW*DPR|0;cl.height=CH*DPR|0};
sizeCl(); addEventListener('resize',sizeCl);
/* Clouds drift along the jet's axis, ANG degrees above horizontal (up-right, opposite the nose), in depth layers:
   far = small, slow, high, a little hazy; near = big, fast, low. A cloud is created only completely beyond
   the left/bottom edge and recycled only after it has completely left the frame, so no one sees it appear. */
const ANG=30, VX=Math.cos(ANG*Math.PI/180), VY=-Math.sin(ANG*Math.PI/180);
const N=18, rnd=(a,b)=>a+Math.random()*(b-a), ALL=[0,1,2,3,4,5,7], FAR_OK=[1,2,4,5];
const sm=(e0,e1,x)=>{const t=Math.min(1,Math.max(0,(x-e0)/(e1-e0)));return t*t*(3-2*t)};
function dims(c){const im=CLOUD_IMGS[c.i], w=CW*(.34+.6*c.z)*c.s; return [w, w*(im.naturalHeight||300)/(im.naturalWidth||600)]}
function spawn(c,anywhere){
  const z=Math.random(), pool=z<.55?FAR_OK:ALL; // pieces with dark mountain gaps only up close, never near the horizon
  Object.assign(c,{z,s:rnd(.8,1.25),i:pool[Math.random()*pool.length|0],f:Math.random()<.5});
  const [w,h]=dims(c);
  if(anywhere){c.x=rnd(-w/2,CW+w/2);c.y=rnd(CH*.35,CH+h*.3);return c}
  // enter through the left or the bottom edge, in proportion to how much of the flow crosses each,
  // always placed completely outside the frame
  if(Math.random()<CH*VX/(CH*VX+CW*-VY)){c.x=-w/2-20-rnd(0,CW*.1);c.y=rnd(CH*(.3+.3*z),CH+h*.4)}
  else{c.x=rnd(-w/2,CW*.85);c.y=CH+h/2+20+rnd(0,CH*.1)}
  return c;
}
const clouds=Array.from({length:N},()=>spawn({},true));
function drawClouds(dt){
  if(!CW) return;
  cx.setTransform(DPR,0,0,DPR,0,0); cx.clearRect(0,0,CW,CH);
  const yh=CH*.26;
  for(const c of clouds){
    const sp=CW*(.022+.085*c.z);                             // px per second, faster when nearer
    c.x+=VX*sp*dt; c.y+=VY*sp*dt;
    const [w,h]=dims(c);
    if(c.x-w/2>CW+10||c.y+h/2<0) spawn(c,false);             // gone from view → reborn off-screen
  }
  clouds.sort((p,q)=>p.z-q.z);                              // far first
  for(const c of clouds){
    const im=CLOUD_IMGS[c.i]; if(!im.complete||!im.naturalWidth) continue;
    const [w,h]=dims(c);
    if(c.x+w/2<0||c.x-w/2>CW||c.y-h/2>CH||c.y+h/2<0) continue;
    // far clouds are a little hazier; clouds that climb toward the horizon dissolve into the haze
    cx.globalAlpha=(.9+.1*c.z)*sm(yh,yh+CH*.16,c.y);
    if(c.f){cx.save();cx.translate(c.x,c.y);cx.scale(-1,1);cx.drawImage(im,-w/2,-h/2,w,h);cx.restore()}
    else cx.drawImage(im,c.x-w/2,c.y-h/2,w,h);
  }
  cx.globalAlpha=1;
}
G.ticker.add((t,dms)=>{if(heroOn) drawClouds(Math.min(dms,50)/1000)});
}
