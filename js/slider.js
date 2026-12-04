/* ---------- slider ----------
   Change: the photo shrinks into a card, the cards slide sideways, the new card grows back to full screen
   (CoMinVi style). Auto-advance every 6000 ms; the ticks fill as that time runs out.
   Quote words leave upward and the new quote rises in word by word. */
const slides=[
 {img:'assets/images/peaks.jpg',q:'It is possible to fly without motors, but not without knowledge and skill.',a:'Wilbur Wright'},
 {img:'assets/images/clouds.jpg',q:'The airplane has unveiled for us the true face of the earth.',a:'Antoine de Saint-Exupéry'}];
const TICKS=slides.length, HOLD=6;   // one tick per slide; the active slide's tick is tall
$('#track').innerHTML=slides.map((s,i)=>`<div class="sl${i===0?' on':i===1?' under':''}"><div class="im" style="background-image:url(${s.img})"></div></div>`).join('');
$('#ticks').innerHTML='<i></i>'.repeat(TICKS);
const sls=$$('#track .sl'), ticks=$$('#ticks i');
let cur=0, timer, busy=false;
const words=t=>t.split(' ').map(w=>`<span class="w"><span>${w}</span></span>`).join(' ');
const setTicks=()=>{}; // ticks show position, not time
const setPos=i=>{ticks.forEach((t,k)=>t.classList.toggle('on',k===i));$('#prev').disabled=i===0};
function setText(s){$('#qt').innerHTML=words(`“${s.q}”`);$('#qa').innerHTML=`<span>${s.a}</span>`}
function runTimer(){
  if(timer) timer.kill(); setTicks(0);
  if(!G) return;
  const p={v:0};
  timer=G.to(p,{v:1,duration:HOLD,ease:'none',onComplete:()=>go(1)}); // exactly 6000 ms
}
function textIn(){ if(G&&!NOG){G.fromTo('#qt .w>span',{yPercent:110},{yPercent:0,duration:.8,ease:'power3.out',stagger:.045});
  G.fromTo('#qa span',{yPercent:110},{yPercent:0,duration:.7,ease:'power3.out',delay:.25})}}
function go(dir){
  if(busy) return; if(dir<0&&cur===0) return; busy=true;
  const n=(cur+dir+slides.length)%slides.length, a=sls[cur], b=sls[n];
  if(timer) timer.kill();
  if(!G||NOG){a.classList.remove('on');b.classList.add('on');cur=n;setPos(n);setText(slides[n]);busy=false;runTimer();return}
  // Deck with zoom (CoMinVi feel): the next slide lies full-screen under the active one.
  // 1) both shrink together into a card  2) the top card flies off-screen and uncovers the one below
  // 3) the uncovered card grows back to full screen. The slide underneath never slides or fades in.
  const W=$('#insights').clientWidth, S=.82, out=-(W*(1+S)/2+80)*dir, ov='#insights .lbl, #insights .ctl, #insights .shade';
  sls.forEach(x=>{if(x!==a&&x!==b)x.classList.remove('under')});
  b.classList.add('under');                      // hidden under the active slide, so this is invisible
  G.timeline({onComplete:()=>{
      a.classList.remove('on'); b.classList.replace('under','on'); G.set([a,b],{clearProps:'transform'});
      const nx=sls[(n+1)%slides.length]; if(nx!==b) nx.classList.add('under');   // queue the following slide
      busy=false; runTimer()}})
   .to('#qt .w>span',{yPercent:-110,duration:.45,ease:'power2.in',stagger:.012},0)
   .to('#qa span',{yPercent:-110,duration:.4,ease:'power2.in'},0)
   .to(ov,{opacity:0,duration:.4,ease:'sine.inOut'},.05)
   .add(()=>setTicks(0),.45)
   .to([a,b],{scale:S,duration:.7,ease:'power2.inOut'},0)
   .to(a,{x:out,duration:1,ease:'power3.inOut'},.6)
   .to(b,{scale:1,duration:.75,ease:'power2.inOut'},1.35)
   .add(()=>{cur=n;setPos(n);setText(slides[n]);textIn()},1.75)
   .to(ov,{opacity:1,duration:.55,ease:'sine.inOut'},1.8);
}
$('#prev').onclick=()=>go(-1); $('#next').onclick=()=>go(1);
$('#insights').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
setText(slides[0]); setPos(0);
const startSlider=()=>{textIn();runTimer()};
if(!NOG) ScrollTrigger.create({trigger:'#insights',start:'top 60%',once:true,onEnter:startSlider});
