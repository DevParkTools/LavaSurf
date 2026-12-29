'use strict';
const CHARS=[
{n:'모짜렐라',i:'🧀',c:0xffe9a8,e:0x3a2400,b:0xd8281c,geo:0,acc:'',cost:0,p:'기본 치즈'},
{n:'체다',i:'🟧',c:0xffb030,e:0x4a2000,b:0xffffff,geo:0,acc:'ears',cost:150,p:'게이지 +15%',gauge:1.15},
{n:'부라타',i:'⚪',c:0xfffdf4,e:0x302a20,b:0x3f8a3a,geo:1,acc:'antenna',cost:300,p:'자석 범위 +',mag:2.6},
{n:'고다',i:'🌕',c:0xffd05a,e:0x4a2c00,b:0xc8281c,geo:1,acc:'fin',cost:450,p:'동전 +30%',coin:1.3},
{n:'블루치즈',i:'🔵',c:0xcfe0ea,e:0x1c2c44,b:0x3a5aa8,geo:0,acc:'horn',cost:700,p:'작은 몸집',hit:.82},
{n:'크림치즈',i:'🥯',c:0xffffff,e:0x3a342c,b:0xe87a9a,geo:1,acc:'cap',cost:900,p:'방패 1장 시작',shield:1},
{n:'리코타',i:'☁️',c:0xfff4e4,e:0x3a2c20,b:0x8ab4d8,geo:1,acc:'halo',cost:1200,p:'아이템 +40%',item:1.4},
{n:'조각 치즈',i:'🔺',c:0xffc83a,e:0x4a2800,b:0x2f8f63,geo:2,acc:'',cost:1600,p:'묘기 점수 +50%',trick:1.5},
{n:'금박 파마산',i:'👑',c:0xffd24a,e:0x6a4000,b:0xd01850,geo:0,acc:'crown',cost:2200,p:'피버 +2초',fever:2},
{n:'딸기치즈',i:'🍓',c:0xff9ab0,e:0x5a1428,b:0xfff23a,geo:2,acc:'antenna',cost:3000,p:'아슬 점수 3배',near:3},
{n:'구워먹는 치즈',i:'🔥',c:0xe89a4a,e:0x4a1c00,b:0xffe000,geo:3,acc:'horn',cost:4000,p:'게이지 +30%',gauge:1.3},
{n:'트러플 치즈',i:'🍄',c:0xd8c8a0,e:0x2c2014,b:0x5a3a28,geo:3,acc:'halo',cost:6000,p:'방패·피버+·동전+',shield:1,fever:1.5,coin:1.3}
];
const BOARDS=[
{n:'사각어묵',i:'🍢',c:0xe8b468,r:0xa8642a,s:[1,1,1.9],cost:0},
{n:'나무주걱',i:'🥄',c:0xb87840,r:0x6a3a18,s:[.9,1,2.3],cost:120},
{n:'깻잎',i:'🌿',c:0x3f8a3a,r:0x8ac86a,s:[1.1,1,1.7],cost:250},
{n:'분홍소시지',i:'🌸',c:0xf59ab0,r:0xffffff,s:[1.25,1.4,1.6],cost:400},
{n:'부엌칼',i:'🔪',c:0xd8e0e6,r:0xffffff,s:[.7,1,2.6],cost:600},
{n:'단무지',i:'🟡',c:0xffd83a,r:0xfff4a0,s:[1.15,1,1.8],cost:800},
{n:'김말이',i:'🍙',c:0x2a3028,r:0xe8b050,s:[1,1,2.1],cost:1100},
{n:'황금 뒤집개',i:'🟨',c:0xf0b020,r:0xfff0a0,s:[1.05,1,2],cost:1500},
{n:'초록 접시',i:'🟢',c:0x7ad0a8,r:0xffffff,s:[1.35,.8,1.35],cost:2000},
{n:'나무젓가락',i:'🥢',c:0xe8c890,r:0xd8281c,s:[.9,1,2.8],cost:3000}
];
const TRAILS=[
{n:'국물',i:'🌶️',c:[[.95,.35,.08],[.85,.16,.04]],cost:0},{n:'치즈',i:'🧀',c:[[1,.85,.35],[1,.95,.7]],cost:100},{n:'대파',i:'🌿',c:[[.35,.7,.25],[.9,1,.8]],cost:200},
{n:'딸기우유',i:'🍓',c:[[1,.6,.7],[1,.85,.9]],cost:350},{n:'포도맛',i:'🍇',c:[[.55,.25,.75],[.8,.55,.95]],cost:500},{n:'참기름',i:'✨',c:[[.95,.7,.15],[1,.9,.5]],cost:900},
{n:'소다',i:'🥤',c:[[.3,.7,.95],[.85,.97,1]],cost:1300},{n:'무지개',i:'🌈',c:[[1,.15,.2],[1,.8,.1],[.2,1,.3],[.2,.6,1],[.7,.3,1]],cost:2500}
];
const SHOP={c:CHARS,b:BOARDS,t:TRAILS};
const geos=[iceGeo,MG('snow'),MG('crys'),MG('jelly')];
const accMat=new THREE.MeshLambertMaterial({color:0xffd020,emissive:0x604000});
const accs={};
{
const mk=(k,f)=>{const g=new THREE.Group();f(g);g.visible=false;cube.add(g);accs[k]=g;};
const cone=new THREE.ConeGeometry(.16,.45,8);
mk('crown',g=>{part(MG('crown'),new THREE.MeshPhongMaterial({color:0xffd020,emissive:0x604000,specular:0xffffff,shininess:80,vertexColors:true}),g,0,.95,0);});
mk('ears',g=>{for(const s of[-1,1])part(dotGeo,band.material,g,s*.4,.68,0).scale.set(4.5,6,3);});
mk('antenna',g=>{part(new THREE.CylinderGeometry(.03,.03,.5,6),white,g,0,.82,0);part(dotGeo,accMat,g,0,1.12,0).scale.setScalar(3);});
mk('horn',g=>{for(const s of[-1,1])part(cone,accMat,g,s*.36,.75,0).rotation.z=-s*.5;});
mk('fin',g=>{part(cone,band.material,g,0,.75,0).scale.set(.4,1.4,2.2);});
mk('cap',g=>{part(new THREE.SphereGeometry(.45,14,8,0,TAU,0,Math.PI/2),band.material,g,0,.52,0);part(dotGeo,white,g,0,1,0).scale.setScalar(2.6);});
mk('halo',g=>{part(new THREE.TorusGeometry(.42,.06,8,28).rotateX(Math.PI/2),accMat,g,0,1,0);});
}

