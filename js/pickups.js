'use strict';
const ITEMS={
magnet:{i:'🧲',n:'자석',d:9,c:'#ff5a7a'},
shield:{i:'🛡️',n:'방패',d:0,c:'#6ad8ff'},
double:{i:'✖️',n:'점수 2배',d:10,c:'#ffd23d'},
rocket:{i:'🚀',n:'로켓',d:3.5,c:'#ff8a3d'},
slow:{i:'⏳',n:'느린 시간',d:6,c:'#b59cff'},
tiny:{i:'🐜',n:'꼬마',d:9,c:'#7dff9a'},
bomb:{i:'💥',n:'싹쓸이',d:0,c:'#ff4a2a'},
coin:{i:'💰',n:'보물',d:0,c:'#ffe23d'}
};
const ITEM_KEYS=Object.keys(ITEMS);
const icons={};
for(const k of ITEM_KEYS){
const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
x.fillStyle=ITEMS[k].c;x.beginPath();x.arc(64,64,58,0,TAU);x.fill();x.lineWidth=8;x.strokeStyle='#fff';x.stroke();
x.font='68px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(ITEMS[k].i,64,70);
icons[k]=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthWrite:false});
}
const orbMat=new THREE.MeshPhongMaterial({color:0xfffaf0,emissive:0x4a4030,shininess:90});
const picks=[],shots=[];
for(let i=0;i<8;i++){const s=new THREE.Sprite(icons.magnet);s.scale.setScalar(1.5);s.visible=false;scene.add(s);picks.push({s,on:false,x:0,z:0,k:'magnet'});}
for(let i=0;i<8;i++){const s=new THREE.Mesh(gBall,orbMat);s.scale.setScalar(.55);s.visible=false;scene.add(s);shots.push({s,on:false,fly:false,x:0,y:0,z:0});}
function addPick(k,x,z){for(let i=0;i<picks.length;i++){const o=picks[i];if(o.on)continue;o.on=true;o.k=k;o.x=x;o.z=z;o.s.material=icons[k];o.s.visible=true;o.s.position.set(x,waveY(x,z)+1.2,z);return;}}
const bubble=new THREE.Mesh(new THREE.SphereGeometry(1.25,20,14),new THREE.MeshPhongMaterial({color:0xe8f8ff,transparent:true,opacity:.3,shininess:140,depthWrite:false}));bubble.position.y=.85;bubble.visible=false;hero.add(bubble);
