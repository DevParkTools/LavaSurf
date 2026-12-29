'use strict';
const SCENES=[
{x:0,y:0,f:1,cp:[0,5,9],lk:[0,1,-9],rocks:[[-2,-7,1.3],[2.5,-11,1.2],[0,-17,1.4]],boom:[[-1.5,1.2,-6],[2,1.5,-10]]},
{x:-1,y:4.2,spin:2.4,cp:[3,3.5,7],lk:[-1,4,-4],ramp:[-1,3],gems:5,boom:[]},
{x:2,y:0,roll:-.35,cp:[-1.5,2.2,6],lk:[1.5,1.2,-6],rocks:[[-.8,-5,1.2],[4.6,-9,1],[-3,-14,1.5]],gey:[[-6.5,-12],[7,-20]],boom:[]},
{x:0,y:0,cp:[0,14,8],lk:[0,0,-8],rocks:[[-3.5,-6,1.2],[3,-11,1.4],[-1,-19,1.1],[4,-22,1]],gems:9,boom:[]},
{x:-2.5,y:2.6,spin:4,f:1,cp:[-5.5,3,3.5],lk:[-1.5,2.4,-2],gey:[[6,-8],[8,-18]],boom:[[1,1,-6]]},
{x:0,y:0,cp:[0,2.4,8.5],lk:[0,6,-20],gey:[[-5,-14],[5,-14],[-7,-26],[7,-26]],big:1,boom:[]},
{x:1.5,y:0,cp:[2.6,2,-4.5],lk:[1.2,1.1,2],boom:[],trail:1},
{x:0,y:0,cp:[0,4,11],lk:[0,3,-14],ramp:[0,-9],gems:7,big:1,gey:[[-8,-18],[8,-18]],boom:[]}
];
let shotUrls=[];
function takeShots(){
initAudio();
S.demo=true;S.mode='shot';
const oq=quality;quality=0;setBuffer(1080,1080);camera.aspect=1;
shotUrls=[];
const box=$('shots');box.textContent='';
SCENES.forEach((sc,i)=>{
resetRun();P.cap=PN;S.speed=22;zoneNow=i;applyZone(i,1);setDeco(i);updateDeco(0);
U.uScroll.value=(i*71.3)%L;U.uTime.value=3+i*2.7;
clearItems();
S.x=sc.x;S.y=sc.y;if(i===2||i===6){BS.on=false;const bg=bossGroups[i];for(const o of bossGroups)o.visible=o===bg;bossMat.color.setHex(BOSSES[i].c);bossMat.emissive.setHex(BOSSES[i].c).multiplyScalar(.07);bg.position.set(i===2?1:-1,4.5,-20);bg.rotation.set(0,i===2?-.3:.3,0);bg.scale.setScalar(1);}S.fever=sc.f?5:0;U.uFever.value=sc.f?1:0;
for(const r of sc.rocks||[])addRock(r[0],r[1],r[2]);
if(sc.ramp)addRamp(sc.ramp[0],sc.ramp[1]);
for(let g=0;g<(sc.gems||0);g++)addGem(sc.x+Math.sin(g*.8)*1.5,-3-g*2.2,.9);
if(sc.big)for(const c of craters)erupt(c,true);
for(let f=0;f<40;f++){
if(f===22)for(const g of sc.gey||[])geyser(g[0],g[1],1.3);
if(f===28)for(const b of sc.boom){burst(b[0],b[1],b[2],90,13,.8,1,.45,.05,9,0);burst(b[0],b[1],b[2],30,7,1.8,1,.85,.35,2,0);}
const wy=waveY(S.x,0);
if(!sc.y)for(let n=0;n<6;n++){const s=n%2?1:-1;emit(S.x+s*rand(.3,.8),wy+.15,rand(.5,1.4),s*rand(1,5),rand(2,7),rand(2,12),rand(.2,.55),rand(.18,.55),1,rand(.25,.75),.03,16);}
else emit(S.x+rand(-.8,.8),wy+S.y+rand(-.5,.8),rand(0,2.5),rand(-1,1),rand(-3,0),rand(1,5),rand(.3,.7),rand(.2,.5),.35,.85,1,2);
if(f%3===0)emit(rand(-12,12),rand(0,3),rand(-30,2),0,rand(1,3),2,2,rand(.08,.25),1,.45,.08,-.4);
updateParts(1/60);
}
updateBanks(0);
const wy=waveY(S.x,0);
hero.visible=true;hero.position.set(S.x,wy+S.y+.05,0);body.scale.set(1,1,1);cube.rotation.x=0;
hero.rotation.set(0,sc.spin||0,sc.roll||0);
for(let g=0;g<GH;g++){const gh=ghosts[g];const k=g+1;gh.m.visible=!!(sc.f||sc.y||sc.trail)&&g<6;gh.m.position.set(S.x-Math.sin(k*.3)*(sc.trail?k*.25:k*.05),wy+S.y+.85-(sc.y?k*.22:0),k*.55);gh.m.rotation.copy(hero.rotation);gh.m.material.opacity=.22*(1-g/6);gh.m.material.color.setHSL(sc.f?g/6:.12,.9,.7);gh.m.scale.setScalar(1-g*.08);}
camera.fov=62;camera.position.set(sc.cp[0],sc.cp[1],sc.cp[2]);look.set(sc.lk[0],sc.lk[1],sc.lk[2]);camera.lookAt(look);camera.updateProjectionMatrix();
S.flash=0;S.mode='shot';
render();
const url=canvas.toDataURL('image/png');
shotUrls.push(url);
const img=document.createElement('img');img.src=url;img.alt=String(i+1);img.onclick=()=>download(url,'tteok_surf_'+(i+1)+'.png');box.appendChild(img);
});
quality=oq;P.cap=[PN,1600,1000,700][oq];U.uFever.value=0;
toTitle();resize();show('gallery');
}
$('tshot').onclick=takeShots;
$('saveall').onclick=()=>shotUrls.forEach((u,i)=>setTimeout(()=>download(u,'tteok_surf_'+(i+1)+'.png'),i*250));
$('gclose').onclick=()=>{shotUrls=[];$('shots').textContent='';show('title');};
