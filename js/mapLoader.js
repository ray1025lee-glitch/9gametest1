'use strict';
function mapFolder(){return `maps/stage${String(activeStage).padStart(2,'0')}/`;}
function mapURL(){return mapFolder()+`chapter${String(activeChapter).padStart(2,'0')}.json`;}
World.prototype.map=function(){
 const m=this.cache.json.get('currentMap');if(!m||!Array.isArray(m.objects))throw Error('無法讀取 '+mapURL());
 chapterCount=this.cache.json.get('mapManifest')?.chapters||1;this.mapWidth=m.width;this.cameras.main.setBounds(0,0,m.width,H);
 this.terrain=[];this.projectiles=[];this.enemyClock=0;this.projectileFX=this.add.graphics().setDepth(13);this.factoryClock=0;this.factoryLasers=[];this.crushers=[];this.belts=[];this.electric=[];this.docks=[];this.falling=[];this.flightWalls=[];this.rideFlags=new Set();this.mapMechanics=[];this.mapFlower=null;this.lavaPools=[];this.question=null;this.pad=null;this.spawnPoint={x:100,y:576};this.mapExit=null;
 for(const a of m.objects){const {asset,x,y,w,h}=a,cx=x+w/2,cy=y+h/2,n=asset.split('/').pop().replace(/\.png$/,'');let o;
 if(asset==='spawn'){this.spawnPoint={x:cx,y:y+h-24};continue;}
 if(asset==='exit'){this.mapExit={x,y,w,h,requiresFlight:a.requiresFlight};this.add.rectangle(cx,cy,w,h,0x123b3a,.85).setStrokeStyle(4,0x78f2c5).setDepth(8);this.label(cx,y-15,'EXIT 出口','#8fffd4').setDepth(9);continue;}
 if(asset.includes('/characters/'))continue;
 if(asset==='flower'||asset.includes('/flowers/')){this.mapFlower={x:cx,y:y+h};continue;}
 if(asset.includes('/enemies/')){if(n!=='idle')continue;const type=asset.includes('/drone/')?'drone':'patrol';this.spawnEnemy(type,cx,type==='patrol'?y+h-26:cy,a.range??128);if(a.motion)this.enemies.at(-1).mapMotion=a.motion;continue;}
 if(asset==='flight_wall'){o=this.platform(cx,cy,w,h);o.b.isSensor=true;this.flightWalls.push(o);continue;}
 if(asset==='coin'){this.coin(cx,cy);continue;}
 if(['crate','cargo','spring'].includes(asset)){this.item(cx,cy,w,h,asset==='spring'?'彈簧':`${asset==='cargo'?'能源木箱':'木箱'} ${a.mass??(asset==='cargo'?3:1)} kg`,[a.mass??(asset==='cargo'?3:1),.7,asset==='spring'?1:.05,1],asset==='spring');continue;}
 if(n==='repair_station'||n==='repair_station_close'){const c={x:cx,y:cy,bottom:y+h,active:false,sprite:this.add.image(cx,y+h,'obj_repair_station_close').setOrigin(.5,1).setDisplaySize(w,h)};this.checks.push(c);continue;}
 if(n==='chest_closed'||n==='chest_open'){this.chests.push({x:cx,y:cy,bottom:y+h,w,h,open:n==='chest_open',g:this.add.graphics().setDepth(7)});continue;}
 if(n==='wrench'||n==='oil_can'){this.coin(cx,cy,n==='wrench'?'wrench':'heart');continue;}
 if(n==='hazard_lava'){this.lavaPools.push({x,y,w,h});this.traps.push({x:cx,y:y+h,w,h,key:n});continue;}
 if(n.startsWith('hazard_')){this.hazard(cx,y+h,w,h,n);continue;}
 if(n==='block_question'||n==='block_warning'){o=this.rewardBlock(cx,cy,n==='block_warning');this.matter.body.scale(o.b,w/56,h/56);o.sprite.setDisplaySize(w,h);o.mapW=w;o.mapH=h;if(o.flight)this.question=o;else {o.removeOnHit=a.removeOnHit??true;o.fixedReward=a.reward;}continue;}
 if(n==='breakable_01'){o=this.rewardBlock(cx,cy,false);this.matter.body.scale(o.b,w/56,h/56);o.sprite.setTexture('tile_breakable_01').setDisplaySize(w,h);o.mapW=w;o.mapH=h;o.breakable=true;this.fitRewardArt(o,'tile_breakable_01');o.hits=0;o.hitLimit=a.health??3;o.hitTextures=a.hitTextures??['breakable_02','breakable_03'];continue;}
 if(['crusher','pressure_plate','electric','conveyor','energy_dock','gate','falling_platform'].includes(asset)){const k={...a,cx,cy,g:this.add.graphics().setDepth(9),cfg:a.mechanic||{}};if(['gate','falling_platform','pressure_plate','energy_dock','conveyor'].includes(asset))k.o=this.platform(cx,cy,w,h);if(asset==='falling_platform'){k.o.g.removeAll(true);k.o.g.add(this.add.image(0,0,'terrain_platform_metal').setDisplaySize(w,h));}this.mapMechanics.push(k);continue;}
 if(asset.includes('/tiles/'))o=this.factorySolid(n,cx,cy,w,h);
 else if(asset.includes('/terrain/')){o=this.platform(cx,cy,w,h);const key='terrain_'+n;if(this.textures.exists(key)){o.g.removeAll(true);const im=this.textures.get(key).getSourceImage();const art=a.repeat?this.add.tileSprite(0,0,w,h,key).setTileScale((n==='floor_metal'?512:im.width)/im.width,h/im.height):this.add.image(0,0,key).setDisplaySize(w,h);o.g.add(art);}}
 if(o&&a.motion?.points?.length){o.motion={...a.motion,points:a.motion.points.length===1?[{x:cx,y:cy},...a.motion.points]:a.motion.points};o.w=w;o.h=h;o.elapsed=0;this.movers.push(o);}
 }
 this.initLava();
 const ground=this.terrain.map(o=>o.b.bounds).filter(b=>this.spawnPoint.x>b.min.x&&this.spawnPoint.x<b.max.x&&Math.abs(b.min.y-(this.spawnPoint.y+24))<20).sort((a,b)=>a.min.y-b.min.y)[0];if(ground)this.spawnPoint.y=ground.min.y-24;
 if(this.mapExit===null)this.mapExit={x:m.width-80,y:0,w:80,h:H};this.cp=this.spawnPoint.x;this.cpY=this.spawnPoint.y;
};
World.prototype.atMapExit=function(){const e=this.mapExit,p=this.p?.bounds;return !!(e&&p&&(!e.requiresFlight||this.flight)&&p.max.x>e.x&&p.min.x<e.x+e.w&&p.max.y>e.y&&p.min.y<e.y+e.h);};
function motionPosition(m,elapsed){const pts=m.points;if(pts.length===1)return pts[0];const seq=m.mode==='loop'?[...pts,pts[0]]:[...pts,...pts.slice(0,-1).reverse()];const lengths=seq.slice(1).map((p,i)=>Math.hypot(p.x-seq[i].x,p.y-seq[i].y));const total=lengths.reduce((a,b)=>a+b,0);if(!total)return pts[0];let d=elapsed/1000*(m.speed||100)%total;for(let i=0;i<lengths.length;i++){if(d<=lengths[i]&&lengths[i]){let f=d/lengths[i];return {x:seq[i].x+(seq[i+1].x-seq[i].x)*f,y:seq[i].y+(seq[i+1].y-seq[i].y)*f};}d-=lengths[i];}return pts[0];}
World.prototype.updateMapMotion=function(dt,B){for(const o of this.movers){const old={...o.b.position};o.elapsed+=dt;const pos=motionPosition(o.motion,o.elapsed);if(Math.abs(this.p.position.x-old.x)<o.w/2+12&&Math.abs(this.p.bounds.max.y-(old.y-o.h/2))<12&&this.p.velocity.y>=-1)B.translate(this.p,{x:pos.x-old.x,y:pos.y-old.y});B.setPosition(o.b,pos);o.draw();}};
World.prototype.newMechanics=function(t,dt,k,B){const p=this.p,groups=new Set(),over=(a,x=a.cx,y=a.cy)=>p.bounds.max.x>x-a.w/2&&p.bounds.min.x<x+a.w/2&&p.bounds.max.y>y-a.h/2&&p.bounds.min.y<y+a.h/2;
 for(const a of this.mapMechanics){if(!['pressure_plate','energy_dock'].includes(a.asset))continue;const mass=this.items.filter(o=>!o.station&&o!==this.held&&o.b.bounds.max.x>a.x&&o.b.bounds.min.x<a.x+a.w&&Math.abs(o.b.bounds.max.y-a.y)<15&&Math.abs(o.b.velocity.y)<2).reduce((s,o)=>s+o.props[0],0);a.load=mass;if(mass>=(a.cfg.threshold??1)&&(a.asset==='pressure_plate'||a.done||Phaser.Input.Keyboard.JustDown(k.F))){a.done=true;groups.add(a.cfg.group||'A');}}
 for(const a of this.mapMechanics){const on=groups.has(a.cfg.group||'A'),g=a.g;g.clear();if(a.asset==='gate'){a.closedMask??=a.o.b.collisionFilter.mask;a.o.b.isSensor=on;a.o.b.collisionFilter.mask=on?0:a.closedMask;a.o.g.setVisible(!on);}else if(a.asset==='crusher'){const y=a.cy+(on?0:(1-Math.cos(t*2*Math.PI/(a.cfg.cycle||3200)))/2*(a.cfg.stroke??390));g.fillStyle(0x85949c);g.fillRect(a.cx-10,a.y,20,Math.max(0,y-a.y));g.fillStyle(0xb59a50);g.fillRect(a.x,y-a.h/2,a.w,a.h);if(over(a,a.cx,y))this.hurt();}else if(a.asset==='electric'){const live=!on&&t%(a.cfg.cycle||2600)<(a.cfg.cycle||2600)/2;g.fillStyle(0x65e8ff,live?.7:.12);g.fillRect(a.x,a.y,a.w,a.h);if(live&&over(a))this.hurt();}else if(a.asset==='conveyor'){for(const b of [p,...this.items.map(o=>o.b)])if(Math.abs(b.position.x-a.cx)<a.w/2&&Math.abs(b.bounds.max.y-a.y)<12)B.translate(b,{x:(a.cfg.speed??96)*dt/1000,y:0});}else if(a.asset==='falling_platform'){if(!a.at&&Math.abs(p.position.x-a.cx)<a.w/2&&Math.abs(p.bounds.max.y-a.y)<12)a.at=t+700;if(a.at&&t>a.at){B.setPosition(a.o.b,{x:a.cx,y:a.cy+(t-a.at)*.25});a.o.draw();if(t>a.at+3500){a.at=0;B.setPosition(a.o.b,{x:a.cx,y:a.cy});a.o.draw();}}}else{g.fillStyle(on?0x62c88c:0xb49b57);g.fillRect(a.x,a.y,a.w,a.h);}}
 this.drawLava(t);if(this.flight){this.p.ignoreGravity=false;this.matter.world.setGravity(0,.65);const dx=Number(k.D.isDown||k.RIGHT.isDown)-Number(k.A.isDown||k.LEFT.isDown), thrust=k.SPACE.isDown||k.W.isDown||k.UP.isDown;if(dx)this.face=dx;if(thrust)this.jumpUntil=t+120;const vx=p.velocity.x+(dx*3.8-p.velocity.x)*.16;const vy=thrust?Math.max(-5.5,p.velocity.y-.85):Math.min(9,p.velocity.y);B.setVelocity(p,{x:vx,y:vy});if(p.position.y<100){B.setPosition(p,{x:p.position.x,y:100});B.setVelocity(p,{x:vx,y:Math.max(0,vy)});}for(const o of this.flightWalls){o.b.isSensor=true;const b=o.b.bounds;if(p.bounds.max.x>b.min.x&&p.bounds.min.x<b.max.x&&p.bounds.max.y>b.min.y&&p.bounds.min.y<b.max.y){this.hurt();if(this.dead||!this.flight)return false;}}}return !this.dead;};
