'use strict';
const look=new THREE.Vector3();
function placeCamera(dt){
const asp=camera.aspect,port=asp<1;
let fov,cy,cz,ly,lz;
if(port){fov=clamp(2*Math.atan(.42/asp)*180/Math.PI,62,84);cy=6.8;cz=10.2;ly=.2;lz=-9;}
else{fov=asp>1.9?54:60;cy=5.2;cz=9.4;ly=.8;lz=-10;}
const k=S.fever>0?1:0;
fov+=k*7-S.punch*8+(S.speed-17)*.18;
if(S.mode==='title'){ly+=port?4.6:3.2;}
camera.fov+=(fov-camera.fov)*Math.min(1,dt*8);
let sx=0,sy=0;
if(opt.shake&&S.shake>0){sx=rand(-1,1)*S.shake*.12;sy=rand(-1,1)*S.shake*.12;}
const follow=port?.82:.55;
camera.position.set(S.x*follow+sx,cy+S.y*.45+sy,cz-S.punch*1.4);
look.set(S.x*(follow+.06),ly+S.y*.6,lz);
camera.lookAt(look);
camera.rotation.z+=(opt.shake?-S.vx*.004:0);
vCam();
camera.updateProjectionMatrix();
}

function autoSteer(){
let best=null,bz=-1e9;
if(S.fever>.6){for(let i=0;i<rocks.length;i++){const o=rocks[i];if(o.on&&o.z<-3&&o.z>-45&&o.z>bz){bz=o.z;best=o;}}}
if(!best)for(let i=0;i<rows.length;i++){const o=rows[i];if(o.on&&o.z<.5&&o.z>bz){bz=o.z;best=o;}}
if(best)S.tx=clamp(best.x,-5.4,5.4);
if(BS.on)for(let i=0;i<shots.length;i++){const o=shots[i];if(o.on&&!o.fly&&o.z<1){S.tx=o.x;break;}}
}

