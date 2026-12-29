'use strict';
const X={kind:'endless',stage:0,nextBoss:450,bossI:0,evT:200,ev:'',evLeft:0,evTick:0,items:{magnet:0,double:0,rocket:0,slow:0,tiny:0},shield:0,pickT:90,goal:0,coins:0,tricks:0,hurts:0,done:false,seed:1,cleared:false,stars:0,clearT:0};
let rng=Math.random;
function seeded(s){return()=>{s=(s*16807)%2147483647;return s/2147483647;};}
const today=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();};
function xReset(){
for(let i=0;i<hz.length;i++){hz[i].on=false;hz[i].g.visible=false;}
for(let i=0;i<picks.length;i++){picks[i].on=false;picks[i].s.visible=false;}
for(let i=0;i<shots.length;i++){shots[i].on=false;shots[i].s.visible=false;}
for(const g of bossGroups)g.visible=false;
BS.on=false;
for(const k in X.items)X.items[k]=0;
X.shield=Math.max(perk.shield||0,!S.demo&&!S.auto&&X.kind!=='vs'?1:0);X.ev='';X.evLeft=0;X.evT=220;X.pickT=90;X.coins=0;X.tricks=0;X.hurts=0;X.done=false;X.cleared=false;X.stars=0;X.clearT=0;
for(const k in run)run[k]=0;
const real=!S.demo;
const kind=real?X.kind:'endless';
rng=kind==='vs'?seeded(MP.match.seed%2147483646+1):kind==='daily'?seeded(today()%2147483646+1):Math.random;
let zi=0;
X.nextBoss=450;X.bossI=0;X.goal=0;
if(kind==='stage'){zi=X.stage/5|0;const boss=X.stage%5===4;X.goal=boss?0:420+X.stage*20+(X.stage%5)*90;X.nextBoss=boss?140:1e9;X.bossI=zi;}
else if(kind==='rush'){X.nextBoss=40;}
else if(kind==='vs'){X.nextBoss=1e9;zi=MP.match.seed%8;}
else if(kind==='daily'){zi=today()%8;X.bossI=zi;}
zoneNow=zi;applyZone(zi,1);decoZone=-1;setDeco(zi);
}
function spawnExtra(z,n,safe,sp){
if(S.demo&&S.mode!=='play')return;
const zi=zoneNow;
if(n<6)return;
const pool=['rock'];
if(zi>=1||S.dist>250)pool.push('mine');
if(zi>=0&&S.dist>150)pool.push('pillar');
if(zi>=1)pool.push('roller','meteor');
if(zi>=2)pool.push('wall');
if(zi>=3)pool.push('whirl','roller');
if(zi>=4)pool.push('snake','meteor');
if(zi>=6)pool.push('wall','pillar','snake');
if(X.kind==='stage'&&X.stage%5>1)pool.push('pillar','roller','mine');
const count=1+(rng()<.3+zi*.06?1:0);
for(let k=0;k<count;k++){
const type=pool[rng()*pool.length|0];
if(type==='rock')continue;
if(type==='wall'){const gap=2.3;const l=safe-gap+7,r=7-safe-gap;if(l>.8)addHz('wall',-7+l/2,z-6,l);if(r>.8)addHz('wall',7-r/2,z-6,r);continue;}
let x=safe+(rng()<.5?-1:1)*(2.4+rng()*2.6);
if(x>5.6||x<-5.6)x=safe-(x-safe);
addHz(type,clamp(x,-5.6,5.6),z-5-k*3);
}
}
function hurt(){
if(X.shield>0){X.shield--;X.hurts++;S.grace=1.6;S.shake=1;S.stop=.08;S.flash=.4;pop('🛡️ 방패!','#6ad8ff');hiss(1200,.4,.5);burst(S.x,waveY(S.x,0)+1,0,60,11,.6,.3,.8,1,6,3);return true;}
return false;
}
function give(k){
const it=ITEMS[k];
bump('item');
pop(it.i+' '+it.n,it.c);sfx('square',660,1320,.25,.16);
if(k==='shield')X.shield=Math.min(3,X.shield+1);
else if(k==='coin'){const v=40;X.coins+=v;S.bonus+=600;}
else if(k==='bomb'){for(let i=0;i<rocks.length;i++)if(rocks[i].on&&rocks[i].z>-60)smash(rocks[i]);for(let i=0;i<hz.length;i++)if(hz[i].on&&hz[i].z>-60)breakHz(hz[i]);if(BS.on)bossHit();S.flash=.8;}
else X.items[k]=it.d*(perk.item||1);
if(k==='rocket'){S.punch=1;S.flash=.4;}
}
function breakHz(o){
o.on=false;o.g.visible=false;comboHit();bump('smash');
burst(o.x,waveY(o.x,o.z)+1,o.z,30,14,.55,1,.5,.1,12,S.speed*.4);
S.bonus+=120;S.shake=Math.max(S.shake,.45);hiss(300,.25,.4);
}
function startBoss(){
const id=X.kind==='rush'?X.bossI%8:X.kind==='stage'?X.bossI:X.kind==='daily'?X.bossI%8:zoneNow;
const b=BOSSES[id];
BS.on=true;BS.id=id;BS.hp=BS.n=b.hp;BS.t=0;BS.atk=2.2;BS.orb=1.2;BS.z=-90;BS.hit=0;
for(let i=0;i<bossGroups.length;i++)bossGroups[i].visible=i===id;
bossMat.color.setHex(b.c);bossMat.emissive.setHex(b.c).multiplyScalar(.07);
ST.seen['boss'+id]=1;
bossCard(b);S.shake=1;S.flash=.4;sfx('sawtooth',80,50,1.2,.35);buzz([80,60,80]);
}
function bossHit(){
BS.hp--;BS.hit=.25;S.shake=Math.max(S.shake,.5);sfx('square',200,90,.2,.25);
const g=bossGroups[BS.id];
burst(g.position.x,g.position.y,g.position.z+2,50,15,1,1,.8,.3,6,0);
if(BS.hp>0)return;
BS.on=false;g.visible=false;bump('boss');
for(let i=0;i<5;i++)burst(g.position.x+rand(-3,3),g.position.y+rand(-2,2),g.position.z,70,22,1.6,1,rand(.3,.9),.1,8,0);
for(const c of craters)erupt(c,true);
S.flash=1;S.slow=.7;S.stop=.15;S.punch=1;S.bonus+=3000;fireworks(12);confetti(50);ringFx(g.position.x,.5,g.position.z,0xffd23d,30,1.1);X.coins+=50+BS.id*10;
pop('🏆 '+BOSSES[BS.id].n+' 격파!','#ffe23d');
for(let i=0;i<5;i++)sfx('square',330*Math.pow(1.26,i),330*Math.pow(1.26,i),.35,.18,i*.09);
for(let i=0;i<shots.length;i++){shots[i].on=false;shots[i].s.visible=false;}
if(X.kind==='stage'){X.clearT=1.3;}
else if(X.kind==='rush'){X.bossI++;X.shield=Math.min(3,X.shield+1);if(X.bossI>=8)X.clearT=1.3;else X.nextBoss=S.dist+70;zoneNow=X.bossI%8;setDeco(zoneNow);}
else{X.nextBoss=S.dist+520;zoneNow=(zoneNow+1)%8;X.bossI++;setDeco(zoneNow);pop(ZONES[zoneNow].i+' '+ZONES[zoneNow].n,'#fff');}
}
function bossAttack(){
const b=BOSSES[BS.id],type=b.atk[Math.random()*b.atk.length|0],z=-30;
const aim=clamp(S.x+rand(-1,1),-5.2,5.2);
if(type==='rock'){addRock(aim,z,1.1);addRock(clamp(aim+(aim>0?-5:5),-5.5,5.5),z-4,1);}
else if(type==='wall'){const s=clamp(S.x+rand(-3,3),-3.5,3.5),l=s-2.4+7,r=7-s-2.4;if(l>.8)addHz('wall',-7+l/2,z,l);if(r>.8)addHz('wall',7-r/2,z,r);}
else if(type==='meteor'){addHz('meteor',aim,z);addHz('meteor',clamp(aim+rand(3,5)*(aim>0?-1:1),-5.5,5.5),z-5);}
else addHz(type,aim,z);
}
const EVENTS=[['meteor','🟡 단무지 폭우'],['gems','🧀 체다비'],['tsunami','🌊 국물 파도'],['items','🎁 선물 상자'],['mines','⚫ 통후추 밭'],['jumps','🔺 점프 축제']];
function updateEvents(dt){
if(X.evLeft>0){
X.evLeft-=dt;X.evTick-=dt;
if(X.evTick<=0){
if(X.ev==='meteor'){addHz('meteor',rand(-5.5,5.5),-34);X.evTick=.55;}
else if(X.ev==='gems'){const x=Math.sin(S.time*2.2)*4;addGem(x,-40,.9);addGem(-x,-42,.9);X.evTick=.16;}
else if(X.ev==='items'){addPick(ITEM_KEYS[Math.random()*ITEM_KEYS.length|0],rand(-4.5,4.5),-38);X.evTick=1.1;}
else if(X.ev==='mines'){addHz('mine',rand(-5.5,5.5),-40);X.evTick=.6;}
else if(X.ev==='jumps'){addRamp(rand(-4,4),-42);X.evTick=1.6;}
else X.evTick=1;
}
if(X.evLeft<=0)X.ev='';
}else if(!BS.on&&S.dist>X.evT&&X.kind!=='rush'){
X.evT=S.dist+rand(230,340);
const e=EVENTS[Math.random()*EVENTS.length|0];
X.ev=e[0];X.evLeft=5.5;X.evTick=0;pop(e[1],'#ffe23d');sfx('square',523,1046,.4,.18);
}
}
function updateX(dt,move){
const playing=S.mode==='play';
applyZone(zoneNow,Math.min(1,dt*1.6));
const amp=X.ev==='tsunami'?2.4:1;U.uAmp.value+=(amp-U.uAmp.value)*Math.min(1,dt*2);
updateDeco(move);
if(playing){
for(const k in X.items)if(X.items[k]>0)X.items[k]=Math.max(0,X.items[k]-dt);
if(!BS.on&&S.dist>=X.nextBoss&&!X.clearT)startBoss();
if(!X.done&&X.goal&&S.dist>=X.goal){X.done=true;X.clearT=.6;pop('🏁 골인!','#7dff9a');}
if(X.clearT>0){X.clearT-=dt;S.grace=2;if(X.clearT<=0){stageClear();return;}}
updateEvents(dt);
X.pickT-=move;
if(X.pickT<=0){X.pickT=rand(110,190);addPick(ITEM_KEYS[Math.random()*ITEM_KEYS.length|0],rand(-4.5,4.5),-60);}
}
if(BS.on){
const b=BOSSES[BS.id],g=bossGroups[BS.id];
BS.t+=dt;BS.hit-=dt;BS.z+=(-27-BS.z)*Math.min(1,dt*2);
g.position.set(Math.sin(BS.t*.9)*3.5,(camera.aspect<1?5.2:3.4)+Math.sin(BS.t*2)*.5,BS.z);
g.rotation.set(Math.sin(BS.t*1.3)*.08,Math.sin(BS.t*.7)*.25,BS.hit>0?Math.sin(BS.t*70)*.2:0);
g.scale.setScalar((camera.aspect<1?1.15:1.35)*(BS.hit>0?1.15:1));
bossMat.emissiveIntensity=BS.hit>0?8:1;
if(playing){
BS.atk-=dt;if(BS.atk<=0){BS.atk=b.gap;bossAttack();}
BS.orb-=dt;if(BS.orb<=0){BS.orb=1.15;for(let i=0;i<shots.length;i++){const o=shots[i];if(o.on)continue;o.on=true;o.fly=false;o.x=clamp(S.x+rand(-3.5,3.5),-5,5);o.z=-24;o.y=1;o.s.visible=true;break;}}
}
}
for(let i=0;i<shots.length;i++){
const o=shots[i];if(!o.on)continue;
if(o.fly){
const g=bossGroups[BS.id];
o.x+=(g.position.x-o.x)*Math.min(1,dt*7);o.y+=(g.position.y-o.y)*Math.min(1,dt*7);o.z-=dt*60;
emit(o.x,o.y,o.z,0,0,4,.3,.7,.3,.9,1,0);
if(o.z<=BS.z+2){o.on=false;o.s.visible=false;if(BS.on)bossHit();continue;}
o.s.position.set(o.x,o.y,o.z);
}else{
o.z+=move;
if(playing&&o.z>-16&&(S.auto||X.items.magnet>0))o.x+=(S.x-o.x)*Math.min(1,dt*6);
const y=waveY(o.x,o.z)+o.y;o.s.position.set(o.x,y,o.z);
if(playing&&o.z>-1.6&&o.z<2.4&&Math.abs(o.x-S.x)<1.7){o.fly=true;o.y=y;sfx('sine',600,1800,.3,.2);}
else if(o.z>12){o.on=false;o.s.visible=false;}
}
}
for(let i=0;i<picks.length;i++){
const o=picks[i];if(!o.on)continue;
const pz=o.z;o.z+=move;
if(X.items.magnet>0&&o.z>-12)o.x+=(S.x-o.x)*Math.min(1,dt*6);
o.s.position.set(o.x,waveY(o.x,o.z)+1.2+Math.sin(S.time*5+i)*.2,o.z);
if(o.z>10){o.on=false;o.s.visible=false;continue;}
if(playing&&pz<1.2&&o.z>-1.2&&Math.abs(o.x-S.x)<1.6){o.on=false;o.s.visible=false;give(o.k);}
}
for(let i=0;i<hz.length;i++){
const o=hz[i];if(!o.on)continue;
const cfg=HZ[o.type],pz=o.z;
o.z+=move*(o.type==='roller'||o.type==='snake'?1.12:1);o.t+=dt;
let r=cfg.r,h=cfg.h,live=true;
if(o.type==='roller'){o.x=clamp(o.x0+Math.sin(o.t*1.7)*2.6,-5.8,5.8);o.a.rotation.x+=dt*9;o.a.rotation.z+=dt*2;}
else if(o.type==='pillar'){live=o.z>-17;const up=live?Math.min(1,o.a.scale.y+dt*6):.01;o.a.scale.set(1+Math.sin(o.t*30)*.08,up,1+Math.cos(o.t*27)*.08);o.a.position.y=4.5*up;o.b.scale.setScalar(1+Math.sin(o.t*10)*.18);live=up>.5;if(up>.9&&Math.random()<.5)emit(o.x+rand(-1,1),rand(0,8),o.z,rand(-2,2),rand(2,8),S.speed*.6,.5,.5,1,.6,.1,4);}
else if(o.type==='meteor'){const y=Math.max(.6,(-o.z-6)*1.15);o.a.position.y=y;o.a.rotation.x+=dt*5;o.b.scale.setScalar(.7+Math.sin(o.t*14)*.15+Math.min(1,y/25));live=y<2.6;if(y>1)emit(o.x,y+.6,o.z,rand(-1,1),rand(1,4),S.speed*.8,.4,rand(.6,1.3),1,.86,.3,0);else if(o.v===0){o.v=1;burst(o.x,.5,o.z,30,10,.7,1,.5,.1,14,S.speed*.5);S.shake=Math.max(S.shake,.3);}}
else if(o.type==='mine'){o.a.position.y=.9+Math.sin(o.t*3)*.25;o.a.rotation.y+=dt*2;}
else if(o.type==='wall'){r=o.w/2;}
else if(o.type==='whirl'){o.a.rotation.y+=dt*5;if(playing&&!S.air&&S.fever<=0&&!S.auto&&o.z>-7&&o.z<3&&Math.abs(o.x-S.x)<3.8)S.tx+=(o.x-S.tx)*Math.min(1,dt*2.2);r=.9;h=.6;}
else{o.x=clamp(o.x0+Math.sin(o.t*2.4)*2,-5.8,5.8);for(let k=0;k<o.segs.length;k++){const s=o.segs[k];s.position.set(Math.sin((o.t-k*.16)*2.4)*2-Math.sin(o.t*2.4)*2,.8+Math.sin(o.t*7-k)*.25,-k*.8);}}
o.g.position.set(o.x,waveY(o.x,o.z),o.z);
if(o.z>14){o.on=false;o.g.visible=false;continue;}
if(!playing||!live)continue;
const hzz=o.type==='wall'?1:r*.6+.45,dx=Math.abs(o.x-S.x),hit=o.type==='wall'?r+.4*(perk.hit||1):(r*.75+.45)*(perk.hit||1)*(X.items.tiny>0?.65:1);
if(pz<hzz&&o.z>-hzz&&dx<hit&&S.y<h){
if(S.fever>0||S.auto||X.items.rocket>0)breakHz(o);
else if(S.grace<=0){if(hurt())breakHz(o);else{die();return;}}
}
}
bubble.visible=X.shield>0&&playing;
}
const TRICKS=['팽이 돌기','치즈 공중제비','옆구르기','거꾸로 비틀기','별 돌리기','더블 콕콕','회오리 다이브','전설의 치즈볼'];
const elZone=$('zone'),elChips=$('chips'),elBoss=$('boss'),bossName=elBoss.firstElementChild,bossBar=elBoss.lastElementChild.firstElementChild;
let chipKey='',bossKey=-1,zoneKey='';
function hudX(){
const z=ZONES[zoneNow];
const zk=(X.kind==='stage'?'STAGE '+(X.stage+1)+' · ':X.kind==='rush'?'보스 러시 · ':X.kind==='daily'?'오늘의 도전 · ':'')+z.i+' '+z.n+(X.goal?' · 🏁'+X.goal+'m':'');
if(zk!==zoneKey){zoneKey=zk;elZone.textContent=zk;}
let ck=X.shield>0?'🛡️'+X.shield+' ':'';
for(const k in X.items)if(X.items[k]>0)ck+=ITEMS[k].i+Math.ceil(X.items[k])+' ';
ck+='💰'+Math.floor(X.coins);
if(ck!==chipKey){chipKey=ck;elChips.textContent=ck;}
const bk=BS.on?BS.id*100+BS.hp:-1;
if(bk!==bossKey){bossKey=bk;elBoss.style.display=BS.on?'block':'none';if(BS.on){bossName.textContent=BOSSES[BS.id].i+' '+BOSSES[BS.id].n+' · ⚪ 메추리알을 주워 던지기';bossBar.style.width=BS.hp/BS.n*100+'%';}}
}
function commit(){
if(S.slot<0||S.auto||S.tainted||S.committed)return;
S.committed=true;
const d=Math.floor(S.dist);
run.dist=d;
for(const k in run){if(k==='combo')prof.st.combo=Math.max(prof.st.combo||0,run.combo);else prof.st[k]=(prof.st[k]||0)+run[k];}
prof.st.total=(prof.st.total||0)+d;
const coins=Math.floor(X.coins);
prof.coins+=coins;prof.st.earn=(prof.st.earn||0)+coins;
if(X.kind==='daily'){const t=String(today());if(prof.daily!==t){prof.daily=t;prof.dbest=0;}prof.dbest=Math.max(prof.dbest,d);}
let reward=0;
for(const i of openMissions())if(mval(MISSIONS[i])>=MISSIONS[i].v){prof.got.push(i);reward+=MISSIONS[i].r;}
prof.coins+=reward;S.reward=reward;
persist();
}
function stageClear(){
X.cleared=true;
if(X.kind==='stage'){
X.stars=1+(X.coins>=20+X.stage?1:0)+(X.hurts===0?1:0);
if(!S.auto&&!S.tainted){bump('clear');prof.stars[X.stage]=Math.max(prof.stars[X.stage]||0,X.stars);X.coins+=30+X.stage*3;}
}else if(!S.auto&&!S.tainted)X.coins+=600;
S.mode='dead';S.dead=.6;S.snap=true;S.slow=.6;S.flash=.6;
for(const c of craters)erupt(c,true);
for(let i=0;i<6;i++)sfx('square',440*Math.pow(1.19,i),440*Math.pow(1.19,i),.3,.18,i*.08);
}
function resultX(d){
const rt=$('rtitle');
if(X.cleared)rt.textContent=X.kind==='stage'?'🎉 STAGE '+(X.stage+1)+' 클리어 '+'⭐'.repeat(X.stars):'🏆 보스 러시 완주!';
else rt.textContent=(S.newBest?'🏆 최고 기록! ':'🫠 치즈 사리 추가됨 ')+d+'m';
$('rinfo').textContent='💰 +'+Math.floor(X.coins)+(S.reward?' · 🎯 미션 +'+S.reward:'')+(S.slot>=0?' · 보유 '+prof.coins:'');
$('next').style.display=X.cleared&&X.kind==='stage'&&X.stage<39?'':'none';
}
