'use strict';
const elCombo=$('combo'),comboN=elCombo.querySelector('b'),comboBar=elCombo.querySelector('i'),elVig=$('vig'),elBan=$('banner'),elCard=$('bosscard'),elPick=$('pick'),elCards=$('cards'),elTut=$('tut'),elFx=$('confetti'),elRival=$('rival');
function replay(el){el.classList.remove('go');void el.offsetWidth;el.classList.add('go');}
function banner(text,color){if(S.demo)return;elBan.textContent=text;elBan.style.color=color||'#fff';replay(elBan);}
function bossCard(b){if(S.demo)return;elCard.children[1].textContent=b.i;elCard.children[2].textContent=b.n;replay(elCard);}
function confetti(n){
n=Math.ceil(n/3);
const list=elFx.children;
for(let i=0;i<list.length;i++){const s=list[i];if(i>=n){s.classList.remove('go');continue;}s.style.left=rand(0,100)+'%';s.style.background='hsl('+(rand(0,360)|0)+',100%,60%)';s.style.animationDelay=rand(0,.4)+'s';s.style.setProperty('--x',rand(-18,18)+'vw');replay(s);}
}
for(let i=0;i<70;i++)elFx.appendChild(document.createElement('i'));
function fireworks(n){V.fw=Math.max(V.fw,Math.ceil(n/3));}

const MILE=[[10,'뜨끈!','#ffb36b'],[25,'화끈!!','#ff7a2a'],[50,'펄펄!!!','#ff3d7f'],[100,'떡볶이 신!!!!','#ffe23d'],[200,'전설의 치즈','#8ff0ff']];
function comboHit(w){
if(S.mode!=='play')return;
V.combo+=w||1;V.comboT=2.6+lvOf('combo')+up('combo')*.15;
if(V.combo>V.max)V.max=V.combo;
S.bonus+=Math.floor(V.combo/5)*4;
sfx('sine',520*Math.pow(1.0595,V.combo%24),540*Math.pow(1.0595,V.combo%24),.09,.09);
if(V.combo>1){comboN.textContent=V.combo;elCombo.classList.add('on');replay(comboN);}
for(let i=0;i<MILE.length;i++){
const m=MILE[i];
if(V.combo>=m[0]&&V.combo-(w||1)<m[0]){
banner(m[1],m[2]);ringFx(S.x,waveY(S.x,0)+.3,0,0xffd060,14,.8);fireworks(3+i*2);S.bonus+=m[0]*20;addGauge(.2);S.punch=Math.max(S.punch,.8);S.flash=Math.max(S.flash,.3);
for(let k=0;k<4;k++)sfx('square',523*Math.pow(1.26,k+i),523*Math.pow(1.26,k+i),.18,.12,k*.05);
}
}
}
function comboEnd(){V.combo=0;V.comboT=0;elCombo.classList.remove('on');}

function applyPerk(p){
V.lv[p.k]=lvOf(p.k)+1;
if(p.k==='shield')X.shield=Math.min(3,X.shield+1);
if(p.k==='revive')V.revive++;
banner(p.i+' '+p.n,p.r===2?'#ffe23d':p.r===1?'#d6a8ff':'#8ff0ff');
ringFx(S.x,waveY(S.x,0)+.3,0,p.r===2?0xffd23d:p.r===1?0xc06bff:0x6ad8ff,11,.7);
burst(S.x,waveY(S.x,0)+1,0,60,12,.6,1,.85,.3,4,3);
sfx('square',660,1320,.25,.18);sfx('square',990,1980,.3,.14,.08);
}
function rollCards(){
const pool=PERKS.filter(p=>lvOf(p.k)<(p.k==='revive'?1:3));
const out=[];
while(out.length<3&&pool.length){
let sum=0;for(const p of pool)sum+=p.r===0?6:p.r===1?3:1.4;
let t=Math.random()*sum,i=0;
for(;i<pool.length-1;i++){t-=pool[i].r===0?6:pool[i].r===1?3:1.4;if(t<=0)break;}
out.push(pool.splice(i,1)[0]);
}
return out;
}
function openPick(){
const list=rollCards();
if(!list.length)return;
if(S.auto||cam){applyPerk(list.reduce((a,b)=>b.r>a.r?b:a));return;}
V.pick=true;V.cards=list;V.pickAt=performance.now();S.paused=true;
elCards.textContent='';
list.forEach((p,i)=>{
const b=document.createElement('button');b.className='card r'+p.r;b.style.animationDelay=i*.09+'s';
for(const [tag,text] of [['em',['일반','희귀','전설'][p.r]],['b',p.i],['span',p.n],['small',p.d+(lvOf(p.k)?' · Lv'+(lvOf(p.k)+1):'')]]){const e=document.createElement(tag);e.textContent=text;b.appendChild(e);}
b.onclick=()=>choose(i);
elCards.appendChild(b);
});
elPick.classList.add('on');
sfx('square',523,1046,.3,.16);sfx('square',784,1568,.3,.12,.08);
}
function choose(i){
if(!V.pick||performance.now()-V.pickAt<350||!V.cards[i])return;
V.pick=false;elPick.classList.remove('on');S.paused=false;S.grace=Math.max(S.grace,1.4);S.slow=.5;drag.id=-1;joyReset();S.tx=S.x;
applyPerk(V.cards[i]);
}

