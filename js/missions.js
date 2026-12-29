'use strict';
const MT=[
['dist','m 이동',[500,1500,3000,6000,10000]],['run','판 플레이',[3,10,25,60,120]],['gem','개 체다 모으기',[60,200,600,1500,4000]],['trick','번 묘기',[10,40,100,250,600]],['near','번 아슬 피하기',[10,40,100,250,600]],['fever','번 피버',[3,12,30,80,200]],
['smash','개 부수기',[20,80,250,600,1500]],['boss','마리 보스 처치',[1,4,10,25,60]],['item','개 아이템 획득',[5,20,60,150,400]],['ramp','번 점프',[10,40,100,250,600]],['combo','연속 묘기 기록',[2,3,4,5,6]],['clear','개 스테이지 클리어',[1,5,12,25,40]]
];
const MISSIONS=[];
for(let lv=0;lv<5;lv++)for(const t of MT)MISSIONS.push({k:t[0],v:t[2][lv],n:t[2][lv]+t[1],r:60+lv*90});
const AT=[['best','최고 거리(m)',[500,1500,3000,6000,12000]],['total','누적 거리(m)',[3000,10000,30000,80000,200000]],['earn','누적 동전',[300,1500,5000,12000,30000]],['boss','보스 처치',[1,8,20,50,100]],['stars','모은 별',[3,15,40,80,120]],['chars','캐릭터',[2,4,7,10,12]],['smash','파괴 수',[50,300,1000,3000,8000]],['fever','피버 횟수',[5,30,100,300,800]]];
const stat=k=>k==='chars'?prof.own.c.length:k==='best'?prof.best:k==='stars'?prof.stars.reduce((a,b)=>a+(b||0),0):prof.st[k]||0;
const run={dist:0,gem:0,trick:0,near:0,fever:0,smash:0,boss:0,item:0,ramp:0,combo:0,clear:0};
function bump(k,v){if(S.mode!=='play'||S.auto||S.tainted)return;run[k]+=v===undefined?1:v;}
const mbase={};
const mval=m=>(m.k==='combo'?prof.st.combo||0:(prof.st[m.k]||0));
const openMissions=()=>{const a=[];for(let i=0;i<MISSIONS.length&&a.length<3;i++)if(prof.got.indexOf(i)<0&&!a.some(j=>MISSIONS[j].k===MISSIONS[i].k))a.push(i);return a;};