function update(dt){
S.time+=dt;
const playing=S.mode==='play';
const auto=S.auto||S.demo;
let target=playing?Math.min(36,17+S.dist*.0085+(X.kind==='stage'?X.stage*.3:0))*(S.fever>0?1.45:1):S.mode==='title'?15:0;
if(playing){if(X.items.rocket>0)target*=1.8;if(X.items.slow>0)target*=.62;if(BS.on)target=Math.min(target,24);}
S.speed+=(target-S.speed)*Math.min(1,dt*(playing?2.5:4));
const move=S.speed*dt;
U.uScroll.value=(U.uScroll.value+move)%L;
if(playing){
S.dist+=move;
S.bonus+=S.fever>0?dt*220:0;
if(X.items.double>0)S.bonus+=move;
S.score=S.dist+S.bonus;
if(S.fever>0){S.fever-=dt;S.gauge=Math.max(0,S.fever/6.5);if(S.fever<=0){S.fever=0;S.gauge=0;S.grace=1.3;}}
if(X.items.rocket>0)S.grace=Math.max(S.grace,.8);
if(S.grace>0)S.grace-=dt;
if(S.auto){S.autoFv-=dt;if(S.autoFv<=0&&S.fever<=0){startFever(6);S.autoFv=11;}}
if(S.dist>=S.milestone){
S.milestone+=500;S.bonus+=2000;S.slow=.5;S.punch=1;S.flash=.5;
pop('🍲 국물 넘침 +2000','#ffe23d');
for(const c of craters)erupt(c,true);
geyser(-5,-22,1.8);geyser(5,-22,1.8);
for(let i=0;i<14;i++)addGem(Math.sin(i*.7)*3,-30-i*2.2,.9);
sfx('square',523,1046,.5,.2);
}
}
if(auto&&S.mode!=='dead'&&S.mode!=='over')autoSteer();
else if(playing){
const dir=(keys.r?1:0)-(keys.l?1:0)+joy.v;
if(dir)S.tx=clamp(S.tx+clamp(dir,-1,1)*14*dt,-5.6,5.6);
}
const px=S.x;
if(playing||S.mode==='title')S.x+=clamp((S.tx-S.x)*Math.min(1,dt*(auto?7:16)),-24*dt,24*dt);
S.vx+=((S.x-px)/Math.max(dt,.001)-S.vx)*Math.min(1,dt*12);
if(S.air){
S.vy-=25*dt;S.y+=S.vy*dt;
if(S.spinT>0){
S.spinT-=dt;S.spin=(1-Math.max(0,S.spinT)/.34)*TAU;
if(S.spinT<=0){S.spin=0;S.tricks++;burst(S.x,waveY(S.x,0)+S.y+.8,0,30,8,.4,1,.9,.4,3,0);}
}
if(auto&&S.spinT<=0&&S.tricks<2&&S.y>1.4)trick();
if(S.y<=0&&S.vy<0)land();
}
for(let i=0;i<rows.length;i++){const o=rows[i];if(o.on){o.z+=move;if(o.z>1)o.on=false;}}
for(let i=0;i<ramps.length;i++){
const o=ramps[i];if(!o.on)continue;
const pz=o.z;o.z+=move;
o.m.position.set(o.x,waveY(o.x,o.z),o.z);
if(playing||S.demo){if(!S.air&&pz<2&&o.z>=0&&Math.abs(o.x-S.x)<2.5){S.y=.9;launch(11.5);pop('🔺 🌀!','#8ff0ff');}}
if(o.z>16){o.on=false;o.m.visible=false;}
}
for(let i=0;i<rocks.length;i++){
const o=rocks[i];if(!o.on)continue;
const pz=o.z;o.z+=move;
o.m.position.set(o.x,waveY(o.x,o.z)+o.r*.55,o.z);
if(o.z>14){o.on=false;o.m.visible=false;continue;}
if(!playing&&!S.demo)continue;
const hzr=o.r*.75+.45,dx=Math.abs(o.x-S.x),hit=(o.r*.82+.45)*(perk.hit||1)*(X.items.tiny>0?.65:1);
if(pz<hzr&&o.z>-hzr&&dx<hit+(S.fever>0?1:0)&&S.y<o.r*1.3){
if(S.fever>0||auto||X.items.rocket>0)smash(o);
else if(S.grace<=0){if(hurt())smash(o);else{die();return;}}
continue;
}
if(playing&&!o.near&&o.z>0){o.near=true;if(dx<hit+.9&&S.y<1.5&&S.fever<=0){bump('near');comboHit(2);S.bonus+=50*(perk.near||1);pop('아슬 +'+50*(perk.near||1),'#fff');S.slow=Math.max(S.slow,.12);ringFx(S.x,waveY(S.x,0)+.5,0,0xffffff,4,.3);addGauge(.07);sfx('sine',900,1500,.12,.12);}}
}
for(let i=0;i<gems.length;i++){
const o=gems[i];if(!o.on)continue;
const pz=o.z;o.z+=move;
if((S.fever>0||X.items.magnet>0||Math.abs(o.x-S.x)<(perk.mag||0)+up('magnet')*.35+lvOf('magnet')*2.2)&&playing&&o.z>-14){o.x+=(S.x-o.x)*Math.min(1,dt*9);}
const gy=waveY(o.x,o.z)+o.y;
o.m.position.set(o.x,gy,o.z);o.m.rotation.y+=dt*4;
if(o.z>14){o.on=false;o.m.visible=false;continue;}
if((playing||S.demo)&&pz<1&&o.z>-1&&Math.abs(o.x-S.x)<1.5&&(Math.abs(o.y-(S.y+.9))<2.2||S.fever>0)){
o.on=false;o.m.visible=false;S.bonus+=30;S.taken++;bump('gem');if(playing){comboHit();X.coins+=.5*coinK();}
burst(o.x,gy,0,10,6,.35,.4,.85,1,6,2);
sfx('sine',880+(S.taken%8)*110,1760+(S.taken%8)*110,.1,.13);
if(playing)addGauge(.085);
}
}
S.nextZ+=move;
while(S.nextZ>-130){if(BS.on||X.clearT>0||(playing&&S.dist>X.nextBoss-60)||(X.goal&&S.dist>X.goal-60))S.nextZ-=14;else S.nextZ-=spawn(S.nextZ);}
updateX(dt,move);
if(S.mode==='dead'&&!X.cleared)return;
updateBanks(move);

const wy=waveY(S.x,0);
hero.position.set(S.x,wy+S.y+.05,0);
S.squashV+=(-S.squash*190-S.squashV*13)*dt;S.squash+=S.squashV*dt;
const sq=clamp(S.squash,-.55,.55);
body.scale.set(1-sq*.6,1+sq,1-sq*.3+(S.speed-17)*.006);if(X.items.tiny>0&&playing)body.scale.multiplyScalar(.6);
hero.rotation.z=-clamp(S.vx*.035,-.45,.45);
hero.rotation.y=-clamp(S.vx*.025,-.35,.35)+(S.tricks%2===0?S.spin:S.spin*-1);
hero.rotation.x=S.air?clamp(S.vy*.025,-.3,.3):(waveY(S.x,-.8)-waveY(S.x,.8))*.3;
cube.rotation.x=(S.tricks%2===1)?S.spin:0;
iceMat.emissive.setHex(perk.e);if(S.fever>0)iceMat.emissive.multiplyScalar(1.3);
if(S.mode!=='dead'&&S.mode!=='over'){
hero.visible=playing&&S.grace>0&&S.fever<=0&&S.time>1.2?((S.time*14|0)%2===0):true;
const n=(quality>1?3:6)-(S.fever>0?3:0);
if(!S.air)for(let i=0;i<n;i++){
const s=Math.random()<.5?-1:1;
const tc=trail.c[Math.random()*trail.c.length|0];
emit(S.x+s*rand(.3,.8),wy+.15,rand(.5,1.4),s*rand(1,4)-S.vx*.35,rand(2,6),S.speed*rand(.3,.8),rand(.2,.55),rand(.18,.55),tc[0],tc[1],tc[2],16);
}
if(S.fever>0)for(let i=0;i<2;i++){const h=Math.random();emit(S.x+rand(-.6,.6),wy+S.y+rand(.2,1.4),.9,rand(-1,1),rand(-1,2),S.speed*.5,.4,rand(.14,.42),h<.33?1:.2,h>.33&&h<.66?1:.35,h>.66?1:.4,0);}
}
wakeUpdate(move,wy+S.y+.12);
ghostT-=dt;
if(ghostT<=0&&(S.fever>0||S.air||Math.abs(S.vx)>7)&&hero.visible){
ghostT=.045;const g=ghosts[ghostI++%GH];g.t=.3;g.m.visible=true;g.m.position.set(S.x,wy+S.y+.85,0);g.m.rotation.copy(hero.rotation);
g.m.material.color.setHSL(S.fever>0?(S.time*1.3)%1:.12,.9,.7);
}
for(let i=0;i<GH;i++){const g=ghosts[i];if(g.t>0){g.t-=dt;g.m.position.z+=move*.12;g.m.material.opacity=Math.max(0,g.t)*.55;g.m.scale.setScalar(.7+g.t);if(g.t<=0)g.m.visible=false;}}

if(Math.random()<dt*(S.fever>0?5:1.2))erupt(craters[Math.random()*craters.length|0],false);
S.eruptT-=dt;
if(S.eruptT<=0){S.eruptT=S.fever>0?.35:rand(1,2.2);geyser((Math.random()<.5?-1:1)*rand(7,9),rand(-55,-18),S.fever>0?1.2:.8);}
if(Math.random()<dt*40)emit(rand(-14,14),rand(0,3),rand(-45,4),rand(-1,1),rand(1,3.5),S.speed*.5,rand(1,2.5),rand(.08,.22),1,.45,.08,-.4);
}

