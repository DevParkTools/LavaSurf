'use strict';
CTRL.wrap('tone',5);CTRL.wrap('hiss',2);CTRL.music('sequence');
CTRL.seedAudio(!opt.bgm,false);if(!opt.bgm){opt.bgm=true;persist();}
CTRL.ping=()=>{initAudio();sfx('triangle',880,880,.2,.25)};
CTRL.attach('joy','trick');
DPSettings.setup({
theme:{bg:'#fff7e2',text:'#5c0a02',accent:'#ffd23a',accentText:'#5c0a02',line:'#5c0a02',off:'#dcc4a6'},
onOpen(){if(S.mode==='play')S.paused=true},
onClose(){S.paused=false;drag.id=-1;joyReset();keys.l=keys.r=false;S.tx=S.x},
rows:[
...CTRL.sound(()=>opt.snd,v=>{opt.snd=v;persist();initAudio();if(master)master.gain.value=v?.7:0}),
optFlag('screen','화면 흔들림',opt,'shake',persist),
optFlag('screen','번쩍임',opt,'flash',persist),
optFlag('screen','빛 번짐',opt,'bloom',persist),
optFlag('screen','특수 효과',GX,'on',GX.save,'그림자, 구름, 속도감 효과입니다. 화면이 끊기면 꺼 주세요'),
...CTRL.rows({sens:'드래그 감도'}),
optFlag('control','진동',opt,'vib',persist),
{tab:'control',type:'note',label:'조작 방법',hint:'화면을 좌우로 끌거나 조이스틱으로 피합니다. 공중에서 짧게 누르면 묘기입니다. PC는 ←→와 Space입니다.'},
optGo('로비로 돌아가기','나가기',()=>{record();toLobby()},()=>S.mode==='play')
]
});