function vReset(){
comboEnd();V.max=0;V.lv={};V.nextPick=130;V.pick=false;elPick.classList.remove('on');V.revive=up('revive');V.orbitT=2;V.boltT=3;V.rainbow=0;
V.gateAt=S.auto?300:900;V.whaleAt=S.auto?70:600;V.whaleT=-1;V.broke=false;V.fw=0;V.intro=0;V.shown='';
V.foe=S.demo||S.auto||X.kind!=='endless'?0:rival;V.best=S.demo||X.kind!=='endless'?0:V.foe||prof.best;V.left=-1;$('rival').textContent='';
whale.visible=false;gate.visible=false;gateOn=false;flag.visible=false;
for(const o of rings){o.m.visible=false;}
for(const o of bolts){o.g.visible=false;o.t=0;}
for(const m of blades)m.visible=false;
elBan.classList.remove('go');elCard.classList.remove('go');elVig.className='';
}
function vStart(){
V.intro=1.3;
X.shield=Math.min(3,X.shield+up('shield'));
if(!S.auto){startFever(Math.max(2.5,up('start')*1.5));if(run.fever)run.fever--;banner('🔥 출발 부스트!','#ffe23d');}
ringFx(0,.6,0,0xff7a20,18,1);fireworks(4);
const fresh=!S.auto&&!cam&&S.slot>=0&&prof.runs===0;
elTut.classList.toggle('on',fresh);
if(fresh)setTimeout(()=>elTut.classList.remove('on'),7000);
}
function revive(){
if(V.revive<=0)return false;
V.revive--;S.grace=2.8;S.slow=1;S.stop=.2;S.flash=1;S.shake=1.2;
banner('💖 냉장고에서 부활!','#8ff0ff');
ringFx(S.x,waveY(S.x,0)+.4,0,0x8ff0ff,26,1);
burst(S.x,waveY(S.x,0)+1,0,140,18,.9,.5,.9,1,6,3);
for(const o of rocks)if(o.on&&o.z>-40)smash(o);
for(const o of hz)if(o.on&&o.z>-40)breakHz(o);
for(let i=0;i<5;i++)sfx('sine',400+i*200,900+i*200,.3,.2,i*.07);
return true;
}
function startWhale(){
V.whaleT=0;whale.visible=true;
banner('🥄 사장님이 국자로 젓습니다','#ffb36b');sfx('sawtooth',70,140,1.6,.3);hiss(250,1.4,.6);
}
function nearestThreat(minZ,maxZ){
let best=null,bz=-1e9,isHz=false;
for(let i=0;i<rocks.length;i++){const o=rocks[i];if(o.on&&o.z<maxZ&&o.z>minZ&&o.z>bz){best=o;bz=o.z;isHz=false;}}
for(let i=0;i<hz.length;i++){const o=hz[i];if(o.on&&o.z<maxZ&&o.z>minZ&&o.z>bz){best=o;bz=o.z;isHz=true;}}
if(best){V.isHz=isHz;}
return best;
}
function zap(o){
const y=waveY(o.x,o.z);
if(V.isHz)breakHz(o);else smash(o);
ringFx(o.x,y+.4,o.z,0x9fd8ff,7,.4);
}
function vUpdate(dt,move){
const playing=S.mode==='play';
for(let i=0;i<rings.length;i++){
const o=rings[i];if(!o.m.visible)continue;
o.t+=dt;const k=o.t/o.d;
if(k>=1){o.m.visible=false;continue;}
o.m.scale.setScalar(.2+o.s*(1-(1-k)*(1-k)));o.m.material.opacity=(1-k)*.9;o.m.position.z+=move*.4;
}
for(let i=0;i<bolts.length;i++){const o=bolts[i];if(!o.g.visible)continue;o.t-=dt;if(o.t<=0)o.g.visible=false;}
if(V.fw>0){
V.fwT-=dt;
if(V.fwT<=0){
V.fwT=.16;V.fw--;
const x=rand(-13,13),y=rand(6,15),z=rand(-38,-18),h=Math.random();
const r=h<.33?1:.3,g=h>.33&&h<.66?1:.45,b=h>.66?1:.2;
burst(x,y,z,quality>1?24:52,11,1,r,g,b,5,S.speed*.5);
hiss(2400,.18,.2);
}
}
if(S.fever>0&&playing){
V.boltIdle-=dt;
if(V.boltIdle<=0){V.boltIdle=rand(.5,1.1);boltFx((Math.random()<.5?-1:1)*rand(9,15),0,-rand(20,45),1.6);if(opt.flash)S.flash=Math.max(S.flash,.14);hiss(120,.5,.4);}
}
if(S.demo&&S.mode==='title'){V.demoT-=dt;if(V.demoT<=0&&V.whaleT<0){V.demoT=11;V.whaleT=0;whale.visible=true;}}
if(V.whaleT>=0){
const pt=V.whaleT;V.whaleT+=dt;
const k=V.whaleT/3.2;
if(k>=1){V.whaleT=-1;whale.visible=false;}
else{
const x=-24+48*k,y=-3+Math.sin(k*Math.PI)*(camera.aspect<1?15:12);
whale.position.set(x,y,-32);whale.rotation.z=Math.cos(k*Math.PI)*.7;
if(k<.18||k>.82)for(let i=0;i<5;i++)emit(x+rand(-3,3),0,-32+rand(-2,2),rand(-8,8),rand(8,24),rand(-3,3)+S.speed*.5,rand(.7,1.5),rand(.8,2.4),1,rand(.25,.6),.05,18);
else emit(x+rand(-4,2),y+rand(-2,0),-32,rand(-1,1),rand(-4,0),rand(-1,1),rand(.5,1),rand(.3,1),1,rand(.4,.8),.1,6);
if(playing&&pt<1&&V.whaleT>=1){fireworks(5);S.shake=Math.max(S.shake,.6);X.coins+=15;for(let i=0;i<12;i++)addGem(Math.sin(i*.55)*3.6,-28-i*2.4,.9);pop('🎁 체다비 +💰15','#8ff0ff');}
}
}
if(gateOn){
gateZ+=move;
for(let i=0;i<gateRings.length;i++){const m=gateRings[i];m.position.z=-i*3.4;m.rotation.z+=dt*(i%2?1.4:-1.4);m.scale.setScalar(1+Math.sin(S.time*6+i)*.05);}
gate.position.set(0,.6,gateZ);
if(playing&&V.rainbow<=0&&gateZ>=0){
V.rainbow=7;banner('🌈 무지개 터널!','#ffe23d');startFever(7);S.flash=1;S.stop=.12;S.punch=1;X.coins+=25;
}
if(gateZ>40){gateOn=false;gate.visible=false;}
}
if(V.rainbow>0){
V.rainbow-=dt;
if(playing){
V.hitN-=dt;if(V.hitN<=0){V.hitN=.13;addGem(Math.sin(S.time*2.6)*3.8,-42,.9);ringFx(0,.5,-34,V.combo%2?0xff6ad0:0x6ad8ff,9,.9);}
for(let i=0;i<4;i++){const a=rand(0,Math.PI),h=Math.random();emit(Math.cos(a)*7,Math.sin(a)*7,-rand(14,40),0,0,S.speed*1.6,.7,rand(.3,.8),h<.5?1:.2,h>.25&&h<.75?1:.3,h>.5?1:.25,0);}
}
}
if(flag.visible||V.best>(V.foe?20:150)){
const d=V.best-S.dist;
if(d<160&&d>-14&&playing&&V.best>(V.foe?20:150)){flag.visible=true;flag.position.set(0,-.4,-d);}else flag.visible=false;
}
if(!playing){elVig.className='';return;}
const danger=V.revive<=0&&X.shield<=0&&S.fever<=0&&S.grace<=0&&nearestThreat(-12,-2)&&Math.abs(nearestThreat(-12,-2).x-S.x)<1.4;
const vc=S.fever>0?'fever':danger?'danger':'';
if(vc!==V.shown){V.shown=vc;elVig.className=opt.flash?vc:'';}
if(V.comboT>0){V.comboT-=dt;comboBar.style.transform='scaleX('+clamp(V.comboT/(2.6+lvOf('combo')+up('combo')*.15),0,1)+')';if(V.comboT<=0)comboEnd();}
if(lvOf('score'))S.bonus+=move*.25*lvOf('score');
if(!MP.on&&!BS.on&&!X.clearT&&S.dist>=V.nextPick){V.nextPick+=V.nextPick<200?330:480;openPick();}
if(!BS.on&&V.whaleT<0&&S.dist>=V.whaleAt){V.whaleAt=S.dist+(S.auto?520:780);startWhale();}
if(!gateOn&&!BS.on&&X.kind!=='stage'&&X.kind!=='rush'&&S.dist>=V.gateAt){V.gateAt=S.dist+(S.auto?700:1200);gateOn=true;gateZ=-62;gate.visible=true;banner('🌈 앞에 무지개 문!','#8ff0ff');sfx('sine',300,1200,1,.2);}
if(V.foe){const l=V.broke?0:Math.max(0,Math.ceil((V.foe-S.dist)/10)*10);if(l!==V.left){V.left=l;elRival.textContent=l?'⚔️ 친구까지 '+l+'m':'😎 친구 추월 중';}}
if(V.best>(V.foe?20:150)&&!V.broke&&S.dist>V.best){V.broke=true;banner(V.foe?'😎 친구 제쳤다!':'🏆 신기록 돌파!','#ffe23d');fireworks(10);confetti(40);S.slow=.6;S.punch=1;S.flash=.5;ringFx(S.x,.6,0,0xffd23d,20,1);for(let i=0;i<5;i++)sfx('square',392*Math.pow(1.26,i),392*Math.pow(1.26,i),.3,.16,i*.08);}
const orb=lvOf('orbit');
if(orb){
V.orbitT-=dt;
for(let i=0;i<3;i++){const m=blades[i];m.visible=i<orb;const a=S.time*7+i*TAU/orb;m.position.set(S.x+Math.cos(a)*2,waveY(S.x,0)+S.y+.9,Math.sin(a)*2);m.rotation.y=-a;}
if(V.orbitT<=0){const o=nearestThreat(-9,.5);if(o&&Math.abs(o.x-S.x)<3.4){V.orbitT=4.5-orb*.8;zap(o);sfx('triangle',1400,300,.18,.16);}}
}
const bl=lvOf('bolt');
if(bl){
V.boltT-=dt;
if(V.boltT<=0){const o=nearestThreat(-42,-8);if(o){V.boltT=8-bl*1.6;boltFx(o.x,waveY(o.x,o.z),o.z,2);if(opt.flash)S.flash=Math.max(S.flash,.2);hiss(150,.4,.6);zap(o);}else V.boltT=.3;}
}
}
function vLand(){
ringFx(S.x,waveY(S.x,0)+.25,0,S.tricks>1?0xffd23d:0xff8a30,S.tricks>0?9+S.tricks*3:5,.5);
if(S.tricks>0){comboHit(S.tricks*3);if(S.tricks>1)fireworks(S.tricks);}
const w=lvOf('wave');
if(w&&S.mode==='play'){
const reach=3+w*1.4;
ringFx(S.x,waveY(S.x,0)+.4,0,0x6ad8ff,reach*3,.6);
for(const o of rocks)if(o.on&&o.z>-reach*4&&o.z<1&&Math.abs(o.x-S.x)<reach)smash(o);
for(const o of hz)if(o.on&&o.z>-reach*4&&o.z<1&&Math.abs(o.x-S.x)<reach)breakHz(o);
}
}
function vCam(){
if(V.intro>0){const k=V.intro/1.3,e=k*k;camera.position.x+=Math.sin(e*2.4)*9;camera.position.y+=e*7;camera.position.z-=e*2;camera.lookAt(look);}
if(S.mode==='dead'){const k=clamp(1-S.dead/.75,0,1);camera.position.x+=Math.sin(k*1.4)*4;camera.position.z-=k*3;camera.lookAt(S.x,1,0);}
}
