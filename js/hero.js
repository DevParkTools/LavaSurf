'use strict';
const hero=new THREE.Group(),body=new THREE.Group(),cube=new THREE.Group();
const iceGeo=MG('ice');
const iceMat=new THREE.MeshPhongMaterial({color:0x9fe6ff,emissive:0x1d6a9c,specular:0x6a5a40,shininess:50,vertexColors:true});
const ice=new THREE.Mesh(iceGeo,iceMat);
cube.add(ice);
const black=new THREE.MeshBasicMaterial({color:0x2c1408}),white=new THREE.MeshBasicMaterial({color:0xffffff}),eyeGeo=new THREE.SphereGeometry(.13,12,10),dotGeo=new THREE.SphereGeometry(.045,8,6);
for(const s of[-1,1]){
const e=new THREE.Mesh(eyeGeo,black);e.position.set(s*.23,.1,-.56);e.scale.set(1,1.25,.5);cube.add(e);
const d=new THREE.Mesh(dotGeo,white);d.position.set(s*.23+.04,.16,-.64);cube.add(d);
const e2=e.clone();e2.position.z=.56;cube.add(e2);
const d2=d.clone();d2.position.z=.64;cube.add(d2);
}
const blush=new THREE.MeshBasicMaterial({color:0xff6f9c}),mouthGeo=new THREE.TorusGeometry(.11,.028,6,12,Math.PI).rotateZ(Math.PI);
for(const z of[-.6,.6]){const m=new THREE.Mesh(mouthGeo,black);m.position.set(0,-.07,z);cube.add(m);for(const x of[-.38,.38]){const c=new THREE.Mesh(eyeGeo,blush);c.position.set(x,-.07,z*.95);c.scale.set(.85,.5,.3);cube.add(c);}}
const faceParts=cube.children.slice(1).map(m=>[m,m.position.z]);
const band=new THREE.Mesh(new THREE.BoxGeometry(1.2,.13,1.2),new THREE.MeshLambertMaterial({color:0xff2d6f,emissive:0x70082a}));
band.position.y=.4;cube.add(band);
const tail=new THREE.Mesh(new THREE.ConeGeometry(.13,.7,6),band.material);
tail.position.set(.45,.45,.85);tail.rotation.x=1.5;cube.add(tail);
cube.position.y=.82;body.add(cube);
const board=new THREE.Mesh(MG('board'),new THREE.MeshPhongMaterial({color:0xe8b468,specular:0x40301c,shininess:30,vertexColors:true}));
board.scale.set(1,1,1.9);board.position.y=.1;body.add(board);
const rim=new THREE.Mesh(MG('trim'),new THREE.MeshBasicMaterial({color:0x6fe8ff,vertexColors:true,side:THREE.DoubleSide}));
rim.scale.set(1,1,1.9);rim.position.y=.1;body.add(rim);
hero.add(body);scene.add(hero);

const GH=9,ghosts=[];
for(let i=0;i<GH;i++){
const m=new THREE.Mesh(iceGeo,new THREE.MeshBasicMaterial({color:0xffe090,transparent:true,opacity:0,depthWrite:false}));
m.visible=false;scene.add(m);ghosts.push({m,t:0});
}
let ghostI=0,ghostT=0;
