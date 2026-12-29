'use strict';
function MGB(k){
const u=Uint8Array.from(atob(MD[k]),c=>c.charCodeAt(0)),d=new DataView(u.buffer),nv=d.getUint32(0,true),ni=d.getUint32(4,true),ext=d.getFloat32(8,true)/32767;
const q=new Int16Array(u.buffer,12,nv*3),pos=new Float32Array(nv*3);
for(let i=0;i<pos.length;i++)pos[i]=q[i]*ext;
let o=12+nv*6;
const g=new THREE.BufferGeometry();
g.setIndex(new THREE.BufferAttribute(new Uint16Array(u.buffer,o,ni),1));o+=ni*2;
g.setAttribute('position',new THREE.BufferAttribute(pos,3));
g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(u.buffer,o,nv*3),3,true));o+=nv*3;
g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(u.buffer,o,nv*3),3,true));
g.computeBoundingSphere();
return g;
}
const ctmp=new THREE.Object3D(),ccol=new THREE.Color();
const clin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
function cook(parts,lit,raw){
 const P=[],N=[],C=[];
 for(const [geo,color,pos,rot,scl] of parts){
  const g=geo.index?geo.toNonIndexed():geo.clone();
  ctmp.position.set(...(pos||[0,0,0]));ctmp.rotation.set(...(rot||[0,0,0]));if(!rot||!rot[3])ctmp.rotation.order='XYZ';
  if(typeof scl==='number')ctmp.scale.setScalar(scl);else ctmp.scale.set(...(scl||[1,1,1]));
  ctmp.updateMatrix();g.applyMatrix4(ctmp.matrix);
  const p=g.attributes.position.array,n=g.attributes.normal.array;ccol.set(color);
  const r=raw?ccol.r:clin(ccol.r),gg=raw?ccol.g:clin(ccol.g),b=raw?ccol.b:clin(ccol.b);
  for(let i=0;i<p.length;i+=3){
   const f=lit?.62+.5*Math.max(0,n[i]*-.4+n[i+1]*.7+n[i+2]*.6):1;
   P.push(p[i],p[i+1],p[i+2]);N.push(n[i],n[i+1],n[i+2]);C.push(r*f,gg*f,b*f);
  }
 }
 const o=new THREE.BufferGeometry();
 o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));o.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
 return o;
}
const cBox=(x,y,z)=>new THREE.BoxGeometry(x,y,z),cBall=(r,a=14,b=10)=>new THREE.SphereGeometry(r,a,b),cCyl=(a,b,h,n=20,o=false)=>new THREE.CylinderGeometry(a,b,h,n,1,o),cRing=(r,t,n=28,arc=6.2832)=>new THREE.TorusGeometry(r,t,8,n,arc);

