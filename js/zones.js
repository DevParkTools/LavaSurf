'use strict';
const ZONES=[
{n:'떡볶이 국물',i:'🌶️',crust:7998724,h1:12853258,h2:15749660,h3:16758888,sa:16768168,sb:16035952,sc:13662272,fog:16170120,rock:0xffffff,deco:['cone','ball'],dc:0xffffff,boss:0},
{n:'로제 협곡',i:'🍅',crust:12079162,h1:15238242,h2:16299158,h3:16773340,sa:16770268,sb:16037044,sc:13138576,fog:16305344,rock:0xffffff,deco:['cone','octa'],dc:0xffffff,boss:1},
{n:'짜장 동굴',i:'⚫',crust:1313286,h1:3416079,h2:6044194,h3:13671008,sa:16773320,sb:15253624,sc:11037744,fog:15256728,rock:0xffffff,deco:['cyl','stal'],dc:0xffffff,boss:2},
{n:'카레 늪',i:'🍛',crust:10115584,h1:14193167,h2:15906872,h3:16773288,sa:14217436,sb:9226416,sc:4164218,fog:14213296,rock:0xffffff,deco:['ball','octa'],dc:0xffffff,boss:3},
{n:'간장 떡볶이 궁',i:'🫕',crust:4202506,h1:8800790,h2:12615728,h3:16769184,sa:16048312,sb:12099688,sc:5925436,fog:14731408,rock:0xffffff,deco:['cyl','arch'],dc:0xffffff,boss:4},
{n:'크림 설원',i:'🥛',crust:13679768,h1:15786696,h2:16775402,h3:16777215,sa:15004410,sb:10275044,sc:5935808,fog:15002860,rock:0xffffff,deco:['cone','ball'],dc:0xffffff,boss:5},
{n:'마라 화원',i:'🌺',crust:5899272,h1:11015184,h2:14694428,h3:16756800,sa:15245488,sb:10111616,sc:3808336,fog:13138056,rock:0xffffff,deco:['octa','arch'],dc:0xffffff,boss:6},
{n:'불닭 용광로',i:'🔥',crust:2097668,h1:6949382,h2:12592136,h3:16747040,sa:16751184,sb:9053204,sc:2361352,fog:11026464,rock:0xffffff,deco:['octa','arch','cyl'],dc:0xffffff,boss:7}
];
const PAL={crust:'uCrust',h1:'uHotA',h2:'uHotB',h3:'uHotC',sa:'uSkyA',sb:'uSkyB',sc:'uSkyC'};
const tmpC=new THREE.Color();
let zoneNow=0;
function applyZone(i,k){
const z=ZONES[i];
for(const key in PAL){U[PAL[key]].value.lerp(tmpC.setHex(z[key]),k);}
FOG.lerp(tmpC.setHex(z.fog),k);scene.fog.color.copy(FOG);
U.uRock.value.lerp(tmpC.setHex(z.rock),k);
}

const decoGeo={cone:MG('spire'),octa:MG('cluster'),stal:MG('stal'),ball:MG('boulder'),cyl:MG('pillar'),arch:new THREE.TorusGeometry(8.6,.45,8,32,Math.PI)};
const decos=[];
const DN=22;
for(const name in decoGeo){
const mat=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x000000,flatShading:name==='arch',vertexColors:name!=='arch'});
const mesh=new THREE.InstancedMesh(decoGeo[name],mat,name==='arch'?6:DN);
mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh);
const data=[];
for(let i=0;i<mesh.count;i++)data.push({x:(i%2?1:-1)*rand(9,17),z:-150+i*(161/mesh.count),s:rand(.6,1.7),r:rand(0,6)});
decos.push({name,mesh,mat,data});
}
let decoZone=-1;
function setDeco(i){
if(decoZone===i)return;decoZone=i;
const z=ZONES[i];
for(let k=0;k<decos.length;k++){const d=decos[k];d.mesh.visible=z.deco.indexOf(d.name)>=0;d.mat.color.setHex(z.dc);d.mat.emissive.setHex(z.dc).multiplyScalar(.05);}
}
function updateDeco(move){
for(let k=0;k<decos.length;k++){
const d=decos[k];if(!d.mesh.visible)continue;
for(let i=0;i<d.data.length;i++){
const o=d.data[i];o.z+=move;if(o.z>14)o.z-=161;
let y=o.s;
if(d.name==='arch'){dummy.position.set(0,-1,o.z);dummy.rotation.set(0,0,0);dummy.scale.set(1,1.4,1);}
else{
if(d.name==='stal')y=9+o.s*2;else if(d.name==='octa')y=2.5+Math.sin(U.uTime.value+o.r)*.7;else if(d.name==='cyl')y=o.s*2;
dummy.position.set(o.x,y,o.z);dummy.rotation.set(0,o.r+(d.name==='octa'?U.uTime.value*.4:0),d.name==='cone'?(o.r-3)*.06:0);dummy.scale.setScalar(o.s);
}
dummy.updateMatrix();d.mesh.setMatrixAt(i,dummy.matrix);
}
d.mesh.instanceMatrix.needsUpdate=true;
}
}
