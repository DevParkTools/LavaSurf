'use strict';
const shotCv=document.createElement('canvas');shotCv.width=1080;shotCv.height=1350;
const cardCv=document.createElement('canvas');cardCv.width=1080;cardCv.height=1350;
function coverDraw(ctx,src,w,h){const k=Math.max(w/src.width,h/src.height);ctx.drawImage(src,(w-src.width*k)/2,(h-src.height*k)/2,src.width*k,src.height*k);}
function makeCard(d,sc){
const c=cardCv.getContext('2d');
c.drawImage(shotCv,0,0);
const g=c.createLinearGradient(0,0,0,1350);
g.addColorStop(0,'rgba(150,24,8,.92)');g.addColorStop(.35,'rgba(150,24,8,.05)');g.addColorStop(.6,'rgba(150,24,8,.15)');g.addColorStop(1,'rgba(130,18,6,.96)');
c.fillStyle=g;c.fillRect(0,0,1080,1350);
c.textAlign='center';
const font=(s)=>'900 '+s+'px Pretendard,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';
c.shadowColor='#5a0a02';c.shadowBlur=18;
c.fillStyle='#ffe27a';c.font=font(96);c.fillText('떡볶이 국물 서핑',540,160);
c.fillStyle='#fff';c.font=font(44);c.fillText('치즈 사리, 탈출을 시도하다',540,232);
c.fillStyle='#ffe9b0';c.font=font(58);c.fillText(kind[0]+' '+kind[1],540,330);c.fillStyle='#fff';
c.font=font(230);c.fillText(d+'m',540,1040);
c.fillStyle='#ffe9b0';c.font=font(64);c.fillText('★ '+sc.toLocaleString('en-US'),540,1135);
c.fillStyle='#ffe23d';c.font=font(52);c.fillText('치즈 사리의 도주 거리',540,1260);
c.shadowBlur=0;
$('card').src=cardCv.toDataURL('image/jpeg',.92);
}
const TYPES=[['🫠','입수 즉시 녹은 치즈'],['🔥','불맛 중독 치즈'],['🪂','체공 시간이 긴 치즈'],['💰','국물 속 동전 수집가'],['🧀','끝까지 안 녹는 고집'],['🏄','국물 위의 한량']];
let kind=TYPES[0];
function typeX(d){
kind=TYPES[d<200?0:V.max>=25?1:X.tricks>=5?2:X.coins>=60?3:d>=1200?4:5];
const best=S.slot>=0?prof.best:0,near=V.foe?(d<V.foe?'😤 친구까지 '+(V.foe-d)+'m 남음':'😎 친구 기록 '+V.foe+'m 돌파'):(X.kind==='endless'&&!S.newBest&&best>d&&best-d<=best*.3?'😤 최고 기록까지 '+(best-d)+'m':'');
$('rtype').firstElementChild.textContent=kind[0]+' '+kind[1];
$('rtype').lastElementChild.textContent=near;
}
const shareUrl=()=>location.origin+location.pathname+(X.kind==='endless'&&!S.auto&&!S.tainted?'?d='+Math.floor(S.dist):'');
const tagText=()=>'떡볶이 국물 서핑 '+Math.floor(S.dist)+'m · '+kind[1]+' '+kind[0]+'\n'+shareUrl();
function download(url,name){const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();}
$('share').onclick=()=>{
cardCv.toBlob(async b=>{
if(!b)return;
const f=new File([b],'tteok_surf.png',{type:'image/png'});
if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:tagText()});return;}catch(e){if(e.name==='AbortError')return;}}
download(cardCv.toDataURL('image/png'),'tteok_surf.png');
});
};
$('copy').onclick=async()=>{const b=$('copy');try{await navigator.clipboard.writeText(tagText());b.textContent='✅ 복사됨';}catch(e){b.textContent=tagText();}setTimeout(()=>b.textContent='📋 기록 복사',1800);};
