// summary.csv, grouped by beta in uniform / hub / leaf order, converted to percent.
(()=>{
const trials=[[0.03, 0.8072, 0.3163], [0.03, 3.0515, 0.5786], [0.03, 0.5796, 0.2566], [0.04, 1.3789, 1.9174], [0.04, 4.5231, 2.5968], [0.04, 1.0968, 1.6812], [0.06, 2.7059, 6.7261], [0.06, 7.5634, 7.0369], [0.06, 2.2779, 6.3473], [0.1, 7.2244, 17.7293], [0.1, 14.6888, 17.7319], [0.1, 6.3552, 17.7293], [0.2, 23.1479, 41.5983], [0.2, 31.5359, 41.5923], [0.2, 21.2929, 41.6005]];
// Original order snapshot, before local changes, in cents.
const week=[[11,19110],[16,27360],[13,21300],[21,34420],[18,30150],[24,40200],[19,32740]];
const q=s=>document.querySelector(s), reduce=matchMedia('(prefers-reduced-motion: reduce)');
const range=q('#beta'), switches=[...document.querySelectorAll('.switches button')];
let stage=0;
q('#rates').innerHTML=['联系最多','随机选取','联系最少'].map(s=>'<div>'+s+'<i></i><b></b></div>').join('');
function update(){
 const index=Number(range.value)*3, prob=trials[index][0].toFixed(2);
 range.setAttribute('aria-valuetext',prob);
 q('.beta output').textContent=prob;
 switches.forEach((el,k)=>el.setAttribute('aria-pressed',k===stage));
 [1,0,2].forEach((offset,i)=>{
  const row=q('#rates').children[i], v=trials[index+offset][stage+1];
  row.querySelector('i').style.setProperty('--amount',v/45);
  row.querySelector('b').textContent=v.toFixed(2)+'%';
 });
}
switches.forEach((el,k)=>el.onclick=()=>{stage=k;update();spin()});
range.oninput=()=>{update();spin()};
update();
const format=n=>new Intl.NumberFormat('zh-CN',{style:'currency',currency:'CNY'}).format(n/100);
const total=week.reduce((s,r)=>s+r[1],0);
q('#gmv').textContent=format(total);
q('#ordercount').textContent=week.reduce((s,r)=>s+r[0],0)+' 笔';
q('#weeks').innerHTML=week.map(([count,n],i)=>'<button aria-label="5月'+(14+i)+'日，'+count+'笔，'+format(n)+'" aria-pressed="'+(i===5)+'" style="--height:'+n/402+'%;--lag:'+i*55+'ms"><span>'+format(n)+'</span><i></i>'+(i+14)+'日</button>').join('');
const bars=[...q('#weeks').children];
bars.forEach(el=>el.onclick=()=>bars.forEach(b=>b.setAttribute('aria-pressed',b===el)));
// A small projected network illustration. Only the bars represent measured values.
const canvas=q('#sphere'),ctx=canvas.getContext('2d');
const points=Array.from({length:164},(_,i)=>{
 const y=1-(i+.5)/82,r=Math.sqrt(1-y*y);
 return [r*Math.cos(i*2.4),y,r*Math.sin(i*2.4)]
});
const edges=[];
points.forEach(([x,y,z],i)=>points.slice(0,i).forEach(([u,v,w],j)=>{
 if((x-u)**2+(y-v)**2+(z-w)**2<.137)edges.push([i,j]);
}));
function draw(angle){
 ctx.clearRect(0,0,760,470);
 const pos=points.map(([x,y,z])=>{
  const a=x*Math.cos(angle)+z*Math.sin(angle),b=z*Math.cos(angle)-x*Math.sin(angle);
  return [380+194*a,235+194*(y*.92+b*.392),(.92*b-.392*y+1)/2];
 });
 ctx.strokeStyle='#75bcff';ctx.lineWidth=1.3;
 for(const [i,j] of edges){
  const [x,y,w]=pos[i];ctx.globalAlpha=.06+w*w*.55;
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(pos[j][0],pos[j][1]);ctx.stroke();
 }
 pos.forEach(([x,y,w],i)=>{
  ctx.globalAlpha=.22+w*.78;ctx.fillStyle=i%7?'#bcdeff':'#66ffed';
  ctx.beginPath();ctx.arc(x,y,(i%7?3:6)*(.45+w),0,Math.PI*2);ctx.fill();
 });
}
let frame,angle=.5;
function spin(){
 cancelAnimationFrame(frame);
 if(reduce.matches)return draw(angle);
 const start=performance.now(),a=angle;
 function step(t){
  const k=Math.min(1,(t-start)/2200);
  angle=a+1.5*(1-(1-k)**3);draw(angle);
  if(k<1&&!reduce.matches&&!q('#home').hidden)frame=requestAnimationFrame(step);
 }
 frame=requestAnimationFrame(step);
}
draw(angle);
const reveal=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{
 if(!isIntersecting)return;
 target.classList.add('shown');
 if(target.classList.contains('lab')){
  spin();
  if(!reduce.matches){
   const t0=performance.now();
   function tick(t){
    const k=Math.min(1,(t-t0)/850);
    q('#gmv').textContent=format(Math.round(total*(1-(1-k)**4)));
    if(k<1)requestAnimationFrame(tick);
   }
   requestAnimationFrame(tick)
  }
 }
 reveal.unobserve(target);
}),{threshold:.08});
document.querySelectorAll('.pop').forEach(el=>reveal.observe(el));
const photo=q('.scene img');
photo.addEventListener('load',()=>{
 if(!reduce.matches)photo.animate([{transform:'scale(1.065)'},{transform:'scale(1)'}],{duration:1200,easing:'cubic-bezier(.2,.72,.3,1)'});
});
})();
