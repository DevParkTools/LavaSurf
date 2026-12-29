'use strict';
const MP={on:false,hold:false,match:null};
THREE.ColorManagement.enabled=false;
const $=id=>document.getElementById(id);
const rival=Math.min(999999,Math.max(0,parseInt(new URLSearchParams(location.search).get('d'),10)||0));
if(rival){$('rivaltag').textContent='⚔️ 친구 기록 '+rival+'m';$('start').textContent='⚔️ 기록에 도전';}
const TEST=new URLSearchParams(location.search).has('test');
const L=Math.PI*200,HALF=6,TAU=Math.PI*2;
const rand=(a,b)=>a+Math.random()*(b-a);
const rrand=(a,b)=>a+rng()*(b-a);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

const KEY='lavasurf.v1';
let save={slots:[null,null,null],set:{snd:true,bloom:true,shake:true,flash:true}};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.slots)&&s.set)save=s;}catch(e){}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(save));}catch(e){}};
const opt=save.set;
if(opt.bgm===undefined)opt.bgm=true;
if(opt.vib===undefined)opt.vib=true;
