'use strict';
const menu=$('menu'),mtitle=$('mtitle'),mbody=$('mbody');
function btn(label,cls,fn,sub){
const b=document.createElement('button');if(cls)b.className=cls;
const t=document.createElement('span');t.textContent=label;b.appendChild(t);
if(sub){const s=document.createElement('small');s.textContent=sub;b.appendChild(s);}
if(fn)b.onclick=fn;else b.disabled=true;
return b;
}
function grid(cls){const d=document.createElement('div');d.className='grid '+cls;mbody.appendChild(d);return d;}
let tab='c',ctab='z';
const PAGES={
lobby(){
mtitle.textContent='💰 '+prof.coins+' · 🏁 '+prof.best+'m';
const g=grid('two');
g.append(btn('♾️ 무한 서핑','big',()=>play('endless'),'국물 8종 · 보스'),btn('🗺️ 스테이지','big',()=>page('stages'),'⭐ '+stat('stars')+' / 120'),btn('👹 보스 러시','big',()=>play('rush'),'8연속 보스전'),btn('📅 오늘의 도전','big',()=>play('daily'),prof.daily===String(today())?'오늘 최고 '+prof.dbest+'m':'매일 새 코스'),btn('🛒 상점','',()=>page('shop'),'캐릭터·보드·꼬리'),btn('🎯 미션','',()=>page('missions'),prof.got.length+' / '+MISSIONS.length),btn('🏅 업적','',()=>page('awards')),btn('📖 도감','',()=>page('codex')));
lobbyExtra();
},
stages(){
mtitle.textContent='🗺️ 스테이지 ⭐ '+stat('stars');
for(let z=0;z<8;z++){
const g=grid('six'),h=document.createElement('i');h.textContent=ZONES[z].i;g.appendChild(h);
for(let k=0;k<5;k++){const n=z*5+k,open=n===0||prof.stars[n-1]>0;g.appendChild(btn(k===4?'👹':String(n+1),'',open?()=>{X.stage=n;play('stage');}:null,open?'⭐'.repeat(prof.stars[n]||0)||'·':'🔒'));}
}
},
shop(){
mtitle.textContent='🛒 💰 '+prof.coins;
const t=grid('three');
for(const [k,n] of [['c','🧀 치즈'],['b','🍢 보드'],['t','🔥 꼬리']])t.appendChild(btn(n,tab===k?'sel':'',()=>{tab=k;page('shop');}));
const g=grid('three');
SHOP[tab].forEach((it,i)=>{
const own=prof.own[tab].indexOf(i)>=0,on=prof.eq[tab]===i;
g.appendChild(btn(it.i+' '+it.n,on?'sel':'',own||prof.coins>=it.cost?()=>{if(!own){prof.coins-=it.cost;prof.own[tab].push(i);sfx('square',660,1320,.3,.2);}prof.eq[tab]=i;equip();persist();page('shop');}:null,(it.p?it.p+' · ':'')+(on?'✅ 사용 중':own?'보유':'💰 '+it.cost)));
});
},
missions(){
mtitle.textContent='🎯 미션 '+prof.got.length+' / '+MISSIONS.length;
const g=grid('one');
for(const i of openMissions()){const m=MISSIONS[i];g.appendChild(btn(m.n,'',null,Math.min(mval(m),m.v)+' / '+m.v+' · 💰 '+m.r));}
if(!g.children.length)g.appendChild(btn('🎉 모든 미션 완료','',null));
},
awards(){
let have=0;const g=grid('two');
for(const a of AT){const v=stat(a[0]),lv=a[2].filter(x=>v>=x).length;have+=lv;g.appendChild(btn((lv?'🏅'.repeat(lv):'▫️')+' ','',null,a[1]+' '+v+(lv<5?' / '+a[2][lv]:' MAX')));}
mtitle.textContent='🏅 업적 '+have+' / 40';
},
codex(){
mtitle.textContent='📖 도감';
const t=grid('three');
for(const [k,n] of [['z','🍲 국물·보스'],['h','🥚 장애물·아이템'],['t','🌀 묘기']])t.appendChild(btn(n,ctab===k?'sel':'',()=>{ctab=k;page('codex');}));
let g;
if(ctab==='z'){
g=grid('two');
ZONES.forEach((z,i)=>g.appendChild(btn(z.i+' '+z.n,'',null,'스테이지 '+(i*5+1)+'~'+(i*5+5))));
g=grid('two');
BOSSES.forEach((b,i)=>g.appendChild(btn(prof.seen['boss'+i]?b.i+' '+b.n:'❓ ???','',null,'체력 '+b.hp)));
}else if(ctab==='h'){
g=grid('three');
for(const k in HZ)g.appendChild(btn(prof.seen[k]?HZ[k].i+' '+HZ[k].name:'❓','',null));
for(const k in ITEMS)g.appendChild(btn(ITEMS[k].i+' '+ITEMS[k].n,'',null));
}else{
g=grid('two');
TRICKS.forEach(t=>g.appendChild(btn('🌀 '+t,'',null)));
}
}
};
let pageNow='lobby';
function page(name){
pageNow=name;mbody.textContent='';PAGES[name]();show('menu');
}
function play(kind){X.kind=kind;initAudio();startRun();}
function toLobby(){
S.mode='title';S.demo=true;S.auto=false;X.kind='endless';resetRun();hud.classList.remove('on');elCap.style.opacity=0;syncAuto();
if(S.slot>=0){useProfile(S.slot);page('lobby');}else show('title');
}
$('mback').onclick=()=>{if(pageNow==='lobby')show('title');else page('lobby');};
$('next').onclick=()=>{X.stage++;play('stage');};