World.prototype.beginLanding=function(){if(this.finishing||this.dead)return;this.finishing=true;this.releaseHeld();carriedFlower=this.hasFlower;this.input.keyboard.resetKeys();if(activeChapter<chapterCount){activeChapter++;this.scene.start('loading',{next:'world'});return;}bankRun(this);progress.completed=true;if(this.hasFlower&&!progress.flower)progress.pending=true;carriedFlower=false;saveProgress();this.scene.start('loading',{next:'lobby',carryFlower:progress.pending});};

World.prototype.initLava=function(){
 const pools=this.lavaPools.sort((a,b)=>a.y-b.y||a.x-b.x), merged=[];
 for(const a of pools){const last=merged.at(-1);if(last&&last.y===a.y&&last.h===a.h&&a.x<=last.x+last.w){last.w=Math.max(last.x+last.w,a.x+a.w)-last.x;}else merged.push({...a});}
 this.lavaPools=merged;this.traps=this.traps.filter(a=>a.key!=='hazard_lava');for(const a of merged)this.traps.push({x:a.x+a.w/2,y:a.y+a.h,w:a.w,h:a.h,key:'hazard_lava'});this.lavaFX=this.add.graphics().setDepth(8);
};
World.prototype.drawLava=function(ms){
 const g=this.lavaFX;if(!g)return;g.clear();const t=ms/1000,cam=this.cameras.main;
 for(const a of this.lavaPools){if(a.x+a.w<cam.scrollX-80||a.x>cam.scrollX+cam.width+80)continue;
 const wave=x=>a.y+4+3*Math.sin(x*.045-t*3)+2*Math.sin(x*.021+t*2);
 g.fillStyle(0x9b2615);g.fillRect(a.x,a.y+8,a.w,a.h-8);
 for(let i=0;i<4;i++){g.fillStyle([0xffce39,0xff941e,0xf65b12,0xc53612][i]);g.beginPath();g.moveTo(a.x,wave(a.x)+i*8);for(let x=a.x+4;x<a.x+a.w;x+=4)g.lineTo(x,wave(x)+i*8);g.lineTo(a.x+a.w,wave(a.x+a.w)+i*8);g.lineTo(a.x+a.w,a.y+a.h);g.lineTo(a.x,a.y+a.h);g.closePath();g.fillPath();}
 for(let i=0;i<Math.ceil(a.w/28);i++){const x=a.x+(i*97+t*(18+i%4*7))%a.w,y=a.y+12+i*19%Math.max(1,a.h-17);g.fillStyle(i%3?0xff9a20:0x9f2915,.85);g.fillRect(x,y,Math.min(18+i%5*7,a.x+a.w-x),3);}
 // Vertical molten streams spill over the exposed right edge.
 const edge=a.x+a.w, bottom=H+12;
 g.fillStyle(0x8e2110);g.fillRect(edge-19,a.y+4,19,bottom-a.y);
 for(let j=0;j<5;j++){const xx=edge-19+j*3.8;g.fillStyle([0xd83c0c,0xff7315,0xffb52d,0xffdf58,0xf45112][j]);g.fillRect(xx,a.y+5,4,bottom-a.y);for(let n=0;n<5;n++){const yy=a.y+8+(n*29+t*(48+j*13))%Math.max(1,bottom-a.y-8);g.fillStyle(0xffe076,.8);g.fillRect(xx,yy,2,12);}}
 // Downward-moving streaks across the surface.
 for(let j=0;j<Math.ceil(a.w/22);j++){const xx=a.x+(j*22)%a.w, yy=a.y+9+(j*13+t*45)%Math.max(1,a.h-12);g.fillStyle(0xffbd39,.7);g.fillRect(xx,yy,3,Math.min(9,a.y+a.h-yy));}
 for(let i=0;i<Math.ceil(a.w/55);i++){const q=(t*.45+i*.137)%1,x=a.x+(i*113)%a.w;g.fillStyle(0xffa62c,1-q);g.fillRect(x,a.y-q*(25+i%5*8),3,3);}
 }
};
