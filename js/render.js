'use strict';
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));
const qScene=new THREE.Scene(),qCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
quad.frustumCulled=false;qScene.add(quad);
const QV=`varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.0,1.0);}`;
const brightMat=new THREE.ShaderMaterial({uniforms:{t:{value:null},uFever:U.uFever},vertexShader:QV,depthTest:false,fragmentShader:`uniform sampler2D t;uniform float uFever;varying vec2 vU;void main(){vec3 c=texture2D(t,vU).rgb;float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.02,1.7,m),1.0);}`});
const blurMat=new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()}},vertexShader:QV,depthTest:false,fragmentShader:`uniform sampler2D t;uniform vec2 d;varying vec2 vU;void main(){vec3 c=texture2D(t,vU).rgb*.227;c+=(texture2D(t,vU+d*1.385).rgb+texture2D(t,vU-d*1.385).rgb)*.316;c+=(texture2D(t,vU+d*3.23).rgb+texture2D(t,vU-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.0);}`});
const compMat=new THREE.ShaderMaterial({uniforms:{t:{value:null},b1:{value:null},b2:{value:null},bl:{value:1},fl:{value:0},sp:{value:0},uTime:U.uTime,uFever:U.uFever},vertexShader:QV,depthTest:false,fragmentShader:`
uniform sampler2D t,b1,b2;uniform float bl,fl,sp,uTime,uFever;varying vec2 vU;
void main(){vec2 u=vU;u.x+=sin(u.y*38.0+uTime*6.0)*.0006*smoothstep(.45,.75,u.y)*(1.0-smoothstep(.75,.95,u.y));
vec2 d=u-.5;float r=dot(d,d);vec3 c=texture2D(t,u).rgb;
float ab=r*(.002+.003*uFever);c.r=mix(c.r,texture2D(t,u-d*ab).r,.8);c.b=mix(c.b,texture2D(t,u+d*ab).b,.8);
c+=(texture2D(b1,u).rgb*.32+texture2D(b2,u).rgb*.36)*bl;
float a=atan(d.y,d.x);float line=step(.93,fract(sin(floor(a*60.0)*91.7+floor(uTime*18.0)*7.3)*4375.5))*smoothstep(.12,.42,r);
c+=vec3(1.0,.8,.6)*line*sp*.09;
c=c/(1.0+max(c-.9,0.0)*.7);
c*=1.0-r*.22;c=mix(c,vec3(1.0,.9,.75),fl*.08);
gl_FragColor=vec4(c,1.0);}`});
const floatOK=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float');
const RTopt=d=>({type:floatOK?THREE.HalfFloatType:THREE.UnsignedByteType,depthBuffer:d});
const rtScene=new THREE.WebGLRenderTarget(4,4,RTopt(true));
const rtA=new THREE.WebGLRenderTarget(4,4,RTopt(false)),rtB=new THREE.WebGLRenderTarget(4,4,RTopt(false)),rtC=new THREE.WebGLRenderTarget(4,4,RTopt(false)),rtD=new THREE.WebGLRenderTarget(4,4,RTopt(false));
let quality=0,W=1,H=1,cam=0;
const gfx=GX.attach({renderer,camera,comp:compMat,src:'t',uv:'vU',ao:.75,aoRadius:1.1,aoFar:70,aoColor:0x4a1206});gfx.y=.56;
const wakeLine=GX.ribbons({scene,count:2,length:16,width:.12,alpha:.45,step:.3});
function wakeUpdate(move,y){
wakeLine.shift(0,0,move);
const c=trail.c[0],on=hero.visible&&S.mode!=='over'&&S.mode!=='dead';
for(let i=0;i<2;i++){const s=i*2-1;wakeLine.color(i,Math.min(1,c[0]*.6+.4),Math.min(1,c[1]*.6+.35),Math.min(1,c[2]*.6+.3));wakeLine.size(i,S.fever>0?.22:.12);if(on)wakeLine.push(i,S.x+s*.42,y,1);else wakeLine.fade(i);}
wakeLine.flush(camera);
}
function pass(mat,target){quad.material=mat;renderer.setRenderTarget(target);renderer.render(qScene,qCam);}
function setBuffer(w,h){
W=w;H=h;renderer.setPixelRatio(1);renderer.setSize(w,h,false);
const samples=[4,4,2,0][quality];
if(rtScene.samples!==samples){rtScene.dispose();rtScene.samples=samples;}
rtScene.setSize(w,h);
rtA.setSize(Math.max(1,w>>2),Math.max(1,h>>2));rtB.setSize(rtA.width,rtA.height);
rtC.setSize(Math.max(1,w>>3),Math.max(1,h>>3));rtD.setSize(rtC.width,rtC.height);
}
let cw=1,ch=1;
function resize(){
const vw=innerWidth,vh=innerHeight;
let w=vw,h=vh;
if(cam){
const a=cam===1?1:9/16;
w=Math.min(vw,vh*a);h=w/a;
}
cw=w;ch=h;
stage.style.width=w+'px';stage.style.height=h+'px';stage.style.left=(vw-w)/2+'px';stage.style.top=(vh-h)/2+'px';
if(cam)setBuffer(1080,cam===1?1080:1920);
else{
const pr=GFX.ratio(w,h);
setBuffer(Math.round(w*pr),Math.round(h*pr));
}
camera.aspect=w/h;camera.updateProjectionMatrix();
const btn=$('cambtn');
btn.style.display=cam&&(vw-w>=110||vh-h>=110)?'block':'none';
drag.id=-1;joyReset();
}
function setCam(v){cam=v;document.body.classList.toggle('cam',!!cam);if(cam&&(S.mode==='title'||S.mode==='over'||S.paused)){S.paused=false;startRun();}else if(!cam&&S.mode==='over')show('over');resize();}
function setQuality(q){quality=q;P.cap=[PN,1600,1000,700][q];if(P.n>P.cap)P.n=P.cap;resize();}