const blank=()=>({best:0,score:0,runs:0,coins:0,own:{c:[0],b:[0],t:[0]},eq:{c:0,b:0,t:0},st:{},got:[],stars:[],seen:{},daily:'',dbest:0,xp:0,lv:1,up:{},album:{},att:{last:0,n:0},hist:[],chestN:0});
let prof=blank();
let ST=prof;
let perk=CHARS[0],trail=TRAILS[0];
function useProfile(i){
const p=i>=0&&save.slots[i];
if(p){const d=blank();for(const k in d)if(p[k]===undefined)p[k]=d[k];prof=ST=p;}else prof=ST=blank();
equip();
}
function equip(){
const c=CHARS[prof.eq.c]||CHARS[0],b=BOARDS[prof.eq.b]||BOARDS[0];
perk=c;trail=TRAILS[prof.eq.t]||TRAILS[0];
ice.geometry=geos[c.geo];iceMat.color.setHex(c.c);iceMat.emissive.setHex(c.e);band.material.color.setHex(c.b);band.material.emissive.setHex(c.b).multiplyScalar(.4);
band.visible=tail.visible=c.geo===0;
for(const [m,z] of faceParts)m.position.z=z*[1,1.15,1.16,1][c.geo];
for(const k in accs)accs[k].visible=k===c.acc;
board.material.color.setHex(b.c);rim.material.color.setHex(b.r);board.scale.set(b.s[0],b.s[1],b.s[2]);rim.scale.set(b.s[0],b.s[1],b.s[2]);
}
