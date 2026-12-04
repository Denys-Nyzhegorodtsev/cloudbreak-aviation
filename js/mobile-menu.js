/* Mobile menu: page blurs behind a full-screen panel; items come into focus one by one, and leave the same way */
const mnav=$('#mnav'), mItems=()=>$$('#mnav .ml, #mnav li, #mnav .mf');
let menuTl=null;
function openMenu(){
  hdr.classList.add('open'); menu.textContent='CLOSE'; menu.setAttribute('aria-expanded',true);
  mnav.classList.add('show'); document.body.style.overflow='hidden';
  if(!window.gsap||NOG){mnav.style.opacity=1;return}
  if(menuTl) menuTl.kill();
  menuTl=gsap.timeline()
   .to(mnav,{opacity:1,duration:.45,ease:'power2.out'},0)
   .fromTo(mItems(),{opacity:0,filter:'blur(12px)',y:6},{opacity:1,filter:'blur(0px)',y:0,duration:.6,ease:'power2.out',stagger:.07},.12);
}
function closeMenu(){
  if(!hdr.classList.contains('open')) return;
  hdr.classList.remove('open'); menu.textContent='MENU'; menu.setAttribute('aria-expanded',false); document.body.style.overflow='';
  if(!window.gsap||NOG){mnav.classList.remove('show');mnav.style.opacity=0;return}
  if(menuTl) menuTl.kill();
  menuTl=gsap.timeline({onComplete:()=>mnav.classList.remove('show')})
   .to(mItems().reverse(),{opacity:0,filter:'blur(10px)',duration:.35,ease:'power1.in',stagger:.04},0)
   .to(mnav,{opacity:0,duration:.4,ease:'power2.in'},.2);
}
menu.onclick=()=>hdr.classList.contains('open')?closeMenu():openMenu();
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
