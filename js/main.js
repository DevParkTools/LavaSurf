'use strict';
const MORE={
upgrade(){
mtitle.textContent='⬆️ 강화 · 💰 '+prof.coins;
const g=grid('one');
for(const u of UPS){
const l=prof.up[u.k]||0,cost=Math.round(u.c*(1+l*.7)),full=l>=u.max;
g.appendChild(btn(u.i+' '+u.n+'  '+'●'.repeat(l)+'○'.repeat(u.max-l),'',!full&&prof.coins>=cost?()=>{prof.coins-=cost;prof.up[u.k]=l+1;persist();confetti(20);sfx('square',660,1320,.3,.2);page('upgrade');}:null,u.d+' · '+(full?'MAX':'💰 '+cost)));
}
},
album(){
mtitle.textContent='📒 스티커 '+Object.keys(prof.album).length+' / '+STICKERS.length;
const g=grid('four');
STICKERS.forEach((s,i)=>g.appendChild(btn(prof.album[i]?s:'❔','stk',null)));
const p=document.createElement('div');p.textContent='판이 끝나면 상자에서 나와요 · 한 줄 완성 💰500';mbody.appendChild(p);
},
records(){
mtitle.textContent='📊 내 기록';
const g=grid('one');
if(!prof.hist.length)g.appendChild(btn('아직 기록이 없어요','',null));
prof.hist.forEach((d,i)=>g.appendChild(btn(['🥇','🥈','🥉','4위','5위'][i]+'  '+d+'m','',null)));
const h=grid('two');
h.append(btn('판 수 '+prof.runs,'',null),btn('누적 '+(prof.st.total||0)+'m','',null),btn('아슬 '+(prof.st.near||0),'',null),btn('묘기 '+(prof.st.trick||0),'',null),btn('보스 '+(prof.st.boss||0),'',null),btn('상자 '+(prof.chestN||0),'',null));
}
};
addEventListener('keydown',e=>{
if(!V.pick)return;
const i=e.code==='Digit1'||e.code==='Numpad1'?0:e.code==='Digit2'||e.code==='Numpad2'?1:e.code==='Digit3'||e.code==='Numpad3'?2:-1;
if(i>=0)choose(i);
});
const full=$('full');
if(!document.documentElement.requestFullscreen)full.style.display='none';
full.onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();if(p)p.catch(()=>{});};
let lock=null;
function wake(){if(navigator.wakeLock&&!lock&&!document.hidden)navigator.wakeLock.request('screen').then(l=>{lock=l;l.addEventListener('release',()=>{lock=null;});},()=>{});}

Object.assign(PAGES,MORE);
syncOpts();
equip();
resize();
resetRun();
if(TEST){
window.__lava={wear(i,b){prof.eq.c=i;prof.eq.b=b;equip();},V,PERKS,applyPerk,openPick,startWhale,S,X,BS,hz,picks,ZONES,play,page,give,startBoss,opt,save,P,rocks,gems,ramps,camera,hero,
step(n,draw){for(let i=0;i<n;i++)frame(1/60);if(draw!==false)render();},
state(){return{mode:S.mode,x:S.x,dist:S.dist,fever:S.fever,air:S.air,tricks:S.tricks,paused:S.paused,cam,quality,w:canvas.width,h:canvas.height,parts:P.n};},
setQuality,screen(){hero.updateMatrixWorld();const v=hero.position.clone();v.y+=.8;v.project(camera);return{x:v.x,y:v.y};}
};
}else requestAnimationFrame(loop);
