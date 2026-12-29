'use strict';
const PN=2600;
const P={pos:new Float32Array(PN*4),col:new Float32Array(PN*4),vel:new Float32Array(PN*3),life:new Float32Array(PN),max:new Float32Array(PN),size:new Float32Array(PN),grav:new Float32Array(PN),n:0,cap:PN};
const pgeo=new THREE.PlaneGeometry(1,1);
const aPos=new THREE.InstancedBufferAttribute(P.pos,4).setUsage(THREE.DynamicDrawUsage);
const aCol=new THREE.InstancedBufferAttribute(P.col,4).setUsage(THREE.DynamicDrawUsage);
pgeo.setAttribute('aPos',aPos);pgeo.setAttribute('aCol',aCol);
const parts=new THREE.InstancedMesh(pgeo,new THREE.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`
attribute vec4 aPos,aCol;varying vec2 vU;varying vec4 vC;void main(){vU=position.xy*2.0;vC=aCol;vec4 mv=viewMatrix*vec4(aPos.xyz,1.0);mv.xy+=position.xy*aPos.w;gl_Position=projectionMatrix*mv;}`,
fragmentShader:`varying vec2 vU;varying vec4 vC;void main(){float d=1.0-dot(vU,vU);if(d<=0.0)discard;gl_FragColor=vec4(vC.rgb*(.78+.3*d)+.25*smoothstep(.75,1.,1.-length(vU-vec2(-.3,.35))),smoothstep(0.,.35,d)*vC.a*.92);}`}),PN);
parts.frustumCulled=false;parts.count=0;parts.renderOrder=3;scene.add(parts);
function emit(x,y,z,vx,vy,vz,life,size,r,g,b,grav){
size*=.6;
if(P.n>=P.cap)return;
const i=P.n++,p=i*4,v=i*3;
P.pos[p]=x;P.pos[p+1]=y;P.pos[p+2]=z;P.col[p]=r;P.col[p+1]=g;P.col[p+2]=b;
P.vel[v]=vx;P.vel[v+1]=vy;P.vel[v+2]=vz;P.life[i]=P.max[i]=life;P.size[i]=size;P.grav[i]=grav;
P.pos[p+3]=size;P.col[p+3]=1;
}
function updateParts(dt){
for(let i=P.n-1;i>=0;i--){
P.life[i]-=dt;
const p=i*4,v=i*3;
if(P.life[i]<=0){
const j=--P.n;
if(i!==j){
for(let k=0;k<4;k++){P.pos[p+k]=P.pos[j*4+k];P.col[p+k]=P.col[j*4+k];}
for(let k=0;k<3;k++)P.vel[v+k]=P.vel[j*3+k];
P.life[i]=P.life[j];P.max[i]=P.max[j];P.size[i]=P.size[j];P.grav[i]=P.grav[j];
}
continue;
}
P.vel[v+1]-=P.grav[i]*dt;
P.pos[p]+=P.vel[v]*dt;P.pos[p+1]+=P.vel[v+1]*dt;P.pos[p+2]+=P.vel[v+2]*dt;
const k=P.life[i]/P.max[i];
P.pos[p+3]=P.size[i]*(.35+.65*k);P.col[p+3]=Math.min(1,k*1.8);
}
parts.count=P.n;aPos.needsUpdate=true;aCol.needsUpdate=true;
}
function burst(x,y,z,n,sp,size,r,g,b,grav,vz){
n=Math.ceil(n*.5);
for(let i=0;i<n;i++){const a=rand(0,TAU),e=rand(-.4,1),s=rand(sp*.3,sp);emit(x,y,z,Math.cos(a)*s,e*s,Math.sin(a)*s+vz,rand(.35,1),size*rand(.5,1.4),r,g,b,grav);}
}
function geyser(x,z,power){
for(let i=0;i<40*power;i++){const w=rand(-1,1);emit(x+w*.4,0,z+rand(-.4,.4),w*2*power,rand(6,19)*power,rand(-1,1)+S.speed,rand(.7,1.5),rand(.3,1.1)*power,1,rand(.2,.65),.03,14);}
}
function erupt(c,big){
for(let i=0;i<(big?70:26);i++)emit(c.x+rand(-3,3),c.y,c.z,rand(-13,13),rand(12,big?42:28),rand(-6,6),rand(1.2,2.8),rand(2,big?7:4.5),1,rand(.22,.6),.04,15);
}
