'use strict';
class Part_levels {
checkpoint(x){let c={x,active:false};if(this.textures.exists('obj_repair_station_close'))c.sprite=this.add.image(x,600,'obj_repair_station_close').setOrigin(.5,1).setDisplaySize(90,100).setDepth(7);this.checks.push(c);this.label(x,480,'CHECKPOINT')}
gate(x,i){let o=this.platform(x,300,36,600);this.gates[i]=o;this.label(x,100,'LOCK 0'+(i+1),'#ffc66d')}
map(){
this.terrain=[];this.projectiles=[];this.enemyClock=0;this.projectileFX=this.add.graphics().setDepth(13);
const floor=(a,b,y=600)=>this.platform((a+b)/2,y+30,b-a,60);
const names=['初始工廠','高牆障礙','熔岩輸送區','重型加工區','自動化物流倉庫','高壓電力控制室','廢棄冷卻塔','核心反應爐'];
for(let i=0;i<8;i++){let x=i*3600;this.label(x+400,145,`${i+1} / ${names[i]}`);this.checkpoint(x+100);if(i===0)this.line(x+150,545,2,32);else this.line(x+150,545,7);if(i!==0&&i!==7)this.spawnEnemy("patrol",x+420,574,75);}
this.crushers=[];this.belts=[];this.electric=[];this.drones=[];this.falling=[];this.flight=false;this.towerStart=0;this.docks=[];this.rideFlags=new Set();this.flightWalls=[];
const move=(x,y,w,ax,ay,period)=>{let o=this.platform(x,y,w,24);Object.assign(o,{x,y,w,ax,ay,period,id:this.movers.length});this.movers.push(o);return o};
this.buildFactory01(floor,move);
floor(3600,7200);for(let j=0;j<3;j++){let x=4200+j*950;this.platform(x+420,530,180,140);this.platform(x+650,480,150,240);for(let k=0;k<3;k++)this.item(x+k*75,565,70,70,'木箱',[1,.8,.05,1]);}
floor(7200,7800);floor(10500,10800);this.hazard(9150,720,2700,100,'hazard_lava');
for(let j=0;j<3;j++){let x=7800+j*900;move(x+385,535-j*10,150,290,0,6200+j*500);this.platform(x+820,555,150,24);this.label(x+430,360,'搭乘移動平台 '+(j+1));}this.gate(10700,2);
floor(10800,14400);for(let j=0;j<10;j++){let x=11400+j*280;this.crushers.push({x,g:this.add.graphics().setDepth(9),phase:j*650});if(j%3===1)this.hazard(x+130,600,64,18,'hazard_spike_01');}
floor(14400,18000);for(let j=0;j<3;j++){let x=15000+j*900;for(let k=0;k<2;k++)this.belts.push({x:x+150+k*330,w:300,dir:k?-1:1,g:this.add.graphics().setDepth(5),phase:j*700});let cargo=this.item(x,565,60,60,'能源木箱',[3,.7,.05,1]);let dock=x+650;this.platform(dock,597,120,6);this.label(dock,480,'能源站 '+(j+1)+'：放下貨箱並按 F');this.docks.push({cargo,x:dock,done:false});this.crushers.push({x:x+350,g:this.add.graphics().setDepth(9),phase:j*850});}this.gate(17850,4);
floor(18000,21600);for(let j=0;j<8;j++){let x=18600+j*350;this.electric.push({x,g:this.add.graphics().setDepth(8),phase:j*700});}this.item(18600,565,60,60,'木箱',[1,.7,.05,1]);this.plate=18500;this.platform(18500,597,120,6);this.label(18500,490,'木箱壓住開關：暫停電流');
floor(21600,22200);floor(24900,25200);this.hazard(23550,720,2700,60,'hazard_lava');this.pad=this.item(22120,585,100,30,'彈簧台',[1,.5,1,1],true);for(let j=0;j<15;j++){let x=22260+j*175,y=[480,400,320,400,480][j%5];let o=this.platform(x,y,145,24);if(j%3===1)this.falling.push({o,at:0,x,y});}this.label(23000,180,'冷卻塔：彈簧攀升，平台會坍塌');
floor(25200,25800);floor(28550,28800);this.question=this.rewardBlock(25650,505,true);this.label(25650,425,'撞擊警示方塊取得飛行背包');for(let j=0;j<12;j++){let x=26000+j*220,center=[330,410,290,380][j%4],gap=220,top=center-gap/2,bot=center+gap/2;this.flightWalls.push(this.platform(x,top/2,76,top),this.platform(x,(bot+720)/2,76,720-bot));if(j%3===1)this.spawnEnemy("drone",x+110,center,25);}this.label(28650,490,'出口');this.spawnEnemy('drone',5100,390,100);this.spawnEnemy('drone',19700,360,100);this.decorateFactory();

}
open(i){if(this.solved[i])return;this.solved[i]=true;let o=this.gates[i];if(o){this.matter.world.remove(o.b);o.g.destroy();this.terrain=this.terrain.filter(a=>a!==o)}this.score+=1000;this.say('機關解除！ +1000');this.tone(880,.3)}
newMechanics(t,dt,k,B){let p=this.p.position;if(!this.updateFactory01(dt))return false;const overlap=(x,y,w,h)=>Math.abs(p.x-x)<w/2+16&&Math.abs(p.y-y)<h/2+24;
for(let c of this.crushers){let phase=(t+c.phase)%3200,down=phase<1000?0:phase<1500?(phase-1000)/500:phase<2100?1:Math.max(0,1-(phase-2100)/650),y=180+down*390;let g=c.g;g.clear();g.fillStyle(0x87939b);g.fillRect(c.x-12,110,24,y-110);g.fillStyle(0x55636d);g.fillRect(c.x-55,y-25,110,50);g.fillStyle(0xe1b347);g.fillRect(c.x-55,y+16,110,9);g.fillStyle(phase>650&&phase<2100?0xff3333:0x56ba83);g.fillCircle(c.x,135,9);if(overlap(c.x,y,110,50)){this.hurt();if(this.dead)return false;}}
for(let c of this.belts){let g=c.g;g.clear();g.fillStyle(0x36454e);g.fillRect(c.x-c.w/2,588,c.w,12);g.fillStyle(0xe1b347);for(let i=0;i<c.w-15;i+=30){let x=c.x-c.w/2+((i+t*.08*c.dir)%c.w+c.w)%c.w;g.fillRect(x,590,10,5);}for(let b of [this.p,...this.items.filter(o=>!o.station).map(o=>o.b)])if(Math.abs(b.position.x-c.x)<c.w/2&&Math.abs(b.bounds.max.y-600)<12)B.translate(b,{x:c.dir*dt*.16*(.65+.35*Math.sin(t/900+(c.phase||0))),y:0});}
for(let d of this.docks){if(!d.done&&Math.abs(d.cargo.b.position.x-d.x)<65&&d.cargo.b.position.y>520&&this.held!==d.cargo&&Math.abs(p.x-d.x)<100&&Phaser.Input.Keyboard.JustDown(k.F)){d.done=true;B.setStatic(d.cargo.b,true);d.cargo.station=true;this.say('能源站啟動 '+this.docks.filter(a=>a.done).length+'/3');}}if(this.docks.every(d=>d.done))this.open(4);
let pressed=this.items.some(o=>o!==this.held&&Math.abs(o.b.position.x-this.plate)<65&&Math.abs(o.b.bounds.max.y-594)<15);for(let e of this.electric){let on=!pressed&&(t+e.phase)%2600<1350;let g=e.g;g.clear();g.fillStyle(on?0x65e8ff:0x38515a,on?.65:.3);g.fillRect(e.x-10,180,20,420);if(on&&overlap(e.x,390,20,420)){this.hurt();if(this.dead)return false;}}
for(let f of this.falling){if(!f.at&&Math.abs(p.x-f.x)<70&&Math.abs(this.p.bounds.max.y-(f.y-12))<12)f.at=t+700;if(f.at&&t>f.at){B.setPosition(f.o.b,{x:f.x,y:Math.min(800,f.y+(t-f.at)*.25)});f.o.draw();if(t>f.at+3500){f.at=0;B.setPosition(f.o.b,{x:f.x,y:f.y});f.o.draw();}}}
if(this.flight&&p.x>=28600){this.beginLanding();return false;}if(this.flight){this.p.ignoreGravity=false;this.matter.world.setGravity(0,.75);this.face=1;let flap=Phaser.Input.Keyboard.JustDown(k.SPACE)||Phaser.Input.Keyboard.JustDown(k.UP)||Phaser.Input.Keyboard.JustDown(k.W);if(flap)this.jumpUntil=t+400;B.setVelocity(this.p,{x:2.3,y:flap?-7.0:Math.min(10,this.p.velocity.y)});if(p.y>760){this.loseLife('掉入虛空');return false;}if(p.y<105){B.setPosition(this.p,{x:p.x,y:105});B.setVelocity(this.p,{x:2.3,y:1});}for(const o of this.flightWalls){o.b.isSensor=true;if(overlap(o.b.position.x,o.b.position.y,o.b.bounds.max.x-o.b.bounds.min.x,o.b.bounds.max.y-o.b.bounds.min.y)){this.hurt();if(this.dead||!this.flight)return false;}}}

return true;}
}
for (const key of Object.getOwnPropertyNames(Part_levels.prototype)) { if(key!=="constructor") Object.defineProperty(World.prototype,key,Object.getOwnPropertyDescriptor(Part_levels.prototype,key)); }
