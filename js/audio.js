'use strict';
const AC=window.AudioContext||window.webkitAudioContext;
let ac=null,master,voices=[],noises=[],vi=0,ni=0,seqT=0,step=0;
function initAudio(){
if(ac){if(ac.state==='suspended')ac.resume();return;}
if(!AC)return;
ac=new AC();
master=ac.createGain();master.gain.value=opt.snd?.7:0;master.connect(ac.destination);
for(let i=0;i<10;i++){const o=ac.createOscillator(),g=ac.createGain();g.gain.value=0;o.connect(g);g.connect(master);o.start();voices.push({o,g});}
const buf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=buf.getChannelData(0);
for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
for(let i=0;i<4;i++){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;s.loop=true;f.type='bandpass';f.Q.value=.8;g.gain.value=0;s.connect(f);f.connect(g);g.connect(master);s.start();noises.push({f,g});}
seqT=ac.currentTime+.1;
setInterval(sequence,40);
}
function tone(v,type,f0,f1,dur,vol,at){
v.o.type=type;
v.o.frequency.cancelScheduledValues(at);v.o.frequency.setValueAtTime(f0,at);v.o.frequency.exponentialRampToValueAtTime(f1,at+dur);
v.g.gain.cancelScheduledValues(at);v.g.gain.setValueAtTime(0,at);v.g.gain.linearRampToValueAtTime(vol,at+.008);v.g.gain.exponentialRampToValueAtTime(.001,at+dur);v.g.gain.setValueAtTime(0,at+dur+.005);
}
function sfx(type,f0,f1,dur,vol,delay){if(!ac||S.demo)return;tone(voices[4+(vi++%6)],type,f0,f1,dur,vol,ac.currentTime+(delay||0));}
function hiss(freq,dur,vol,at){
if(!ac||S.demo)return;
const n=noises[ni++%3],t=at||ac.currentTime;
n.f.frequency.setValueAtTime(freq,t);n.g.gain.cancelScheduledValues(t);n.g.gain.setValueAtTime(vol,t);n.g.gain.exponentialRampToValueAtTime(.001,t+dur);n.g.gain.setValueAtTime(0,t+dur+.005);
}
const BASS=[55,55,65.4,55,73.4,55,82.4,65.4],LEAD=[440,523,659,880,659,523,587,698,880,1175,880,698,392,494,587,784];
function sequence(){
if(!ac||ac.state!=='running')return;
if(!opt.bgm){seqT=ac.currentTime+.05;return;}
if(seqT<ac.currentTime)seqT=ac.currentTime+.05;
while(seqT<ac.currentTime+.18){
const fv=S.fever>0,len=fv?.11:.135,live=S.mode==='play'&&!S.paused;
if(step%4===0&&live)tone(voices[0],'sine',150,42,.16,.6,seqT);
if(step%2===0){const f=BASS[(step>>2)%8];tone(voices[1],'sawtooth',f*(step%4===2?2:1),f*.98,len*1.8,live?.13:.08,seqT);}
if(fv||(live?step%4===2:step%8===0))tone(voices[2],fv?'square':'triangle',LEAD[(step+((step>>5)&1)*4)%16]*(fv?1:.5),LEAD[(step+((step>>5)&1)*4)%16]*(fv?1:.5),len*1.4,fv?.07:.08,seqT);
if(live&&step%2===1){const n=noises[3];n.f.frequency.setValueAtTime(8000,seqT);n.g.gain.setValueAtTime(.09*CTRL.bgm+.0001,seqT);n.g.gain.exponentialRampToValueAtTime(.001,seqT+.05);n.g.gain.setValueAtTime(0,seqT+.055);}
seqT+=len;step++;
}
}
const buzz=ms=>{if(!S.demo&&opt.vib&&navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(ms);};
