'use strict';
const startupAt=performance.now();

const coverProbe=new Image();coverProbe.onerror=()=>{const e=document.getElementById('error');if(e)e.textContent='找不到 assets/ui/main_background.png';};coverProbe.src='assets/ui/main_background.png';
game=new Phaser.Game({type:Phaser.AUTO,pixelArt:true,parent:'game',width:W,height:H,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},physics:{default:'matter',matter:{gravity:{y:1},debug:false}},scene:[Boot,Lobby,Dorm,Lab,World,Loading]});

// Keep world units and vertical field of view fixed; adapt horizontal view.
function fitWorldView(scene){
 const host=document.getElementById('game');
 const width=Math.max(960,Math.round(H*host.clientWidth/Math.max(1,host.clientHeight)));
 if(game.scale.gameSize.width!==width) game.scale.setGameSize(width,H);
 scene.cameras.main.setSize(width,H);
 for(const [layer] of scene.parallax||[]) layer.setSize(width,H);
 if(scene.help) scene.help.setWordWrapWidth(width-60);
}
function resetFixedView(scene){
 if(scene.scale.gameSize.width!==W) scene.scale.setGameSize(W,H);
 scene.cameras.main.setSize(W,H);
}
window.addEventListener('resize',()=>{if(game.scene.isActive('world')) fitWorldView(game.scene.getScene('world'));});
