'use strict';
// Chapter 1: modular 64px structures, authored routes and bounded patrols.
World.prototype.buildFactory01=function(floor,move){
 this.factoryClock=0;this.factoryLasers=[];
 const tile=(key,x,y,w=64,h=64)=>this.factorySolid(key,x,y,w,h);
 const row=(x,y,n,keys)=>{for(let i=0;i<n;i++)tile(keys[i%keys.length],x+i*64+32,y+32);};
 const stack=(x,n,h)=>{for(let j=0;j<h;j++)row(x,600-(j+1)*64,n,j===h-1?['metal_01','metal_02','metal_03']:['block_steel','block_vent','block_concrete','block_fan']);};
 const large=(key,x,bottom,w)=>{const [, ,l,t,r,b]=FACTORY_BOUNDS[key];const h=Math.round(w*(b-t)/(r-l));return tile(key,x+w/2,bottom-h/2,w,h);};
 const ledge=(x,y,n)=>tile('metal_platform',x+n*32,y+12,n*64,24);
 const patrol=(x,top,r)=>this.spawnEnemy('patrol',x,top-26,r);
 const arc=(x,y,n,step=34)=>this.line(x,y,n,step);
 const grid=(x,y,n,m)=>{for(let j=0;j<m;j++)for(let i=0;i<n;i++)this.coin(x+i*34,y+j*34);};
 const q=(x,y)=>this.placeClearReward(x,y);
 // Entry: stepped machine foundations and an elevated enemy route.
 floor(0,768);stack(320,2,1);stack(448,2,2);stack(576,2,3);
 patrol(640,408,30);q(255,490);arc(350,500,3);arc(480,436,3);arc(610,372,3);
 // Broken bridge: high and low paths, framed machinery with enemies above and below.
 floor(896,1664);ledge(768,472,2);large('decor_railing',896,600,128);
 tile('metal_01',1056,376);large('decor_pipe',1088,408,128);large('decor_light',1216,408,72);tile('metal_03',1320,376);
 tile('block_vent',1056,440);tile('block_fan',1312,440);
 ledge(1024,472,1);ledge(1280,472,1);patrol(1152,304,32);patrol(1184,600,85);
 grid(1135,445,3,3);q(1450,490);this.checkpoint(1530);
 // Cargo wall: loose crates and intermediate steps, optional elevated coin cache.
 floor(1664,2496);this.item(1740,570,60,60,'木箱',[1,.7,.05,1]);this.item(1810,570,60,60,'木箱',[1,.7,.05,1]);
 large('decor_railing',1920,600,128);stack(2048,2,3);stack(2176,2,2);stack(2304,2,1);
 row(1856,280,2,['block_steel','block_vent']);q(1888,490);grid(1890,230,3,2);patrol(2112,408,28);this.spawnEnemy('drone',2340,335,55);
 arc(1930,430,4);arc(2200,430,4);
 // Crossing and final layered gallery; checkpoint remains on level ground.
 floor(2496,2624);floor(2816,3600);move(2720,550,128,35,25,2800);arc(2600,505,7,38);
 stack(2880,2,1);stack(3008,2,2);stack(3136,2,3);stack(3264,2,2);stack(3392,2,1);
 patrol(3072,472,30);patrol(3200,408,30);q(2850,490);q(3540,490);arc(3000,425,5);arc(3270,425,5);
 this.hazard(3545,600,40,18,'hazard_spike_01');
 this.factoryLasers.push({x:2448,top:470,bottom:600,phase:0,g:this.add.graphics().setDepth(8)});
};
World.prototype.updateFactory01=function(dt){
 this.factoryClock+=Math.min(dt,50);const p=this.p.bounds;
 for(const e of this.factoryLasers){const phase=(this.factoryClock+e.phase)%3000,on=phase>=650&&phase<1650,warn=phase<650,g=e.g;g.clear();
 g.fillStyle(0x36454e);g.fillRect(e.x-13,e.top-14,26,14);g.fillRect(e.x-13,e.bottom-5,26,5);
 g.fillStyle(warn?0xff5145:on?0x62dfff:0x56ba83);g.fillCircle(e.x,e.top-7,4);
 if(on){g.lineStyle(18,0x159fff,.22);g.lineBetween(e.x,e.top,e.x,e.bottom);g.lineStyle(5,0x8ceaff);g.lineBetween(e.x,e.top,e.x,e.bottom);if(p.max.x>e.x-5&&p.min.x<e.x+5&&p.max.y>e.top&&p.min.y<e.bottom){const hp=this.hp;this.hurt();if(this.dead||this.hp!==hp)return false;}}
 else if(warn){g.lineStyle(2,0xff5145,.45);g.lineBetween(e.x,e.top,e.x,e.bottom);}
 }return true;
};
