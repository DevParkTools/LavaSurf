'use strict';
const CHEST=[[.0,'🪙','동전',40,'#d8c0a0'],[.55,'💰','동전 자루',120,'#8ff0ff'],[.83,'💎','보석 상자',400,'#d6a8ff'],[.965,'👑','대박!!',1500,'#ffe23d']];
let pend=null;
function rollChest(){
prof.chestN=(prof.chestN||0)+1;
let r=Math.random();if(prof.chestN%8===0)r=Math.max(r,.86);if(prof.chestN===1)r=Math.max(r,.86);
let c=CHEST[0];for(const x of CHEST)if(r>=x[0])c=x;
const miss=[];for(let i=0;i<STICKERS.length;i++)if(!prof.album[i])miss.push(i);
let st=-1,bonus=0;
if(miss.length&&Math.random()<.7){st=miss[Math.random()*miss.length|0];prof.album[st]=1;const row=st/4|0;if([0,1,2,3].every(k=>prof.album[row*4+k]))bonus=500;}
prof.coins+=c[3]+bonus;persist();
return{c,st,bonus};
}
function openChest(){
if(!pend||pend.busy)return;
pend.busy=true;
const res=rollChest(),el=$('chest'),face=el.firstElementChild,text=el.lastElementChild;
let n=0;el.classList.add('spin');
const tick=()=>{
if(n<13){face.textContent=CHEST[n%4][1];sfx('square',400+n*50,420+n*50,.05,.12);n++;setTimeout(tick,50+n*9);return;}
el.classList.remove('spin');face.textContent=res.c[1];replay(face);
text.textContent=res.c[2]+' +'+res.c[3]+(res.st>=0?' · 새 스티커 '+STICKERS[res.st]:'')+(res.bonus?' · 줄 완성 +500':'');text.style.color=res.c[4];
confetti(res.c[3]>=400?70:25);
for(let i=0;i<5;i++)sfx('square',440*Math.pow(1.26,i),440*Math.pow(1.26,i),.25,.15,i*.07);
el.disabled=true;updateGoal();
};
tick();
}
const needXp=l=>100+l*140;
function updateGoal(){
if(S.slot<0){$('goal').textContent='';return;}
let item=null,cost=1e9;
for(const k of['c','b','t'])SHOP[k].forEach((it,i)=>{if(prof.own[k].indexOf(i)<0&&it.cost<cost){cost=it.cost;item=it;}});
const d=Math.floor(S.dist);
$('goal').textContent=item?(prof.coins>=cost?'🛒 지금 살 수 있어요: '+item.i+' '+item.n:'🎯 '+item.i+' '+item.n+'까지 💰'+(cost-prof.coins)):(prof.best>d?'🎯 최고 기록까지 '+(prof.best-d)+'m':'👑 모두 모았어요');
}
function vResult(d){
const real=S.slot>=0&&!S.auto&&!S.tainted;
$('reward').style.display=real?'':'none';
pend=null;
if(!real)return;
const gain=Math.floor(d/4+X.coins*2+V.max*3);
const before=prof.xp/needXp(prof.lv);
prof.xp+=gain;
let ups=0,pay=0;
while(prof.xp>=needXp(prof.lv)){prof.xp-=needXp(prof.lv);prof.lv++;ups++;pay+=prof.lv*40;}
prof.coins+=pay;
prof.hist.push(d);prof.hist.sort((a,b)=>b-a);if(prof.hist.length>5)prof.hist.length=5;
persist();
$('lvtext').textContent='Lv.'+prof.lv+' · +'+gain+' XP · 🔥 최대 콤보 '+V.max+(ups?' · 🎉 레벨업 +💰'+pay:'');
const bar=$('xp').firstElementChild;
bar.style.transition='none';bar.style.transform='scaleX('+(ups?0:before)+')';void bar.offsetWidth;bar.style.transition='transform 1s ease-out';bar.style.transform='scaleX('+prof.xp/needXp(prof.lv)+')';
if(ups||S.newBest)confetti(S.newBest?60:35);
const el=$('chest'),ok=d>=60;
el.style.display=ok?'':'none';el.disabled=false;el.classList.remove('spin');
el.firstElementChild.textContent='🎁';el.lastElementChild.textContent='눌러서 상자 열기';el.lastElementChild.style.color='#fff';
if(ok)pend={busy:false};
updateGoal();
}
$('chest').onclick=openChest;

const ATT=[60,100,150,200,300,450,1000];
const dayNo=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);
function claimDaily(){
const t=dayNo();if(prof.att.last===t)return;
prof.att.n=prof.att.last===t-1?prof.att.n+1:1;prof.att.last=t;
const c=ATT[(prof.att.n-1)%7];prof.coins+=c;persist();
confetti(45);for(let i=0;i<4;i++)sfx('square',523*Math.pow(1.26,i),523*Math.pow(1.26,i),.25,.15,i*.08);
page('lobby');
}
function lobbyExtra(){
const t=dayNo(),ready=prof.att.last!==t,day=ready?(prof.att.last===t-1?prof.att.n:0):prof.att.n-1;
const top=document.createElement('div');top.className='lvrow';
const s=document.createElement('span');s.textContent='Lv.'+prof.lv;const bar=document.createElement('div');bar.className='xpbar';const f=document.createElement('i');f.style.transform='scaleX('+prof.xp/needXp(prof.lv)+')';bar.appendChild(f);top.append(s,bar);
mbody.prepend(top);
const a=btn(ready?'📆 출석 '+(day%7+1)+'일차 받기':'📆 출석 '+(day%7+1)+'일차 완료','daily'+(ready?' ready':''),ready?claimDaily:null,ready?'💰 '+ATT[day%7]:'내일 💰 '+ATT[(day+1)%7]);
top.after(a);
const g=grid('three');
g.append(btn('⬆️ 강화','',()=>page('upgrade')),btn('📒 앨범','',()=>page('album'),Object.keys(prof.album).length+' / '+STICKERS.length),btn('📊 내 기록','',()=>page('records')));
}
