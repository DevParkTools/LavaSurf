'use strict';
function resetRun(){
clearItems();
P.n=0;
xReset();
S.committed=false;S.reward=0;
Object.assign(S,{x:0,tx:0,vx:0,y:0,vy:0,air:false,speed:17,dist:0,score:0,bonus:0,gauge:0,fever:0,grace:1,time:0,rowN:0,safe:0,spin:0,spinT:0,tricks:0,squash:0,squashV:0,shake:0,flash:0,stop:0,slow:0,punch:0,paused:false,dead:0,milestone:500,eruptT:0,autoFv:8,newBest:false,snap:false,tainted:false});
for(const g of ghosts){g.t=0;g.m.visible=false;}
let z=-22;
while(z>-130)z-=spawn(z);
S.nextZ=z;
vReset();
joyReset();drag.id=-1;keys.l=keys.r=false;
}
function startRun(){
if(S.auto)useProfile(-1);else useProfile(S.slot);
S.mode='play';S.demo=false;resetRun();show('');hud.classList.add('on');
vStart();wake();
S.punch=1;S.flash=.5;
geyser(-6,-12,1.3);geyser(6,-16,1.3);geyser(-7,-30,1.5);geyser(7,-34,1.5);
for(const c of craters)erupt(c,true);
if(S.auto){startFever(3.5);launch(12);trick();}
sfx('sawtooth',90,700,.6,.25);hiss(600,.9,.5);
}
function toTitle(){
S.mode='title';S.demo=true;S.auto=false;X.kind='endless';resetRun();hud.classList.remove('on');elCap.style.opacity=0;show('title');syncAuto();
}

function launch(v){
S.air=true;S.vy=v;S.tricks=0;bump('ramp');S.spin=0;S.spinT=0;S.squashV=9;S.punch=Math.max(S.punch,.7);
burst(S.x,waveY(S.x,0)+.4,0,50,9,.5,.3,.9,1,12,3);
sfx('triangle',220,880,.35,.3);hiss(1800,.4,.3);
}
function trick(){
if(S.mode!=='play'||!S.air||S.spinT>0||S.paused)return;
if(S.y<1&&S.vy<0)return;
S.spinT=.34;
sfx('square',500+S.tricks*180,1000+S.tricks*250,.18,.12);
}
function land(){
S.air=false;S.y=0;S.vy=0;S.squashV=-11;S.shake=Math.max(S.shake,.35);
const y=waveY(S.x,0);
for(let i=0;i<70;i++){const a=rand(0,TAU);emit(S.x+Math.cos(a)*.7,y+.2,Math.sin(a),Math.cos(a)*rand(3,11),rand(2,9),Math.sin(a)*rand(3,9)+S.speed*.4,rand(.3,.9),rand(.25,.7),1,rand(.3,.7),.04,20);}
hiss(400,.35,.45);
vLand();
if(S.spinT>0){S.spinT=0;S.spin=0;pop('아슬아슬!','#ffb36b');}
else if(S.tricks>0){
const v=Math.round(300*S.tricks*(S.tricks+1)/2*(perk.trick||1)*(1+.6*lvOf('trick')));S.bonus+=v;pop(TRICKS[(X.tricks+S.tricks-1)%8]+(S.tricks>1?' ×'+S.tricks:'')+' +'+v,'#8ff0ff');
bump('trick',S.tricks);if(!S.auto&&!S.tainted)run.combo=Math.max(run.combo,S.tricks);X.tricks+=S.tricks;X.coins+=S.tricks*3*coinK();
S.slow=.25;S.punch=1;addGauge(.14*S.tricks);
}
S.spin=0;
}
const coinK=()=>(perk.coin||1)*(1+.35*lvOf('coin')+.08*up('coin'));
function addGauge(v){if(S.fever>0)return;S.gauge=Math.min(1,S.gauge+v*(perk.gauge||1)*(1+.3*lvOf('gauge')+.06*up('gauge')));if(S.gauge>=1)startFever(6.5+(perk.fever||0)+1.5*lvOf('fever'));}
function startFever(t){
bump('fever');if(S.mode==='play')ringFx(S.x,waveY(S.x,0)+.3,0,0xffe23d,22,.9);S.fever=t;S.gauge=1;S.punch=1;S.flash=.8;S.stop=.09;
pop('🔥 FEVER 🔥','#ffe23d');buzz(60);
for(const c of craters)erupt(c,true);
geyser(-6.5,-18,1.4);geyser(6.5,-18,1.4);
for(let i=0;i<5;i++)sfx('square',440*Math.pow(1.26,i),440*Math.pow(1.26,i),.2,.14,i*.06);
}
function smash(o){
comboHit();bump('smash');o.on=false;o.m.visible=false;
const y=waveY(o.x,o.z)+o.r*.6;
burst(o.x,y,o.z,36,16,.55,1,.45,.05,14,S.speed*.4);
burst(o.x,y,o.z,10,9,.9,1,.7,.2,4,S.speed*.4);
S.stop=.035;S.shake=Math.max(S.shake,.7);S.flash=Math.max(S.flash,.1);S.bonus+=150;
pop('💥 +150','#ffcf5a');sfx('sawtooth',180,40,.3,.3);hiss(250,.35,.6);buzz(25);
}
function die(){
if(revive())return;
if(MP.on)MP.match.finish();
comboEnd();elVig.className='';V.pick=false;elBan.classList.remove('go');elCard.classList.remove('go');
S.mode='dead';S.dead=.75;S.stop=.13;S.slow=.6;S.shake=1.3;S.flash=.7;S.snap=true;
const y=waveY(S.x,0)+1;
burst(S.x,y,0,130,13,.55,.5,.9,1,16,2);
burst(S.x,y,0,80,9,1.3,1,.35,.02,8,2);
hero.visible=false;
sfx('sawtooth',400,40,.7,.35);hiss(3000,.7,.55);buzz([60,40,90]);
}
function record(){
const d=Math.floor(S.dist),sl=save.slots[S.slot];
if(sl&&!S.auto&&!S.tainted&&!S.committed){S.newBest=d>sl.best;sl.runs++;sl.best=Math.max(sl.best,d);sl.score=Math.max(sl.score,Math.floor(S.score));commit();}
}
function finish(){
if(S.snap)render();
S.mode='over';
if(MP.on)return;
record();
const d=Math.floor(S.dist),sc=Math.floor(S.score);
resultX(d);
vResult(d);
typeX(d);
makeCard(d,sc);
hud.classList.remove('on');elCap.style.opacity=0;
show('over');
}