let uiT=0,lastG=-1,lastD=-1,lastS=-1,lastAir=false,lastF=false;
function frame(real){
const dt=Math.min(.05,real);
U.uTime.value+=dt;
const frozen=S.paused||MP.hold;
if(!frozen){
if(S.stop>0)S.stop-=dt;
else{
let k=1;
if(S.slow>0){S.slow-=dt;k=.4;}
const g=dt*k;
if(V.intro>0)V.intro-=dt;
update(g);vUpdate(g,S.speed*g);if(MP.on)versusStep(g);updateParts(g);
}
if(S.mode==='dead'){S.dead-=dt;if(S.dead<=0){if(cam){record();startRun();}else finish();}}
S.shake=Math.max(0,S.shake-dt*2.6);
S.flash=Math.max(0,S.flash-dt*2.8);
S.punch=Math.max(0,S.punch-dt*1.8);
if(S.capT>0){S.capT-=dt;if(S.capT<=0)elCap.style.opacity=0;}
}
U.uFever.value+=((S.fever>0?1:0)-U.uFever.value)*Math.min(1,dt*5);
placeCamera(dt);
uiT-=dt;
if(uiT<=0){
uiT=.08;
const d=S.dist|0,s=S.score|0;
if(d!==lastD){lastD=d;elDist.textContent=d+'m';}
if(s!==lastS){lastS=s;elScore.textContent='★ '+s;}
}
const gv=S.gauge*100|0;
if(gv!==lastG){lastG=gv;gaugeFill.style.transform='scaleX('+gv/100+')';}
if(uiT===.08)hudX();
const fv=S.fever>0;
if(fv!==lastF){lastF=fv;elGauge.classList.toggle('fv',fv);}
if(S.air!==lastAir){lastAir=S.air;elTrick.classList.toggle('air',S.air);}
}
function render(){
compMat.uniforms.fl.value=opt.flash?clamp(S.flash,0,1):0;
compMat.uniforms.sp.value=S.mode==='play'?clamp((S.speed-23)/18,0,1):0;
const bloom=opt.bloom&&quality<3;
gfx.blur=S.mode==='play'?clamp((S.speed-24)/50,0,.25)+(S.fever>0?.25:0):0;steam.update(U.uTime.value);gfx.before(rtScene);
renderer.setRenderTarget(rtScene);renderer.render(scene,camera);gfx.after(rtScene);
if(bloom){
brightMat.uniforms.t.value=rtScene.texture;pass(brightMat,rtA);
blurMat.uniforms.t.value=rtA.texture;blurMat.uniforms.d.value.set(1/rtA.width,0);pass(blurMat,rtB);
blurMat.uniforms.t.value=rtB.texture;blurMat.uniforms.d.value.set(0,1/rtA.height);pass(blurMat,rtA);
blurMat.uniforms.t.value=rtA.texture;blurMat.uniforms.d.value.set(1.5/rtC.width,0);pass(blurMat,rtD);
blurMat.uniforms.t.value=rtD.texture;blurMat.uniforms.d.value.set(0,1.5/rtC.height);pass(blurMat,rtC);
}
compMat.uniforms.t.value=rtScene.texture;compMat.uniforms.b1.value=rtA.texture;compMat.uniforms.b2.value=rtC.texture;compMat.uniforms.bl.value=bloom?1:0;
pass(compMat,null);
if(S.snap){S.snap=false;coverDraw(shotCv.getContext('2d'),canvas,1080,1350);}
}

let last=0;
function loop(now){
requestAnimationFrame(loop);
const real=last?(now-last)/1000:.016;last=now;
frame(real);render();
if(!cam)GFX.tick(real);
}
