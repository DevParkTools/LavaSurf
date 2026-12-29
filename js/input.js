'use strict';
const touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
if(touch)document.body.classList.add('touch');
const keys={l:false,r:false};
const drag={id:-1,x:0,base:0,moved:0,t:0};
const joy={id:-1,v:0},joyEl=$('joy'),knob=joyEl.firstElementChild;
function joyReset(){joy.id=-1;joy.v=0;knob.style.transform='';}
function joyMove(e){const r=joyEl.getBoundingClientRect();const v=clamp((e.clientX-r.left-r.width/2)/40,-1,1);joy.v=Math.abs(v)<.12?0:v;knob.style.transform='translateX('+v*38+'px)';}
joyEl.addEventListener('pointerdown',e=>{e.preventDefault();initAudio();joy.id=e.pointerId;joyEl.setPointerCapture(e.pointerId);S.tx=S.x;joyMove(e);});
joyEl.addEventListener('pointermove',e=>{if(e.pointerId===joy.id)joyMove(e);});
for(const n of['pointerup','pointercancel','lostpointercapture'])joyEl.addEventListener(n,e=>{if(e.pointerId===joy.id){joyReset();S.tx=S.x;}});
elTrick.addEventListener('pointerdown',e=>{e.preventDefault();initAudio();trick();});
let lastTap=0,holdTimer=0;
canvas.addEventListener('pointerdown',e=>{
e.preventDefault();initAudio();
if(cam&&e.clientY-stage.offsetTop<ch*.12){
const n=performance.now();
if(n-lastTap<320){lastTap=0;setCam((cam+1)%3);return;}
lastTap=n;
}
if(S.mode==='dead'&&S.dead<.5&&!X.cleared){record();startRun();return;}
if(S.mode!=='play'||S.paused)return;
if(drag.id!==-1){trick();return;}
drag.id=e.pointerId;drag.x=e.clientX;drag.base=S.x;drag.moved=0;drag.t=performance.now();
try{canvas.setPointerCapture(e.pointerId);}catch(err){}
});
canvas.addEventListener('pointermove',e=>{
if(e.pointerId!==drag.id||S.auto)return;
const unit=Math.min(cw,ch*.75);
const d=e.clientX-drag.x;
drag.moved=Math.max(drag.moved,Math.abs(d));
S.tx=clamp(drag.base+d/unit*15,-5.6,5.6);
if(Math.abs(drag.base+d/unit*15)>5.6){drag.x=e.clientX;drag.base=S.tx;}
});
for(const n of['pointerup','pointercancel'])canvas.addEventListener(n,e=>{
if(e.pointerId!==drag.id)return;
drag.id=-1;
if(n==='pointerup'&&drag.moved<12&&performance.now()-drag.t<260)trick();
});
addEventListener('keydown',e=>{
const c=e.code;
if(c==='Enter'&&e.target.tagName==='BUTTON')return;
if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(c))e.preventDefault();
initAudio();
if(c==='ArrowLeft'||c==='KeyA'){if(!keys.l&&S.mode==='play')S.tx=S.x;keys.l=true;}
else if(c==='ArrowRight'||c==='KeyD'){if(!keys.r&&S.mode==='play')S.tx=S.x;keys.r=true;}
else if(e.repeat)return;
else if(c==='Space'||c==='ArrowUp'||c==='KeyW'||c==='Enter'){
if(S.mode==='play')trick();
else if(S.mode==='over'&&!cam)startRun();
else if(S.mode==='title'&&$('title').classList.contains('on'))openSlots();
else if(menu.classList.contains('on')&&pageNow==='lobby')play('endless');
}
else if(c==='KeyR'&&!MP.on){V.pick=false;elPick.classList.remove('on');if(S.mode==='over'||S.mode==='play'||S.mode==='dead'){if(S.mode==='dead')record();S.paused=false;startRun();}}
else if(c==='Escape'){if(cam)setCam(0);else if($('opts').classList.contains('on'))closeOpts();else openOpts();}
else if(c==='KeyC')setCam((cam+1)%3);
});
addEventListener('keyup',e=>{
if(e.code==='ArrowLeft'||e.code==='KeyA'){keys.l=false;if(S.mode==='play'&&!keys.r)S.tx=S.x;}
if(e.code==='ArrowRight'||e.code==='KeyD'){keys.r=false;if(S.mode==='play'&&!keys.l)S.tx=S.x;}
});
addEventListener('blur',()=>{keys.l=keys.r=false;joyReset();drag.id=-1;});
document.addEventListener('visibilitychange',()=>{
if(document.hidden){if(S.mode==='play'&&!S.auto&&!cam)openOpts();if(ac)ac.suspend();}
else{last=0;if(ac)ac.resume();}
});
addEventListener('contextmenu',e=>{if(e.target.tagName!=='IMG')e.preventDefault();});
addEventListener('resize',resize);
addEventListener('orientationchange',()=>setTimeout(resize,250));
if(window.visualViewport)visualViewport.addEventListener('resize',resize);

