'use strict';
const FONT='Bitcount Single, Noto Sans TC, monospace';
const W=1280,H=720,L=28800,F=600,N=['質量','摩擦','彈性','重力'],C=[0xffc66d,0x8ce7a3,0xc5a0ff,0x65e8ef],BASE=[1,.15,.05,1];
const ANIMS={idle:[8,6,-1],move:[8,12,-1],jump:[4,10,0],hover:[3,6,-1],dash:[6,14,0],grab:[2,6,0],hurt:[2,8,0]};
const MOVEMENT = { walk: 4.5, boost: 6.5, dash: 10, dashMs: 180, jump: 10.5, doubleJump: 9.5, spring: 25 };
let activeStage=1, activeChapter=1, chapterCount=1, carriedFlower=false;
const stageProgress=Array.from({length:8},()=>({completed:false,pending:false,flower:false}));
let progress=stageProgress[0];
function saveProgress(){} // Session only; no persistent storage.
