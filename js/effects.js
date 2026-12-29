'use strict';
const rings=[];
const gShock=new THREE.RingGeometry(.82,1,40).rotateX(-Math.PI/2);
for(let i=0;i<10;i++){const m=new THREE.Mesh(gShock,addMat(0xffffff,0));m.visible=false;m.frustumCulled=false;scene.add(m);rings.push({m,t:0,d:1,s:1});}
let ringI=0;
function ringFx(x,y,z,color,size,dur){const o=rings[ringI++%rings.length];o.t=0;o.d=dur||.55;o.s=size||6;o.m.position.set(x,y,z);o.m.material.color.setHex(color);o.m.visible=true;o.m.scale.setScalar(.2);}

const bolts=[];
const gBolt=new THREE.BoxGeometry(.16,1,.16),mBolt=addMat(0xcfe8ff,.95);
const bA=new THREE.Vector3(),bB=new THREE.Vector3(),bD=new THREE.Vector3(),UPV=new THREE.Vector3(0,1,0);
for(let i=0;i<3;i++){const g=new THREE.Group(),seg=[];for(let k=0;k<9;k++){const m=new THREE.Mesh(gBolt,mBolt);g.add(m);seg.push(m);}g.visible=false;scene.add(g);bolts.push({g,seg,t:0});}
let boltI=0;
function boltFx(x,y,z,w){
const o=bolts[boltI++%3];o.t=.16;o.g.visible=true;
bA.set(x+rand(-3,3),24,z-rand(0,4));
for(let k=0;k<9;k++){
const f=(k+1)/9;
bB.set(x+(k<8?rand(-1,1):0),24+(y-24)*f,z+(k<8?rand(-.8,.8):0));
const m=o.seg[k];bD.subVectors(bB,bA);const len=bD.length();
m.position.addVectors(bA,bB).multiplyScalar(.5);m.scale.set(w||1,len,w||1);m.quaternion.setFromUnitVectors(UPV,bD.normalize());
bA.copy(bB);
}
}

const blades=[];
const mBlade=new THREE.MeshBasicMaterial({color:0xe8c890}),gBlade=new THREE.OctahedronGeometry(.34,0);
for(let i=0;i<3;i++){const m=new THREE.Mesh(gBlade,mBlade);m.scale.set(.6,.35,2);m.visible=false;scene.add(m);blades.push(m);}

const whale=new THREE.Group();
{
part(MG('whale'),new THREE.MeshPhongMaterial({color:0xffffff,emissive:0x101010,specular:0xffffff,shininess:80,vertexColors:true}),whale);
whale.visible=false;scene.add(whale);
}

const gate=new THREE.Group(),gateRings=[];
for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(5.6,.24,8,40),addMat(0xffffff,.5));m.material.color.setHSL(i/9,1,.55);gate.add(m);gateRings.push(m);}
gate.visible=false;scene.add(gate);
let gateZ=0,gateOn=false;

const flag=new THREE.Group();
{
part(new THREE.TorusGeometry(7.4,.22,8,40,Math.PI),addMat(0xffd23d,.85),flag);
const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');
x.font='900 84px Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffe23d';x.strokeStyle='#3a0600';x.lineWidth=10;const t=rival?'⚔️ 친구 기록':'🏁 내 최고';x.strokeText(t,256,64);x.fillText(t,256,64);
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthWrite:false}));s.scale.set(6,1.5,1);s.position.y=6.4;flag.add(s);
flag.visible=false;scene.add(flag);
}