let optsFrom='',optsPage=false;
function openOpts(){
if(MP.on||$('opts').classList.contains('on')||cam||S.mode==='dead'||V.pick)return;
optsFrom=S.mode==='play'?'':S.mode;optsPage=menu.classList.contains('on');
if(S.mode==='play')S.paused=true;
$('home').style.display=S.mode==='title'?'none':'';
show('opts');
}
function closeOpts(){
S.paused=false;drag.id=-1;joyReset();keys.l=keys.r=false;S.tx=S.x;
show(S.mode==='play'?'':S.mode==='over'?'over':optsFrom==='title'&&optsPage?'menu':'title');
}
function syncOpts(){
for(const b of document.querySelectorAll('[data-k]')){const v=opt[b.dataset.k];b.textContent=v?'ON':'OFF';b.classList.toggle('y',v);}
if(master)master.gain.value=opt.snd?.7:0;
}
for(const b of document.querySelectorAll('[data-k]'))b.onclick=()=>{opt[b.dataset.k]=!opt[b.dataset.k];persist();syncOpts();};
function openSlots(){
const list=$('slotlist');list.textContent='';
save.slots.forEach((sl,i)=>{
const row=document.createElement('div');row.className='slot';
const go=document.createElement('button');go.className='go';
const n=document.createElement('b');n.textContent=i+1;
const t=document.createElement('span');t.textContent=sl?'🏁 '+sl.best+'m · ★ '+sl.score+' · ↻ '+sl.runs:'✨ 새로 시작';
go.append(n,t);
go.onclick=()=>{initAudio();if(!save.slots[i]){save.slots[i]=blank();persist();}S.slot=i;useProfile(i);page('lobby');};
row.appendChild(go);
if(sl){
const del=document.createElement('button');del.className='del';del.textContent='🗑';
del.onclick=()=>{if(del.textContent==='🗑'){del.textContent='❓';setTimeout(()=>del.textContent='🗑',2000);}else{save.slots[i]=null;persist();openSlots();}};
row.appendChild(del);
}
list.appendChild(row);
});
show('slots');
}
function syncAuto(){$('hauto').style.background=S.auto?'#d8281c':'';}
$('start').onclick=()=>{initAudio();openSlots();};
$('sback').onclick=()=>show('title');
$('tauto').onclick=()=>{initAudio();S.auto=true;S.slot=-1;syncAuto();startRun();};
$('hauto').onclick=()=>{S.auto=!S.auto;S.autoFv=3;S.tx=S.x;S.grace=1.5;S.tainted=true;syncAuto();};
$('tcam').onclick=()=>{initAudio();S.auto=true;syncAuto();setCam(1);};
$('hcam').onclick=()=>setCam(1);
$('cambtn').onclick=()=>setCam((cam+1)%3);
$('hpause').onclick=openOpts;
$('topt').onclick=openOpts;
$('resume').onclick=closeOpts;
$('home').onclick=()=>{S.paused=false;record();toLobby();};
$('ohome').onclick=toLobby;
$('retry').onclick=()=>{initAudio();startRun();};
