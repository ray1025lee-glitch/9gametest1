'use strict';
class Part_dialogue {
label(x,y,s,color='#8dc7bf'){return this.add.text(x,y,s,{fontFamily:FONT,fontSize:'18px',color,backgroundColor:'#10232b'}).setOrigin(.5).setDepth(6)}
say(s){this.msg=s;this.msgEnd=this.time.now+3500}
drawHUD(t){const g=this.ui, w=this.scale.gameSize.width;g.clear();g.fillStyle(0x081820,.92);g.fillRect(0,0,w,92);g.fillRect(0,640,w,80);
const bx=225,by=18,bw=220,bh=48,oil=Phaser.Math.Clamp(this.oil,0,100);g.fillStyle(0x344b52);g.fillRoundedRect(bx,by,bw,bh,9);g.fillStyle(0x18262d);g.fillRect(bx+7,by+7,bw-14,bh-14);g.fillStyle(0xaa9255);g.fillRect(bx+7,by+7,(bw-14)*oil/100,bh-14);g.lineStyle(3,0x9fb4b5);g.strokeRoundedRect(bx,by,bw,bh,9);
const style={fontFamily:FONT,fontSize:'20px',color:'#e1f5ef'};
if(!this.oilText){this.oilText=this.add.text(0,0,'',{fontFamily:FONT,fontSize:'34px',fontStyle:'bold',color:'#ffffff'}).setOrigin(.5).setScrollFactor(0).setDepth(31);this.scoreText=this.add.text(0,0,'',style).setOrigin(1,.5).setScrollFactor(0).setDepth(31);this.stageText=this.add.text(0,0,'',style).setOrigin(.5).setScrollFactor(0).setDepth(31);}
this.hud.setPosition(30,17).setText(`生命 ${this.hp}/3\n${this.damage>=3?'推進器故障':'推進器正常'}`);this.oilText.setPosition(bx+bw/2,by+bh/2).setText(`${Math.ceil(oil)}%`);this.scoreText.setPosition(w-35,42).setText(`分數 ${this.score}`);this.stageText.setPosition((bx+bw+w-180)/2,42).setText(`[關卡-${activeStage===1?"廢棄工廠":""+activeStage}]`);
if(!this.timerText)this.timerText=this.add.text(0,0,'',style).setOrigin(1,.5).setScrollFactor(0).setDepth(31);this.timerText.setPosition(w-35,72).setText(`${Math.floor(((this.landing?this.landingStart:t)-this.runStart)/1000)} s`);this.stageText.setText(`[關卡-${activeStage===1?"廢棄工廠":""+activeStage}]\n花 ${this.hasFlower?1:0}/1`);this.help.setText((t<this.msgEnd?this.msg:'A D 移動｜空白鍵跳躍／飛行推進｜Shift 衝刺｜G 搬運')+'\nF 寶箱／能源站   R 返回檢查點')}
}
for (const key of Object.getOwnPropertyNames(Part_dialogue.prototype)) { if(key!=="constructor") Object.defineProperty(World.prototype,key,Object.getOwnPropertyDescriptor(Part_dialogue.prototype,key)); }
