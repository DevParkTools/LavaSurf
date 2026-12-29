'use strict';
const addMat=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false});
const HZ={
roller:{n:6,r:1.1,h:1.9,name:'굴러오는 달걀',i:'🥚'},
pillar:{n:8,r:1,h:9,name:'김 기둥',i:'♨️'},
meteor:{n:10,r:1.3,h:3,name:'낙하 단무지',i:'🟡'},
mine:{n:10,r:.8,h:1.8,name:'통후추 지뢰',i:'⚫'},
wall:{n:10,r:1,h:2.6,name:'어묵 관문',i:'🍢'},
whirl:{n:4,r:2.4,h:.5,name:'국물 소용돌이',i:'🌀'},
snake:{n:4,r:1,h:1.8,name:'당면 뱀',i:'🍜'}
};
const gPillar=new THREE.CylinderGeometry(.9,1.15,9,14,1,true),gRing=new THREE.RingGeometry(.9,1.35,28).rotateX(-Math.PI/2),gBall=new THREE.IcosahedronGeometry(1,1),gSpike=new THREE.ConeGeometry(.2,.7,5),gBox=MG('slab'),gRock=MG('bball'),gRadish=MG('radish'),gTor=new THREE.TorusGeometry(1,.14,6,30).rotateX(Math.PI/2),gSeg2=new THREE.SphereGeometry(.62,14,10);
const mPillar=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}),mCore=new THREE.MeshBasicMaterial({color:0xfff4e0,transparent:true,opacity:.6,depthWrite:false}),mRing=addMat(0xff2040,.9),mMine=new THREE.MeshPhongMaterial({vertexColors:true,color:0xffffff,emissive:0x100804,shininess:80}),mSpike=new THREE.MeshBasicMaterial({color:0xd8281c}),mWall=new THREE.ShaderMaterial({uniforms:U,vertexColors:true,vertexShader:rockMat.vertexShader,fragmentShader:rockMat.fragmentShader}),mWhirl=new THREE.MeshBasicMaterial({color:0xffe0b0,transparent:true,opacity:.75}),mSnake=new THREE.MeshPhongMaterial({color:0xe8dcc0,emissive:0x3a3020,shininess:120,transparent:true,opacity:.88}),mMeteor=new THREE.MeshPhongMaterial({vertexColors:true,color:0xffffff,emissive:0x3a2800});
const hz=[];
const part=(g,m,p,x,y,z)=>{const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);p.add(o);return o;};
for(const type in HZ)for(let i=0;i<HZ[type].n;i++){
const g=new THREE.Group(),o={type,g,a:null,b:null,segs:[],on:false,x:0,x0:0,z:0,t:0,w:1,v:0,near:false};
if(type==='roller'){o.a=part(rockGeos[0],rockMat,g,0,1,0);}
else if(type==='pillar'){o.a=part(gPillar,mPillar,g,0,4.5,0);part(gPillar,mCore,o.a,0,0,0).scale.set(.45,1,.45);o.b=part(gRing,mRing,g,0,.45,0);}
else if(type==='meteor'){o.a=part(gRadish,mMeteor,g);o.b=part(gRing,mRing,g,0,.45,0);}
else if(type==='mine'){o.a=new THREE.Group();g.add(o.a);part(gRock,mMine,o.a).scale.setScalar(.62);for(let k=0;k<8;k++){const s=part(gSpike,mSpike,o.a),a=k/8*TAU,up=k%2?.5:-.2;s.position.set(Math.cos(a)*.75,up,Math.sin(a)*.75);s.lookAt(Math.cos(a)*3,up*4,Math.sin(a)*3);s.rotateX(Math.PI/2);}}
else if(type==='wall'){o.a=part(gBox,mWall,g,0,1.1,0);o.b=part(gBox,mCore,g,0,2.45,0);}
else if(type==='whirl'){o.a=new THREE.Group();o.a.position.y=.5;g.add(o.a);for(let k=1;k<4;k++)part(gTor,mWhirl,o.a).scale.setScalar(k*.75);}
else for(let k=0;k<6;k++){const s=part(gSeg2,mSnake,g);s.scale.setScalar(1.15-k*.11);o.segs.push(s);if(!k){part(eyeGeo,white,s,-.3,.25,.5);part(eyeGeo,white,s,.3,.25,.5);}}
g.visible=false;scene.add(g);hz.push(o);
}
function addHz(type,x,z,w){
for(let i=0;i<hz.length;i++){
const o=hz[i];if(o.on||o.type!==type)continue;
o.on=true;o.x=o.x0=x;o.z=z;o.t=rand(0,6);o.w=w||1;o.v=0;o.near=false;o.g.visible=true;o.g.position.set(x,waveY(x,z),z);
if(type==='wall'){o.a.scale.x=o.w;o.b.scale.set(o.w,.12,1);}
if(type==='meteor'){o.a.position.y=30;o.a.scale.setScalar(1.1);}
if(type==='pillar'){o.a.scale.set(1,.01,1);o.a.position.y=0;}
ST.seen[type]=1;
return o;
}
return null;
}
