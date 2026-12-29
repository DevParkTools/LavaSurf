'use strict';
const craters=[];
{
const mat=new THREE.ShaderMaterial({uniforms:U,vertexColors:true,vertexShader:`varying vec2 vU;varying vec3 vC,vN;void main(){vC=color;vN=normal;vU=vec2(atan(position.z,position.x)/6.28318,position.y+.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
fragmentShader:`uniform vec3 uFog;varying vec2 vU;varying vec3 vC,vN;void main(){vec3 n=normalize(vN);float d=max(0.,dot(n,normalize(vec3(-.5,.5,.8))));vec3 c=vC*(.6+.5*d)+.25*pow(d,18.);c=mix(c,uFog,.38);gl_FragColor=vec4(c,1.0);}`});
const volcanoGeo=MG('volcano');
const defs=[[-62,-190,38,46],[48,-230,50,62],[-135,-170,44,36],[140,-180,46,42],[-10,-300,70,58]];
for(const d of defs){
const m=new THREE.Mesh(volcanoGeo,mat);m.scale.set(d[2],d[3],d[2]);
m.position.set(d[0],d[3]*.42-13,d[1]);scene.add(m);
craters.push(new THREE.Vector3(d[0],d[3]*.75-12,d[1]));
}
}

const dummy=new THREE.Object3D();
const BN=70;
const banks=new THREE.InstancedMesh(MG('basalt'),new THREE.MeshLambertMaterial({color:0xffffff,vertexColors:true}),BN);
const bankData=[];
for(let i=0;i<BN;i++)bankData.push({x:(i%2?1:-1)*rand(8.2,12),z:-150+(i>>1)*4.6,sx:rand(1,2.4),sy:rand(.8,4),r:rand(0,6)});
banks.frustumCulled=false;scene.add(banks);
function updateBanks(move){
for(let i=0;i<BN;i++){
const b=bankData[i];b.z+=move;if(b.z>14)b.z-=161;
dummy.position.set(b.x,waveY(b.x,b.z),b.z);dummy.rotation.set(b.r*.3,b.r,b.r*.2);dummy.scale.set(b.sx,b.sy,b.sx*1.2);dummy.updateMatrix();
banks.setMatrixAt(i,dummy.matrix);
}
banks.instanceMatrix.needsUpdate=true;
}