const SA=0xb8230e,CR=0xfff2dc,FC=0xe6b064,FCD=0xb87434,GR=0x4c9a38,YK=0xffb020,BK=0x241a16;
const ck=p=>{const g=cook(p,0,1);g.computeBoundingSphere();return g;};
const holes=(l,c=0xd8b878)=>l.map(([x,y,z,s])=>[cBall(s,12,8),c,[x,y,z],0,[Math.abs(x)>.5?.18:1,Math.abs(y)>.5?.18:1,Math.abs(z)>.5?.18:1]]);
const softBox=(w,h,d,q)=>{const g=new THREE.BoxGeometry(1,1,1,6,6,6),p=g.attributes.position,n=g.attributes.normal,v=new THREE.Vector3(),k=new THREE.Vector3();for(let i=0;i<p.count;i++){v.set(p.getX(i)*w,p.getY(i)*h,p.getZ(i)*d);k.set(clamp(v.x,-w/2+q,w/2-q),clamp(v.y,-h/2+q,h/2-q),clamp(v.z,-d/2+q,d/2-q));v.sub(k);if(v.length()>1e-5)v.normalize();else v.set(n.getX(i),n.getY(i),n.getZ(i));n.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,k.x+v.x*q,k.y+v.y*q,k.z+v.z*q);}return g;};
const drips=(r,n)=>[...Array(n)].map((_,i)=>{const a=i/n*TAU+.3;return[cBall(.13,8,8),0xffffff,[Math.cos(a)*r,-.5-(i%3)*.07,Math.sin(a)*r],0,[1,1.7+(i%2)*.7,1]];});
const eggHalf=[[cBall(.8,20,14),0xfffaf0,[0,0,0],0,[1,1.25,1]],[cBall(.8,20,8),SA,[0,-.12,0],0,[1.02,1.02,1.02]]];
const cCone4=(r,h)=>new THREE.ConeGeometry(r,h,10);
const LIB={
ice:[[softBox(1.08,1.02,1.08,.16),0xffffff],...holes([[.54,.2,.2,.17],[.54,-.18,-.2,.12],[-.54,.1,-.15,.18],[-.54,-.25,.25,.1],[.2,.51,-.2,.16],[-.25,.51,.2,.11],[.33,.36,.54,.08],[-.36,-.3,.54,.09],[.36,-.3,-.54,.09],[-.34,.36,-.54,.08]]),...drips(.5,9)],
snow:[[cBall(.68,24,18),0xffffff,[0,0,0],0,[1,.95,1]],...drips(.42,8)],
crys:[[cCyl(.98,.98,1.2,3),0xffffff,[0,-.1,0],[Math.PI/2,Math.PI,0]],...holes([[.12,.42,.6,.1],[-.42,-.36,.6,.12],[.5,-.38,.6,.08],[-.42,-.36,-.6,.12],[.12,.42,-.6,.1]]),...drips(.4,7)],
jelly:[[cCyl(.6,.6,1,26),0xffffff],[cCyl(.61,.61,.09,26),0xc07838,[0,.3,0]],[cCyl(.61,.61,.09,26),0xc07838,[0,-.32,0]],...drips(.5,8)],
board:[[softBox(1.32,.14,1.4,.07),0xffffff],...[-.4,0,.4].map(z=>[cBox(1.1,.02,.07),0xd8d0c8,[0,.075,z]])],
trim:[[softBox(1.4,.07,1.48,.035),0xffffff,[0,.0,0]]],
rock0:eggHalf,
rock1:[[cCyl(.36,.36,1.9,16),CR,[-.36,0,0]],[cCyl(.36,.36,1.9,16),CR,[.36,.1,.1]],[cCyl(.36,.36,1.9,16),0xffe4c0,[0,-.05,.58]],[cCyl(.375,.375,.8,16),SA,[-.36,-.5,0]],[cCyl(.375,.375,.7,16),SA,[.36,.5,.1]],[cCyl(.375,.375,.6,16),SA,[0,0,.58]]],
rock2:[[cCyl(.72,.72,1.5,22,true),0x8ac060],[cCyl(.5,.5,1.5,20,true),0xe0f0c0],[cRing(.61,.12,26),0xf4fae0,[0,.75,0],[Math.PI/2,0,0]],[cRing(.61,.12,26),0xf4fae0,[0,-.75,0],[Math.PI/2,0,0]],[cCyl(.74,.74,.6,22,true),GR,[0,.3,0]],[cCyl(.3,.3,1.3,14),0xc8e098]],
gem:[[cCyl(.46,.46,.34,3),0xffc02a,[0,-.05,0],[Math.PI/2,Math.PI,0]],[cBall(.09,8,6),0xd88a10,[.05,.08,.17],0,[1,1,.3]],[cBall(.07,8,6),0xd88a10,[-.16,-.14,.17],0,[1,1,.3]],[cBall(.09,8,6),0xd88a10,[.05,.08,-.17],0,[1,1,.3]]],
basalt:[[cCyl(.62,.62,1.7,18),CR],[cBall(.62,18,8),CR,[0,.85,0],0,[1,.35,1]],[cCyl(.65,.68,.8,18),SA,[0,-.6,0]]],
spire:[[cCyl(.05,.05,4,6),0xd8b078,[0,.3,0]],...[0,1,2].map(i=>[softBox(1.5,.55,.5,.2),i%2?0xd89a4c:FC,[(i-1)*.12,i*.72-.9,0],[0,i*.5,i%2?.22:-.22]])],
cluster:[[cRing(.75,.26,26),0x7ab84a,[0,0,0]],[cRing(.75,.14,26),0xf0f8d8,[0,0,.16]],[cRing(.4,.16,20),0xc8e098,[0,0,0]]],
stal:[[cCyl(.1,.1,4.2,8),0xd4dce0,[0,.5,0]],[cBall(.8,18,12),0xc4ccd2,[0,-1.9,0],0,[1,.65,1]],[cCyl(.16,.16,1.2,10),0x3a2a24,[0,2,0]]],
boulder:eggHalf,
pillar:[[cCyl(.8,.8,4.2,20),0xe0a048,[0,-.3,0]],[cCyl(.62,.62,4.3,18),0x1c2a1c,[0,-.3,0]],[cCyl(.5,.5,4.36,16),0xf4ecd8,[0,-.3,0]],...[0,1,2,3,4].map(i=>[cBall(.3,8,6),0xf0bc60,[Math.cos(i*1.9)*.72,-1.9+i*.8,Math.sin(i*1.9)*.72]])],
slab:[[softBox(1,2.2,.7,.16),FC],[softBox(1.02,.3,.72,.12),FCD,[0,1,0]],[softBox(1.02,.5,.72,.12),SA,[0,-.8,0]]],
bball:[[cBall(1,18,12),0x2c241e],...[...Array(14)].map((_,i)=>{const y=1-i/6.5,q=Math.sqrt(Math.max(0,1-y*y)),a=i*2.4;return[cBall(.24,7,5),0x4a3c30,[Math.cos(a)*q*.9,y*.9,Math.sin(a)*q*.9]];})],
radish:[[cCyl(1.15,1.15,.36,26),0xffd428,[0,0,0],[Math.PI/2,0,0]],[cCyl(1,1,.38,26),0xffe468,[0,0,0],[Math.PI/2,0,0]]],
whale:[[cBall(2.6,28,14),0xc8d0d6,[3.2,-.6,0],0,[1,.62,1]],[cCyl(2.35,2.35,.2,28),SA,[3.2,.75,0]],[cRing(2.5,.16,32),0xe8eef2,[3.2,.75,0],[Math.PI/2,0,0]],[cCyl(.24,.24,9,12),0xd4dce0,[-3.4,1.8,0],[0,0,Math.PI/2-.12]],[cCyl(.42,.42,2.6,14),0x2c2420,[-7,2.3,0],[0,0,Math.PI/2-.12]],[cCyl(.4,.4,1.5,12),CR,[2.4,1,.5],[0,.6,Math.PI/2]],[cCyl(.4,.4,1.5,12),CR,[3.8,1,-.6],[0,-.6,Math.PI/2]]],
volcano:[[cCyl(.86,.76,.8,40),0xe8b83a,[0,-.1,0]],[cRing(.87,.035,44),0xf8d870,[0,.3,0],[Math.PI/2,0,0]],[cCyl(.83,.83,.06,40),SA,[0,.29,0]],...[-1,1].map(s=>[cRing(.16,.035,16),0xd8a020,[s*.92,.14,0],[0,0,0]])]
};
const BOSSG=[
[[cBall(1,28,20),0xfffaf0,[0,.2,0],0,[2.3,2.9,2.3]],[cBall(1,28,14),SA,[0,-.9,0],0,[2.32,1.9,2.32]],...[-1,1].map(s=>[cCyl(.5,.5,2.2,14),CR,[s*2.8,-.2,.4],[0,0,s*.7]]),[cCyl(1.1,1.2,.9,20),0xd4dce0,[0,2.9,0]],[cBall(1.1,18,8),0xe8eef2,[0,3.3,0],0,[1,.3,1]]],
[[cCyl(.14,.14,9,8),0xd8b078,[0,0,0]],...[-2.2,-.6,1.1,2.7].map((y,i)=>[softBox(4-i*.35,1.35,3.9,.5),i%2?0xd89a4c:FC,[(i%2?.3:-.3),y,.3],[0,0,i%2?.14:-.14]]),...[-1,1].map(s=>[softBox(1.8,.5,1.2,.2),FCD,[s*2.9,.6,0],[0,0,s*.8]])],
[[cCyl(2,2,3,26),0xe0a048,[0,-.9,0],[Math.PI/2,0,0]],[cCyl(1.6,1.6,3.1,24),0x1c2a1c,[0,-.9,0],[Math.PI/2,0,0]],[cCyl(1.35,1.35,3.16,24),0xf0e8d4,[0,-.9,0],[Math.PI/2,0,0]],...[...Array(7)].map((_,i)=>[cRing(.3+i*.15,.05,18),0xc8b89a,[0,-.9,1.6]]),[cBall(1.5,18,14),0xe8ac50,[0,2.4,.4]],...[-1,1].flatMap(s=>[[cCyl(.8,.8,2.2,18),0xe0a048,[s*2.9,-.4,0],[0,0,s*.5]],[cCyl(.6,.6,2.3,18),0x1c2a1c,[s*2.9,-.4,0],[0,0,s*.5]]])],
[[cBall(2.35,24,18),0x5a2c24,[0,.2,0]],...[1,2,3].flatMap(k=>[-1,1].map(s=>[cBall(1.7-k*.22,16,12),k%2?0x4a221c:0x5a2c24,[s*(1.2+k*1.2),-.4+k*k*.32,-.3*k]])),...[-1,1].map(s=>[cCyl(.8,.8,.3,18),0xc8a090,[s*4.9,2.9,-.8],[0,0,s*.6]]),[cBall(.9,14,10),0xe8e0d4,[0,2.7,.2],0,[1.4,.45,1.2]]],
[[cBall(2,22,16),0xd8842c,[0,-.4,0],0,[1.05,1,1.05]],[cBall(1.5,20,14),0xe0943c,[0,2,.9]],...[...Array(16)].map((_,i)=>[cBall(.42,8,6),0xc87020,[Math.cos(i*2.4)*1.9,-.4+Math.sin(i*1.7)*1.4,Math.sin(i*2.4)*1.9]]),...[-1,1].flatMap(s=>[[cBall(1.1,14,10),0xd07a28,[s*2.9,.6,.2],0,[1.3,.9,.9]],[cCyl(.24,.24,1.6,10),0xfff4e4,[s*4.3,1.2,.2],[0,0,-s*1.1]],[cBall(.36,10,8),0xfff4e4,[s*4.9,1.6,.2]]]),[cCone4(.5,1.1),0xffb020,[0,1.7,2.6],[Math.PI/2,0,0]],...[-1,0,1].map(i=>[cBall(.5,10,8),0xd8281c,[0,3.5-Math.abs(i)*.2,.6+i*.6]])],
[[cBall(2.3,26,18),0xfffaf0],...[3.1,3.9].map((q,i)=>[cRing(q,.52,34),i?0xd8903a:0xe8ac50,[0,0,-.4*i]]),...[...Array(18)].map((_,i)=>[cBall(.24,7,5),0xc87828,[Math.cos(i*.35)*(i%2?3.2:4),Math.sin(i*.35)*(i%2?3.2:4),.45]])],
[[cCyl(1.7,1.5,4.4,26),0xf6faea,[0,-.4,0]],[cCyl(1.72,1.7,1.4,26),0xa8d078,[0,1.6,0]],...[-2,-1,0,1,2].map(i=>[cCyl(.12,.5,3.2,12),i%2?0x3f8a30:0x58a83c,[i*.75,3.6-Math.abs(i)*.3,0],[0,0,-i*.32]]),...[...Array(9)].map((_,i)=>[cCyl(.05,.08,1.2,6),0xf0ecd8,[(i-4)*.35,-3,.2],[0,0,(i-4)*.1]]),...[-1,1].map(s=>[cCyl(.5,.42,2.2,14),0xe8f4d0,[s*2.5,.3,.2],[0,0,s*.9]]),[cRing(1.75,.2,30),0xffc42a,[0,1,0],[Math.PI/2,0,0]]],
[[cBall(2.2,22,16),0xd8281c,[0,0,0],0,[1,.95,1.1]],[cBall(1.3,18,12),0xe84030,[0,-.6,1.7]],...[...Array(7)].map((_,i)=>[cBall(1.7-i*.2,14,10),i%2?0xb81c12:0xd8281c,[Math.sin(i*.8)*1.6,-1.6-i*.35,-1.8-i*1]]),...[-1,1].flatMap(s=>[[cCyl(.05,.42,2.2,10),GR,[s*1.2,2.6,-.2],[0,0,-s*.4]],[softBox(4.2,.2,2.6,.1),0x3f8a3a,[s*3.9,1.2,-.6],[0,0,s*.35]],[softBox(4,.24,.16,.08),0x8ac86a,[s*3.9,1.22,-.6],[0,0,s*.35]]]),[cCyl(.9,1.2,.5,14),GR,[0,2.05,-.1]]]
];
function MG(k){return MD[k]?MGB(k):ck(LIB[k]);}
