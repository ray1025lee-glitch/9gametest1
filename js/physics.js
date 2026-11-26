'use strict';
class Part_physics {
platform(x,y,w,h=24){
 const b=this.matter.add.rectangle(x,y,w,h,{isStatic:true,friction:.5,label:'ground'});
 const g=this.add.container(x,y).setDepth(4), base=this.add.graphics();g.add(base);
 base.fillStyle(0x303a42);base.fillRect(-w/2,-h/2,w,h);
 const strip=(key,top,height,period)=>{if(!this.textures.exists(key))return;const im=this.textures.get(key).getSourceImage();const a=this.add.tileSprite(0,top+height/2,w,height,key);a.setTileScale(period/im.width,(key==='terrain_metal_fill'?192:height)/im.height);g.add(a);};
 if(h>64)strip('terrain_metal_fill',-h/2,h,192);
 if(w<=64&&h>128)strip('terrain_wall_metal',-h/2,h,64);
 else if(h<=32)strip('terrain_platform_metal',-h/2,h,256);
 else strip('terrain_floor_metal',-h/2,Math.min(h,64),512);
 const o={b,g,draw:()=>g.setPosition(b.position.x,b.position.y)};this.terrain?.push(o);return o;
}
hazard(x,y,w,h,key){if(key==='hazard_spike_01')h=18;if(key==='hazard_spike_02')h=30;const g=this.add.container(x,y).setDepth(8);if(this.textures.exists('tile_'+key)){for(let i=0;i<Math.ceil(w/64);i++){let tw=Math.min(64,w-i*64);g.add(this.add.image(-w/2+i*64+tw/2,-h/2,'tile_'+key).setDisplaySize(tw,h));}}else{let a=this.add.graphics();a.fillStyle(0xe16f66);a.fillRect(-w/2,-h,w,h);g.add(a);}this.traps.push({x,y,w,h,key,g});}
pin(o,x,y){let c=this.matter.add.worldConstraint(o.b,0,0.95,{pointA:{x,y}});this.links.push({c,o,x,y});return c}
resetObjects(){let B=this.matter.body;this.releaseHeld();for(let o of this.items){if(o.station||Math.abs(o.homeX-this.cp)>3600)continue;B.setPosition(o.b,{x:o.homeX,y:o.homeY});B.setVelocity(o.b,{x:0,y:0});B.setAngle(o.b,0);B.setAngularVelocity(o.b,0)}this.say('附近物件已還原位置')}
contact(ev, fresh=false){if(this.dead||this.finishing)return;for(const pair of ev.pairs){let o=pair.bodyA===this.p?pair.bodyB:pair.bodyB===this.p?pair.bodyA:null;if(!o)continue;const q=this.rewardBlocks?.find(q=>q.b===o&&!q.used);if(q&&(!q.breakable||fresh)&&this.p.position.y>q.y+(q.mapH||56)/2-3&&(q.flight||this.p.bounds.min.y>=q.y+(q.mapH||56)/2-16)){this.hitRewardBlock(q);continue;}if(o.position.y>this.p.position.y+10&&this.p.bounds.max.y<=o.bounds.min.y+14){this.ground=this.time.now;this.jumps=0;this.airDashes=0;if((o===this.pad?.b&&this.pad.props[2]>.8||this.items.some(a=>a.b===o&&a.name==='彈簧'))&&this.time.now>(this.bounce||0)){this.bounce=this.time.now+400;this.matter.body.setVelocity(this.p,{x:this.p.velocity.x,y:-MOVEMENT.spring});this.jumps=1;this.ground=-999;}}}}
}
for (const key of Object.getOwnPropertyNames(Part_physics.prototype)) { if(key!=="constructor") Object.defineProperty(World.prototype,key,Object.getOwnPropertyDescriptor(Part_physics.prototype,key)); }
