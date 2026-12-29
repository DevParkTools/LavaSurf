'use strict';
const stage=$('stage'),canvas=$('gl');
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
renderer.outputColorSpace=THREE.LinearSRGBColorSpace;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(60,1,.1,600);
const FOG=new THREE.Color(0x3a0705);
scene.fog=new THREE.FogExp2(FOG,.0085);
scene.add(new THREE.HemisphereLight(0xfffaf0,0xe0a888,2.05));
const sun=new THREE.DirectionalLight(0xfff0d8,1.8);
sun.position.set(-4,9,5);
scene.add(sun);

function noiseTex(){
const N=256,data=new Uint8Array(N*N*4);
const grid=(p,s)=>{const g=new Float32Array(p*p);for(let i=0;i<p*p;i++)g[i]=Math.random();return(x,y)=>{const fx=x*p/N,fy=y*p/N,ix=fx|0,iy=fy|0;let tx=fx-ix,ty=fy-iy;tx=tx*tx*(3-2*tx);ty=ty*ty*(3-2*ty);const a=g[iy%p*p+ix%p],b=g[iy%p*p+(ix+1)%p],c=g[(iy+1)%p*p+ix%p],d=g[(iy+1)%p*p+(ix+1)%p];return(a+(b-a)*tx)*(1-ty)+(c+(d-c)*tx)*ty;};};
const o=[grid(8),grid(16),grid(32),grid(64)];
const P=9,pts=new Float32Array(P*P*2);
for(let i=0;i<pts.length;i++)pts[i]=Math.random();
for(let y=0;y<N;y++)for(let x=0;x<N;x++){
const n=o[0](x,y)*.5+o[1](x,y)*.27+o[2](x,y)*.15+o[3](x,y)*.08;
const u=x/N*P+(o[1](x,y)-.5)*.5,v=y/N*P+(o[2](x,y)-.5)*.5,cu=Math.floor(u),cv=Math.floor(v);
let d1=9,d2=9;
for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const gx=cu+i,gy=cv+j,k=(((gy%P)+P)%P*P+((gx%P)+P)%P)*2;const d=Math.hypot(gx+pts[k]-u,gy+pts[k+1]-v);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}
const q=(y*N+x)*4;data[q]=n*255;data[q+1]=clamp((d2-d1)*1.6,0,1)*255;data[q+2]=o[2](x,y)*255;data[q+3]=255;
}
const t=new THREE.DataTexture(data,N,N);
t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
return t;
}
const noise=noiseTex();
const flowTex=(()=>{
const N=128,h=new Float32Array(N*N),data=new Uint8Array(N*N*4),src=noise.image.data;
for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;for(let j=-3;j<4;j++)for(let i=-3;i<4;i++)s+=src[(((y+j)&(N-1))*2*N*2+((x+i)&(N-1))*2)*4];h[y*N+x]=s/49/255;}
for(let y=0;y<N;y++)for(let x=0;x<N;x++){
const dx=h[y*N+(x+1&N-1)]-h[y*N+(x-1&N-1)],dy=h[(y+1&N-1)*N+x]-h[(y-1&N-1)*N+x],q=(y*N+x)*4;
data[q]=clamp(.5+dy*9,0,1)*255;data[q+1]=clamp(.5-dx*9,0,1)*255;data[q+2]=clamp(Math.hypot(dx,dy)*16,0,1)*255;data[q+3]=255;
}
const t=new THREE.DataTexture(data,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t;
})();
const steamSun=new THREE.Vector3(-.35,.24,-1).normalize();
const steam=GX.clouds({renderer,sun:steamSun,cover:.55,scale:1.1});
const U={uFlow:{value:flowTex},gxCl:steam.tex,uSd:{value:steamSun},uTime:{value:0},uScroll:{value:0},uFever:{value:0},uNoise:{value:noise},uFog:{value:FOG},uAmp:{value:1},uRock:{value:new THREE.Color(0xff6b08)},uCrust:{value:new THREE.Color(0x16050a)},uHotA:{value:new THREE.Color(0xbf0f00)},uHotB:{value:new THREE.Color(0xff6b05)},uHotC:{value:new THREE.Color(0xffdb59)},uSkyA:{value:new THREE.Color(0x9e1705)},uSkyB:{value:new THREE.Color(0x29030a)},uSkyC:{value:new THREE.Color(0x040006)}};
const FOGF=`float fogf(float d){return 1.0-exp(-d*d*0.00011);}`;

