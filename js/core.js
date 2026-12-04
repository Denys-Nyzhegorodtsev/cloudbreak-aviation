/* Core helpers shared by every module. Modules are classic scripts loaded in order, so top-level
   const/let declarations here are visible to the files that follow. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement, G=window.gsap;
if(!G||!window.ScrollTrigger) root.classList.add('nog');   // no GSAP → static, fully readable page
const NOG=root.classList.contains('nog');                    // also set for prefers-reduced-motion
const rng=seed=>()=>((seed=(seed*16807)%2147483647)-1)/2147483646;  // small seeded random
if(!NOG) G.registerPlugin(ScrollTrigger);
