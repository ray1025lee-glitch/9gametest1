'use strict';
const MISSIONS=Array.from({length:3},(_,i)=>({id:i+1,title:i===0?'廢棄工廠':'測試地圖',scene:'world'}));
function showMissions(scene){
 const o=document.getElementById('overlay'),p=o.querySelector('section');scene.scene.pause();o.classList.add('mission-map');o.style.display='grid';
 const points=[[38,58],[58.6,50],[77,38.8]];
 p.innerHTML=`<div class="map-heading">任務選擇</div><button class="map-home" aria-label="返回實驗室">返回實驗室</button>${MISSIONS.map((m,i)=>`<button class="map-node" data-mission="${m.id}" style="left:${points[i][0]}%;top:${points[i][1]}%" aria-label="關卡 ${m.id}"><span>${m.id}</span></button>`).join('')}<div class="map-info" aria-live="polite"></div><button class="map-back">返回</button>`;
 let chosen=1;const info=p.querySelector('.map-info');
 function select(id){chosen=id;const m=MISSIONS[id-1],s=stageProgress[id-1];p.querySelectorAll('.map-node').forEach(b=>b.classList.toggle('chosen',+b.dataset.mission===id));info.innerHTML=`<strong>關卡 ${id} · ${m.title}</strong><span>${s.completed?'已通關':'尚未通關'}　小花 ${s.flower?1:0}/1</span><button class="map-start">開始任務</button>`;info.querySelector('button').onclick=()=>{if(progress.pending)return;activeStage=chosen;activeChapter=1;carriedFlower=false;progress=stageProgress[chosen-1];close();scene.scene.start('loading',{next:m.scene});};}
 function close(){o.classList.remove('mission-map');o.style.display='none';scene.scene.resume();}
 p.querySelector('.map-home').onclick=close;p.querySelector('.map-back').onclick=close;p.querySelectorAll('.map-node').forEach(b=>b.onclick=()=>select(+b.dataset.mission));select(1);
}
