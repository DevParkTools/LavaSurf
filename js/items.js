'use strict';
const rockGeos=[MG('rock0'),MG('rock1'),MG('rock2')];
const rockMat=new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,vertexColors:true,vertexShader:`varying vec3 vP,vN,vV,vC;varying float vD;void main(){vC=color;vP=position;vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=-mv.xyz;vD=-mv.z;gl_Position=projectionMatrix*mv;}`,
fragmentShader:`uniform float uTime;uniform sampler2D uNoise;uniform vec3 uFog,uRock;varying vec3 vP,vN,vV,vC;varying float vD;${FOGF}
void main(){vec3 n=normalize(vN);float r=pow(1.0-abs(dot(n,normalize(vV))),2.0);float g=texture2D(uNoise,vP.xy*.42+vP.z*.23).g;float crack=1.0-smoothstep(0.0,.22,g);
vec3 c=vC*uRock*(.62+.45*max(0.0,dot(n,normalize(vec3(-.3,.8,.5)))))+vec3(1.,.9,.75)*r*.22+.0*crack;c+=.35*pow(max(0.,dot(reflect(-normalize(vec3(-.3,.8,.5)),n),normalize(vV))),24.);
gl_FragColor=vec4(mix(c,uFog,fogf(vD)),1.0);}`});
const rocks=[];
for(let i=0;i<48;i++){const m=new THREE.Mesh(rockGeos[i%3],rockMat);m.visible=false;scene.add(m);rocks.push({m,x:0,z:0,r:1,on:false,near:false});}
const gemGeo=MG('gem');
const gemMat=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true});
const haloMat=new THREE.MeshBasicMaterial({color:0xffb020,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false});
const gems=[];
for(let i=0;i<70;i++){const m=new THREE.Mesh(gemGeo,gemMat),h=new THREE.Mesh(gemGeo,haloMat);h.scale.setScalar(1.7);m.add(h);m.scale.y=1.35;m.visible=false;scene.add(m);gems.push({m,x:0,z:0,y:0,on:false});}
const rampGeo=new THREE.BufferGeometry();
rampGeo.setAttribute('position',new THREE.Float32BufferAttribute([-2,0,2,2,0,2,2,1.3,-2,-2,0,2,2,1.3,-2,-2,1.3,-2,-2,0,2,-2,1.3,-2,-2,0,-2,2,0,2,2,0,-2,2,1.3,-2],3));
rampGeo.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0],2));
const rampMat=new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
fragmentShader:`uniform float uTime;varying vec2 vU;void main(){float s=smoothstep(.5,.56,fract((vU.y-abs(vU.x-.5)*.6)*3.0-uTime*2.5));float e=step(.46,abs(vU.x-.5))+step(.96,vU.y);vec3 c=mix(vec3(.9,.68,.38),vec3(1.,.95,.84),s*step(.01,vU.y));c=mix(c,vec3(.7,.42,.18),min(1.0,e));gl_FragColor=vec4(c,1.0);}`});
const ramps=[];
for(let i=0;i<6;i++){const m=new THREE.Mesh(rampGeo,rampMat);m.visible=false;scene.add(m);ramps.push({m,x:0,z:0,on:false});}
const rows=[];
for(let i=0;i<24;i++)rows.push({z:0,x:0,on:false});

const free=a=>{for(let i=0;i<a.length;i++)if(!a[i].on)return a[i];return null;};
function addRock(x,z,r){const o=free(rocks);if(!o)return;o.on=true;o.near=false;o.x=x;o.z=z;o.r=r;o.m.visible=true;o.m.scale.set(r,r*rand(.9,1.4),r);o.m.rotation.set(rand(0,6),rand(0,6),rand(0,6));o.m.position.set(x,waveY(x,z)+r*.55,z);}
function addGem(x,z,y){const o=free(gems);if(!o)return;o.on=true;o.x=x;o.z=z;o.y=y;o.m.visible=true;o.m.position.set(x,waveY(x,z)+y,z);}
function addRamp(x,z){const o=free(ramps);if(!o)return;o.on=true;o.x=x;o.z=z;o.m.visible=true;o.m.position.set(x,waveY(x,z),z);}
function addRow(x,z){const o=free(rows);if(!o)return;o.on=true;o.x=x;o.z=z;}
function clearItems(){
for(const a of[rocks,gems,ramps]){for(const o of a){o.on=false;o.m.visible=false;}}
for(const o of rows)o.on=false;
}

const S={mode:'title',demo:true,auto:false,slot:-1,x:0,tx:0,vx:0,y:0,vy:0,air:false,speed:16,dist:0,score:0,bonus:0,gauge:0,fever:0,grace:0,time:0,nextZ:-20,safe:0,rowN:0,spin:0,spinT:0,tricks:0,squash:0,squashV:0,shake:0,flash:0,stop:0,slow:0,punch:0,paused:false,dead:0,milestone:500,eruptT:0,capT:0,autoFv:9,newBest:false,taken:0,snap:false,tainted:false};

function spawn(z){
const n=S.rowN++,diff=clamp(S.dist/2500,0,1),sp=S.speed;
const shift=3.2;
S.safe=clamp(S.safe+rrand(-shift,shift),-4.4,4.4);
let gap=Math.max(12,sp*.72);
if(n===0){for(let i=0;i<8;i++)addGem(0,z-i*2.4,.9);S.safe=0;gap=24;}
else if(n===2||(n>3&&n%6===2)){
S.safe=clamp(S.safe,-3.8,3.8);
addRamp(S.safe,z);
for(let i=1;i<5;i++){const t=i*.19;addGem(S.safe,z-sp*t,1.3+11*t-11*t*t);}
addRock(S.safe<0?S.safe+4.4:S.safe-4.4,z,1.1);
gap=sp*1.15+10;
}else if(n<5){
for(let i=0;i<5;i++)addGem(S.safe,z-i*2,.9);
if(n>1)addRock(S.safe>0?S.safe-3.6:S.safe+3.6,z-4,1.1);
gap=18;
}else{
const count=1+(rng()<.45+diff*.4?1:0)+(rng()<diff*.8?1:0)+(rng()<.5?1:0);
let placed=0;
for(let i=0;i<14&&placed<count;i++){
const x=rrand(-5.6,5.6),r=rrand(.8,1.25+diff*.3);
if(Math.abs(x-S.safe)<r+1.35)continue;
addRock(x,z+rrand(-1.5,1.5),r);placed++;
}
if(rng()<.6)for(let i=0;i<3;i++)addGem(S.safe,z-i*2,.9);
}
addRow(S.safe,z);
if(n!==2&&!(n>3&&n%6===2))spawnExtra(z,n,S.safe,sp);
return gap;
}
