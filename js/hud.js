'use strict';
const popEls=[];let popI=0,smashAt=0;
for(let i=0;i<6;i++){const d=document.createElement('div');d.className='pop';$('pops').appendChild(d);popEls.push(d);}
function pop(text,color){
if(S.demo)return;
if(text.indexOf('💥')===0||text.indexOf('아슬 +')===0){const n=performance.now();if(n-smashAt<900)return;smashAt=n;}
const d=popEls[popI++%6];d.textContent=text;d.style.color=color;d.style.top=(32+(popI%3)*6)+'%';d.classList.remove('go');void d.offsetWidth;d.classList.add('go');
}

const hud=$('hud'),elDist=$('dist'),elScore=$('score'),elGauge=$('gauge'),gaugeFill=elGauge.firstElementChild,elTrick=$('trick'),elCap=$('cap');
const show=id=>{for(const e of document.querySelectorAll('.ov'))e.classList.toggle('on',e.id===id);queueFit();};
const fitList=[...document.querySelectorAll('.ov')].map(o=>[o,o.querySelector('.box')]);
fitList.push([$('pick'),$('cards')]);
let fitId=0;
function queueFit(){if(!fitId)fitId=requestAnimationFrame(fitAll);}
function fits(o,b){if(b.id==='cards'){const a=o.firstElementChild.getBoundingClientRect(),c=b.getBoundingClientRect();return a.top>=0&&c.bottom<=innerHeight&&c.left>=0&&c.right<=innerWidth&&o.scrollHeight<=o.clientHeight+1;}const r=b.getBoundingClientRect();return r.height<=o.clientHeight-parseFloat(getComputedStyle(o).paddingTop)-parseFloat(getComputedStyle(o).paddingBottom)+.5&&o.scrollHeight<=o.clientHeight+1&&o.scrollWidth<=o.clientWidth+1;}
function fitAll(){
fitId=0;
for(const [o,b] of fitList){
if(!b||!o.classList.contains('on'))continue;
b.style.zoom='';
if(fits(o,b))continue;
let lo=.3,hi=parseFloat(getComputedStyle(b).zoom)||1;
for(let i=0;i<8;i++){const m=(lo+hi)/2;b.style.zoom=m;if(fits(o,b))lo=m;else hi=m;}
b.style.zoom=lo;o.scrollTop=0;
}
}
const fitWatch=new MutationObserver(queueFit);
for(const [o] of fitList)fitWatch.observe(o,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',queueFit);
document.addEventListener('load',queueFit,true);
