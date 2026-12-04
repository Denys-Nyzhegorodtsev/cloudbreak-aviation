/* Stepped mask used for page jumps (#m0): column widths and top offsets (%) from the mask artwork */
const COLS=[[0,10.25,0],[10.25,21.6,50],[31.85,15.75,10],[47.6,10.25,66],[57.85,10.25,38],[68.1,10.25,0],[78.35,21.65,50]];
$$('.mask').forEach(m=>m.innerHTML='<div class="g">'+COLS.map(([l,w,t])=>`<i style="left:${l}%;width:${w+.1}%;top:${t}%"></i>`).join('')+'</div>');
const IN=100, COVER=-70, OUT=-300; // yPercent of the column group
if(G) G.set('.mask .g',{y:0,yPercent:IN}); // replace the CSS translate so GSAP owns the transform
