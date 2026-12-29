'use strict';
const BOSSES=[
{n:'대왕 삶은 달걀',i:'🥚',c:0xffffff,hp:6,atk:['rock','meteor'],gap:1.5},
{n:'어묵꼬치 장군',i:'🍢',c:0xffffff,hp:7,atk:['snake','pillar'],gap:1.5},
{n:'김말이 골렘',i:'🍙',c:0xffffff,hp:8,atk:['wall','rock'],gap:1.6},
{n:'순대 대마왕',i:'🌭',c:0xffffff,hp:8,atk:['roller','mine'],gap:1.35},
{n:'치킨 대장',i:'🍗',c:0xffffff,hp:9,atk:['meteor','pillar'],gap:1.1},
{n:'양파링 외눈이',i:'🧅',c:0xffffff,hp:10,atk:['whirl','mine','meteor'],gap:1.15},
{n:'대파 여왕',i:'👑',c:0xffffff,hp:11,atk:['mine','pillar','wall'],gap:1.15},
{n:'청양고추 용',i:'🐉',c:0xffffff,hp:14,atk:['meteor','snake','roller','pillar','wall'],gap:1}
];
const bossMat=new THREE.MeshPhongMaterial({color:0xffffff,emissive:0x333333,shininess:70,vertexColors:true});
const bossEyeMat=new THREE.MeshBasicMaterial({color:0xffffff});
const bossGroups=BOSSG.map((list,i)=>{
const g=new THREE.Group();
part(ck(list),bossMat,g);
const ez=i===5?2.35:i===2||i===6?1.9:2.5,ey=i===4?2.1:i===1?1.2:i===2?2.5:.4;
for(const sx of i===5?[0]:[-.65,.65]){const e=part(eyeGeo,bossEyeMat,g,sx,ey,ez);e.scale.setScalar(i===5?6:2.6);part(eyeGeo,black,e,0,0,.1).scale.setScalar(.5);}
g.visible=false;scene.add(g);return g;
});
const BS={on:false,id:0,hp:0,t:0,atk:0,orb:0,z:-90,hit:0,n:0};
