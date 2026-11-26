'use strict';
class Part_health {
loseLife(reason){
 if(this.dead||this.finishing)return;
 this.hp=Math.max(0,this.hp-1);
 if(this.hp>0){this.respawn();this.say(reason+"：剩餘生命 "+this.hp);this.follow.x=this.p.position.x;this.cameras.main.centerOn(this.p.position.x,360);this.drawRobot(this.time.now,0);this.drawHUD(this.time.now);return;}
 this.dead=true;this.build=false;this.releaseHeld();this.matter.body.setVelocity(this.p,{x:0,y:0});this.matter.world.pause();this.drawHUD(this.time.now);
 const o=document.getElementById('overlay');o.classList.remove('main-menu');o.style.display='grid';o.querySelector('section').innerHTML=`<h1>GAME OVER</h1><p>${reason} · 生命耗盡</p><button id="retryLife">重新挑戰</button> <button id="returnLab">返回實驗室</button>`;
 let leaving=false;const leave=next=>{if(leaving)return;leaving=true;this.input.keyboard.resetKeys();o.style.display='none';this.scene.start('loading',{next});};
 document.getElementById('retryLife').onclick=()=>leave('world');document.getElementById('returnLab').onclick=()=>leave('lab');
}
respawn(){this.projectiles=[];this.projectileFX?.clear();this.flightPass=null;for(const o of this.flightWalls||[])o.b.isSensor=true;this.matter.world.setGravity(0,1);this.flight=false;if(this.question?.used)this.restoreFlightBlock();this.p.ignoreGravity=false;this.towerStart=0;for(let f of this.falling||[]){f.at=0;this.matter.body.setPosition(f.o.b,{x:f.x,y:f.y});f.o.draw();}if(this.build){this.build=false;this.matter.world.resume()}this.releaseHeld();this.resetObjects();this.matter.body.setPosition(this.p,{x:this.cp,y:this.cpY??510});this.matter.body.setVelocity(this.p,{x:0,y:0});this.oil=100;this.damage=0;this.inv=this.time.now+1600;this.dash=0;this.jumps=0;this.airDashes=0;this.say('已返回檢查點，油量恢復')}
hurt(){if(this.dead||this.finishing||this.time.now<this.inv)return;if(this.shield){this.shield=false;this.inv=this.time.now+900;return}this.damage=Math.min(3,this.damage+1);this.oil=Math.max(0,this.oil-10);this.inv=this.time.now+1500;this.hurtUntil=this.time.now+300;this.tone(120,.2);if(!this.flight)this.matter.body.setVelocity(this.p,{x:-this.face*7,y:-9});if(this.damage===3)this.say('推進器故障：二段跳與二段衝刺停用');if(this.oil<=0)this.loseLife("油量耗盡")}
}
for (const key of Object.getOwnPropertyNames(Part_health.prototype)) { if(key!=="constructor") Object.defineProperty(World.prototype,key,Object.getOwnPropertyDescriptor(Part_health.prototype,key)); }
