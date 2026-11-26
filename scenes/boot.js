'use strict';
class Boot extends Phaser.Scene{
constructor(){super('boot')}
preload(){Lab.prototype.preload.call(this);}
create(){this.registry.set('bootReady',true);setTimeout(()=>{menu();document.getElementById('startup')?.remove();},Math.max(0,3000-(performance.now()-startupAt)));}
}
