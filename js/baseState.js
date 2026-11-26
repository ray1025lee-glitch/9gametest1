'use strict';
const catalog=[['battery','老舊電池',150],['boxes','人類遺留雜物',100],['carpet','工業地毯',100],['charging_dock','充電座',500],['chest','金屬置物櫃',250],['coffect','咖啡機',350],['dashboard','植物監測面板',450],['globe','全息地球儀',1000],['poster','舊世界地圖',150],['poster_2','留言板',200],['poster_3','城市海報',250],['poster_4','太空海報',300],['poster_5','破舊海報',100],['shelf','文明收藏架',600],['shelf_2','零件收藏架',400],['small_robot','古董機器人',800],['Tv','老式電視',500],['workstation','維修工作臺',600]].map(([id,name,price])=>({id,name,price,wall:id.startsWith('poster')||id==='dashboard'}));
const SAVE='lastHope260';let base={coins:300,owned:{mission_terminal:1},placed:[],offers:[],refresh:0,sold:[]};
try{const s=JSON.parse(localStorage.getItem(SAVE)||'null');if(s){Object.assign(base,s.base);s.stages?.forEach((v,i)=>{if(stageProgress[i])Object.assign(stageProgress[i],v)});activeStage=stageProgress.findIndex(v=>v.pending)+1||1;progress=stageProgress[activeStage-1];}}catch(e){console.warn(e)}
base.owned.mission_terminal=1;
for(const p of base.placed)p.room=p.room||'dorm';
const terminal={id:'mission_terminal',name:'任務控制終端',wall:false};
function furnitureAsset(id){return id==='mission_terminal'?'assets/lab/mission_terminal.png':'assets/item/'+id+'.png';}
function furnitureList(){return [...catalog,terminal];}
saveProgress=function(){try{localStorage.setItem(SAVE,JSON.stringify({base,stages:stageProgress}));}catch(e){console.warn('存檔失敗',e)}};
function refreshOffers(){if(Date.now()<base.refresh&&base.offers.length===4)return;const pool=[...catalog];base.offers=Array.from({length:4},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0].id);base.sold=[];base.refresh=Date.now()+300000;saveProgress();}
function bankRun(scene){base.coins+=Math.max(0,Math.floor(scene.coins-10))*100;saveProgress();}