const lavaGeo=new THREE.PlaneGeometry(90,190,72,190);
lavaGeo.rotateX(-Math.PI/2);lavaGeo.translate(0,0,-75);
const lava=new THREE.Mesh(lavaGeo,new THREE.ShaderMaterial({uniforms:U,vertexShader:`
uniform float uTime,uScroll,uAmp;varying vec3 vP;varying float vD,vH;
void main(){vec3 p=position;float wz=p.z-uScroll;float h=sin(wz*.22)*.35+sin(wz*.09+p.x*.35)*.4+sin(p.x*.6+uTime*1.7)*.15;h*=uAmp;p.y=h;vH=h;vP=vec3(p.x,h,wz);vec4 mv=modelViewMatrix*vec4(p,1.0);vD=-mv.z;gl_Position=projectionMatrix*mv;}`,
fragmentShader:`
uniform float uTime,uFever;uniform sampler2D uNoise,uFlow;uniform vec3 uFog,uCrust,uHotA,uHotB,uHotC;varying vec3 vP;varying float vD,vH;${FOGF}
vec2 hh(vec2 p){p=mod(p,vec2(157.07963*2.,628.31853));return fract(sin(vec2(dot(p,vec2(12.9,78.2)),dot(p,vec2(39.3,11.1))))*4375.85);}
float bub(vec2 p,float t,out float rim){vec2 id=floor(p),q=fract(p)-.5;vec2 h=hh(id);float ph=fract(h.x*7.+t*(.25+h.y*.3)),s=.34*ph*step(.55,h.y);vec2 o=(h-.5)*.4;float d=length(q-o);rim=smoothstep(.05,.0,abs(d-s))*step(.03,s)*(1.-smoothstep(.85,1.,ph));return (1.-smoothstep(s-.03,s,d))*step(.03,s)*(1.-smoothstep(.85,1.,ph));}
void main(){vec2 uv=vec2(vP.x,vP.z)/39.269908;
vec2 warp=texture2D(uNoise,uv*2.0+vec2(uTime*.021,uTime*.013)).rb-.5;
vec3 fw=texture2D(uFlow,uv).rgb;vec2 fl=(fw.rg-.5)*.34+vec2(0.,.05);
float p0=fract(uTime*.22),p1=fract(uTime*.22+.5),pw=abs(p0*2.-1.);
vec4 a=mix(texture2D(uNoise,uv+warp*.08-fl*p0),texture2D(uNoise,uv+warp*.08-fl*p1+.37),pw);
vec4 b=mix(texture2D(uNoise,uv*3.0-warp*.1-fl*2.2*p0),texture2D(uNoise,uv*3.0-warp*.1-fl*2.2*p1+.61),pw);
float n=a.r*.6+b.r*.4;
vec3 c=mix(uCrust,uHotA,smoothstep(.28,.5,n+vH*.12));c=mix(c,uHotB,smoothstep(.5,.74,n+vH*.16)*.75);
float gl=smoothstep(.0,.05,abs(b.r-a.b))*0.+smoothstep(.045,.0,abs(b.r-.5-a.b*.12));c+=uHotC*.22*gl*smoothstep(-.4,.7,vH);
float rm;float bb=bub(vP.xz*.55,uTime,rm);c=mix(c,uHotB*1.05,bb*.55);c+=uHotC*rm*.5;
bb=bub(vP.xz*1.3+3.7,uTime*1.4,rm);c=mix(c,uHotB,bb*.4);c+=uHotC*rm*.35;
c+=uHotC*.2*smoothstep(.35,.8,fw.b)*smoothstep(.5,.72,b.r);vec2 fk=hh(floor(vP.xz*mat2(.8,.6,-.6,.8)*5.));c=mix(c,uCrust*.7,step(.985,fk.x)*.55);c=mix(c,vec3(.45,.68,.25),step(.992,fk.y)*.8);
float edge=smoothstep(5.9,6.6,abs(vP.x))*(1.0-smoothstep(6.6,7.6,abs(vP.x)));
c=mix(c,uHotC,edge*(.55+.2*sin(vP.z*1.3+uTime*2.0)+.25*b.r));
c=mix(c,c*vec3(1.12,1.02,.7)+vec3(.1,.05,.0),uFever*.5);
gl_FragColor=vec4(mix(c,uFog,fogf(vD)*.92),1.0);}`}));
lava.frustumCulled=false;scene.add(lava);
const waveY=(x,z)=>{const wz=z-U.uScroll.value;return(Math.sin(wz*.22)*.35+Math.sin(wz*.09+x*.35)*.4+Math.sin(x*.6+U.uTime.value*1.7)*.15)*U.uAmp.value;};

const sky=new THREE.Mesh(new THREE.SphereGeometry(450,32,20),new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,depthWrite:false,vertexShader:`varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
fragmentShader:`uniform float uTime,uFever;uniform vec3 uFog,uSkyA,uSkyB,uSkyC,uHotB,uSd;varying vec3 vP;${GX.CLOUD}${GX.SCATTER}
void main(){vec3 n=normalize(vP);float y=n.y;
vec3 c=mix(uSkyA,uSkyB,smoothstep(0.0,.3,y));c=mix(c,uSkyC,smoothstep(.25,.85,y));
c=gxScatter(c,n,uSd,uSkyA,uSkyA,.8);vec2 cl=gxCloud(n);c=mix(c,mix(uSkyB*.86,vec3(1.,.985,.96),smoothstep(.05,.8,cl.x)),cl.y*.8);
c=mix(c,c*vec3(1.1,1.,.75)+vec3(.08,.04,0.),uFever*.6);
gl_FragColor=vec4(mix(c,uFog,smoothstep(.04,-.02,y)),1.0);}`}));
sky.frustumCulled=false;sky.renderOrder=-1;scene.add(sky);
