'use strict';
const V={combo:0,comboT:0,max:0,lv:{},nextPick:130,pick:false,pickAt:0,cards:[],revive:0,orbitT:0,boltT:0,rainbow:0,gateAt:900,whaleAt:600,whaleT:-1,best:0,foe:0,left:-1,broke:false,fw:0,fwT:0,intro:0,demoT:4,boltIdle:0,hitN:0,shown:''};
const PERKS=[
{k:'magnet',i:'🧲',n:'자석 오라',d:'체다를 멀리서 끌어와요',r:0},
{k:'gauge',i:'🔥',n:'불씨 주머니',d:'피버 충전 +30%',r:0},
{k:'coin',i:'💰',n:'동전 냄새',d:'동전 +35%',r:0},
{k:'trick',i:'🌀',n:'곡예 본능',d:'묘기 점수 +60%',r:0},
{k:'score',i:'✨',n:'반짝 가루',d:'점수 +25%',r:0},
{k:'combo',i:'⛓️',n:'끈끈 콤보',d:'콤보 유지 +1초',r:0},
{k:'fever',i:'⏱️',n:'긴 열기',d:'피버 +1.5초',r:1},
{k:'shield',i:'🛡️',n:'랩 방패',d:'방패 +1',r:1},
{k:'wave',i:'💫',n:'착지 충격파',d:'착지하면 주변이 터져요',r:1},
{k:'orbit',i:'🪐',n:'회전 이쑤시개',d:'칼날이 장애물을 베어요',r:2},
{k:'bolt',i:'⚡',n:'가스불 번개',d:'번개가 장애물을 내리쳐요',r:2},
{k:'revive',i:'💖',n:'한 번 더',d:'녹아도 다시 굳어요',r:2}
];
const lvOf=k=>V.lv[k]||0;
const UPS=[
{k:'start',i:'🚀',n:'출발 부스터',d:'시작할 때 피버 +1.5초',max:5,c:200},
{k:'gauge',i:'🔥',n:'충전 코어',d:'피버 충전 +6%',max:10,c:120},
{k:'coin',i:'💰',n:'동전 주머니',d:'동전 +8%',max:10,c:150},
{k:'magnet',i:'🧲',n:'자석 반경',d:'끌어오는 거리 +0.35',max:8,c:130},
{k:'combo',i:'⛓️',n:'콤보 끈기',d:'콤보 유지 +0.15초',max:8,c:140},
{k:'shield',i:'🛡️',n:'시작 방패',d:'방패를 들고 출발',max:2,c:900},
{k:'revive',i:'💖',n:'비상 냉장고',d:'판마다 부활 1회',max:1,c:3000}
];
const up=k=>(prof.up&&prof.up[k])||0;
const STICKERS=['🥚','🍢','🍙','🌭','🍗','🧅','👑','🐉','🌶️','🍅','🍛','🫕','🥛','🌺','🔥','🥄','🧀','🍲','🍜','⭐','🌈','⚡','🥢','🥤'];
