'use strict';
const foe=hero.clone(true);
foe.traverse(o=>{if(!o.isMesh)return;const m=o.material;o.material=new THREE.MeshBasicMaterial({color:m.color?m.color.clone():0xffffff,map:m.map||null,vertexColors:!!m.vertexColors,transparent:true,opacity:.55,depthWrite:false});});
foe.visible=false;scene.add(foe);
const foeAt={x:0,d:0,y:0,seen:false};
function versusStep(dt){
const r=MP.match&&MP.match.rival;
foe.visible=false;
if(!r||!MP.match.live||r.done)return;
const e=r.extra,d=e&&Number.isFinite(e.d)?e.d:r.score,x=e&&Number.isFinite(e.x)?clamp(e.x,-6,6):Math.sin(S.time*.9)*3.6,y=e&&Number.isFinite(e.y)?clamp(e.y,0,12):0;
if(!foeAt.seen){foeAt.seen=true;foeAt.d=d;foeAt.x=x;}
foeAt.d+=S.speed*dt;foeAt.d+=(d-foeAt.d)*Math.min(1,dt*2.5);foeAt.x+=(x-foeAt.x)*Math.min(1,dt*7);foeAt.y+=(y-foeAt.y)*Math.min(1,dt*9);
const z=S.dist-foeAt.d;
if(z<-70||z>7)return;
foe.visible=true;foe.position.set(foeAt.x,waveY(foeAt.x,z)+foeAt.y,z);
}
const AI_BASE=[22,42,80],AI_LIVE=AI_BASE.slice();
const versus=DPMulti.setup({
game:'LavaSurf',title:'냄비 탈출 대결',desc:'같은 냄비에서 먼저 튀겨지면 집니다. 90초를 둘 다 버티면 더 멀리 간 치즈가 이깁니다. 400m마다 상대 앞에 통후추를 뿌립니다.',
rule:'survive',time:90,unit:'m',aiScore:[2000,2350,2700],aiSurvive:AI_LIVE,attackEvery:400,attackText:'상대가 통후추를 뿌렸습니다',
theme:{accent:'#d8261a',accentInk:'#ffffff',bg:'#fff4e0',ink:'#4a140c',line:'#7a1a10'},
onPrepare(m){versusOn(m);for(let i=0;i<3;i++)AI_LIVE[i]=AI_BASE[i]*(m.ai?aiTune.of(m):1);initAudio();cam&&setCam(0);S.slot=-1;S.auto=false;S.paused=false;X.kind='vs';foeAt.seen=false;foeAt.d=0;startRun();},
onStart(){MP.hold=false;},
getScore:()=>Math.floor(S.dist),
getExtra:()=>({x:Math.round(S.x*100)/100,y:Math.round(S.y*100)/100,d:Math.round(S.dist*10)/10}),
onAttack(n){for(let i=0;i<Math.min(6,n*3);i++){let x=rand(-5.4,5.4);if(Math.abs(x-S.safe)<2.2)x=S.safe>0?S.safe-3:S.safe+3;addHz('mine',x,-44-i*7);}},
onEnd(r,m){aiTune.end(r,m);MP.hold=true;foe.visible=false;},
onExit(){versusOff();foe.visible=false;S.paused=false;toTitle();}
});
$('bVersus').onclick=()=>versus.open();
