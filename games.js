/* =================== ИГРЫ =================== */
const gameEl=$('#game'),cv=$('#gameCanvas'),ctx=cv.getContext('2d');
const gameScoreEl=$('#gameScore'),gameMsg=$('#gameMsg'),gameClose=$('#gameClose'),gameMenu=$('#gameMenu');
let G=null,gameMode='flappy',keys={};
const PS=4;
const PAC=["###############","#......#......#","#.##.#.#.#.##.#","#.............#","#.##.###.###.##","#.............#","###.#.###.#.###","#...#.....#...#","###.#.###.#.###","#.............#","#.##.###.###.##","#......#......#","#.##.#.#.#.##.#","#.............#","###############"];

function sizeCanvas(){cv.width=innerWidth;cv.height=innerHeight;}
window.addEventListener('resize',()=>{if(G&&!gameEl.hidden)sizeCanvas();});

/* ===== ФОНОВАЯ МУЗЫКА (генерируется, своя для каждой игры) ===== */
let AC=null;
function ac(){if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC;}
function note(freq,when,dur,type,vol){
  const c=ac();const o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.value=freq;o.connect(g);g.connect(c.destination);
  g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(vol,when+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,when+dur);
  o.start(when);o.stop(when+dur+0.05);
}
let musicTimer=null,musicIdx=0;
const MUSIC={
  flappy:{step:0.24,type:'triangle',vol:0.05,seq:[523,0,659,0,784,0,659,0,523,0,659,0,880,0,784,0]},
  invaders:{step:0.16,type:'square',vol:0.04,seq:[220,220,0,220,0,196,220,0,262,0,220,0,196,0,165,0]},
  pacman:{step:0.14,type:'square',vol:0.04,seq:[392,0,494,587,0,494,392,0,494,587,659,0,587,494,392,0]}
};
function startMusic(mode){
  stopGameMusic();
  const m=MUSIC[mode];if(!m)return;
  musicIdx=0;let next=ac().currentTime+0.1;
  musicTimer=setInterval(()=>{
    const c=ac();
    while(next<c.currentTime+0.3){
      const f=m.seq[musicIdx%m.seq.length];
      if(f)note(f,next,m.step*0.9,m.type,m.vol);
      if(musicIdx%4===0&&f)note(f/2,next,m.step*1.8,'sine',m.vol*0.8);
      next+=m.step;musicIdx++;
    }
  },100);
}
function stopGameMusic(){if(musicTimer){clearInterval(musicTimer);musicTimer=null;}}

function newGame(mode){
  gameMode=mode;sizeCanvas();
  G={started:false,over:false,waitRestart:false,raf:0,frame:0,
     owl:{x:Math.max(90,cv.width*.28),y:cv.height/2,vy:0,r:26,pdx:0,pdy:0},
     obs:[],passed:0,spawn:80,bullets:[],ebullets:[],player:{x:cv.width/2,y:cv.height-70,cd:0},inv:[],invDir:1,boss:null,bossSpawned:false};
  if(mode==='invaders'){const cols=8,rows=4;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)G.inv.push({x:cv.width/2+(c-(cols-1)/2)*60,y:90+r*46,alive:true});}
  if(mode==='pacman'){
    G.ts=Math.min(cv.width/15,cv.height/15);G.ox=(cv.width-15*G.ts)/2;G.oy=(cv.height-15*G.ts)/2;
    G.owl={tx:7.5,ty:13.5,pdx:0,pdy:0};
    G.ghosts=[
      {tx:5.5,ty:7.5,c:0,t:0,lastDx:0,lastDy:0},
      {tx:6.5,ty:7.5,c:1,t:0,lastDx:0,lastDy:0},
      {tx:7.5,ty:7.5,c:2,t:0,lastDx:0,lastDy:0,wx:3,wy:3,wt:0},
      {tx:8.5,ty:7.5,c:3,t:0,lastDx:0,lastDy:0,c3x:14.5,c3y:14.5}
    ];
    G.dots=[];for(let y=0;y<15;y++)for(let x=0;x<15;x++)if(PAC[y][x]==='.')G.dots.push({x:x+.5,y:y+.5,taken:false});
  }
  gameScoreEl.textContent='0';gameMsg.hidden=false;
  if(mode==='flappy')gameMsg.innerHTML='тыкни чтобы лететь';
  else if(mode==='invaders')gameMsg.innerHTML='← → / A D - движение<br>ПРОБЕЛ - огонь';
  else gameMsg.innerHTML='стрелка / WASD = 1 клетка';
}
function startGame(mode){gameMenu.hidden=true;gameEl.hidden=false;newGame(mode);startMusic(mode);cancelAnimationFrame(G.raf);loop();}
function closeGame(){if(G){G.over=true;cancelAnimationFrame(G.raf);}stopGameMusic();gameEl.hidden=true;}
function endGame(screamFirst){if(!G||G.over)return;G.over=true;cancelAnimationFrame(G.raf);stopGameMusic();if(screamFirst){showScream(()=>{showGameOver();});}else{playSound('lose');showGameOver();}}
function winGame(){if(!G||G.over)return;G.over=true;cancelAnimationFrame(G.raf);stopGameMusic();playSound('win');gameMsg.hidden=false;gameMsg.innerHTML=`победа!<br>счет: ${G.passed}<br><span class="small">тыкни чтобы заново</span>`;G.waitRestart=true;confetti(gameMsg);}
function showGameOver(){gameMsg.hidden=false;gameMsg.innerHTML=`game over<br>счет: ${G.passed}<br><span class="small">тыкни чтобы заново</span>`;G.waitRestart=true;}
function flap(){if(!G.started){G.started=true;gameMsg.hidden=true;}if(gameMode==='flappy'){G.owl.vy=-8.5;playSound('jump');}}

/* Pac-Man: один клик = одна клетка */
function pacStep(dx,dy){
  const ow=G.owl;
  const cx=Math.floor(ow.tx),cy=Math.floor(ow.ty);
  if(!wallAt(cx+dx,cy+dy)){ow.tx=cx+dx+0.5;ow.ty=cy+dy+0.5;ow.pdx=dx;ow.pdy=dy;}
}

gameEl.addEventListener('pointerdown',e=>{
  if(e.target.closest('#gameClose'))return;
  if(G.over){if(G.waitRestart){G.waitRestart=false;newGame(gameMode);startMusic(gameMode);cancelAnimationFrame(G.raf);loop();}return;}
  if(gameMode==='flappy')flap();else{G.started=true;gameMsg.hidden=true;}
});
window.addEventListener('keydown',e=>{
  if(gameEl.hidden)return;
  const codes=['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD'];
  if(codes.includes(e.code))e.preventDefault();
  keys[e.code]=true;
  if(gameMode==='flappy'&&(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW')){if(!G.over)flap();}
  else if(gameMode==='pacman'){
    if(!G.started){G.started=true;gameMsg.hidden=true;}
    if(!G.over){
      let dx=0,dy=0;
      if(e.code==='ArrowLeft'||e.code==='KeyA')dx=-1;
      else if(e.code==='ArrowRight'||e.code==='KeyD')dx=1;
      else if(e.code==='ArrowUp'||e.code==='KeyW')dy=-1;
      else if(e.code==='ArrowDown'||e.code==='KeyS')dy=1;
      if(dx||dy)pacStep(dx,dy);
    }
  }
  else{G.started=true;gameMsg.hidden=true;}
});
window.addEventListener('keyup',e=>{keys[e.code]=false;});
gameClose.addEventListener('click',e=>{e.stopPropagation();closeGame();});
$('#gameSticker').addEventListener('click',e=>{e.stopPropagation();gameMenu.hidden=false;});
gameMenu.addEventListener('click',e=>{const b=e.target.closest('.gm-btn');if(!b)return;const m=b.dataset.game;if(m==='close'){gameMenu.hidden=true;return;}startGame(m);});

/* ===== РИСОВАНИЕ ===== */
function drawPixelPenis(x,y,w,h,flip,color){
  if(h<20)return;
  const T=Math.max(2,PS);
  const pink=color||'#ff8fb2',dark='#e06c9f',light='#ffd9ea',out='#241531';
  const headH=Math.max(12,Math.min(w*.85,h*.4));
  const ballD=Math.min(w*.42,h*.3);
  const sx=x+w*.22,sw=w*.56;
  const R=(rx,ry,rw,rh,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.floor(rx/T)*T,Math.floor(ry/T)*T,Math.ceil(rw/T)*T,Math.ceil(rh/T)*T);};
  const ball=(bx,by)=>{R(bx,by,ballD,ballD,out);R(bx+T,by+T,ballD-2*T,ballD-2*T,pink);};
  if(!flip){
    const headTop=y,shaftTop=y+headH-T;
    R(sx-T,shaftTop,sw+2*T,h-(headH-T),out);R(sx,shaftTop+T,sw,h-(headH-T)-T,pink);
    R(x,headTop,w,headH,out);R(x+T,headTop+T,w-2*T,headH-2*T,pink);R(x+T*2,headTop+T,T*2,Math.max(T,headH*.35),light);
    const by=y+h-ballD*.7;ball(x+w*.02,by);ball(x+w*.56,by);
  }else{
    const headTop=y+h-headH,shaftTop=y+ballD*.5;
    ball(x+w*.02,y);ball(x+w*.56,y);
    R(sx-T,shaftTop,sw+2*T,(headTop+T)-shaftTop,out);R(sx,shaftTop+T,sw,Math.max(T,(headTop+T)-shaftTop-2*T),pink);
    R(x,headTop,w,headH,out);R(x+T,headTop+T,w-2*T,headH-2*T,pink);R(x+T*2,headTop+T,T*2,Math.max(T,headH*.35),light);
  }
}
function drawBG(W,H,frame){
  ctx.fillStyle='#3d2817';ctx.fillRect(0,0,W,H);
  const sc=['#5d4037','#4e342e','#3e2723'];
  for(let y=0;y<H;y+=40)for(let x=0;x<W;x+=60){ctx.fillStyle=sc[(x/60+y/40)%3|0];ctx.fillRect(x,y,60,40);ctx.strokeStyle='#2d1810';ctx.lineWidth=2;ctx.strokeRect(x,y,60,40);}
  ctx.fillStyle='#2d1810';ctx.fillRect(0,H-60,W,60);
  for(let x=0;x<W;x+=200){const grad=ctx.createRadialGradient(x+6,H*.3-10,8,x+6,H*.3-10,120);grad.addColorStop(0,'rgba(255,165,0,.4)');grad.addColorStop(1,'rgba(255,50,20,0)');ctx.fillStyle=grad;ctx.fillRect(x-114,H*.3-130,240,240);ctx.fillStyle='#8b4513';ctx.fillRect(x,H*.3,12,40);const fy=H*.3-24+Math.sin(frame*.3+x)*6;ctx.fillStyle='#ff6b35';ctx.fillRect(x+2,fy,8,12);ctx.fillStyle='#ffd23f';ctx.fillRect(x+4,fy-6,4,8);}
}
function drawBGShoot(W,H,frame){ctx.fillStyle='#10102a';ctx.fillRect(0,0,W,H);for(let i=0;i<50;i++){ctx.fillStyle='#ffd23f';ctx.fillRect((i*97+frame)%W,(i*53)%H,2,2);}}
function drawBGPac(W,H){
  ctx.fillStyle='#10102a';ctx.fillRect(0,0,W,H);
  const ts=G.ts;
  for(let y=0;y<15;y++)for(let x=0;x<15;x++){if(PAC[y][x]==='#'){ctx.fillStyle='#3d2817';ctx.fillRect(G.ox+x*ts,G.oy+y*ts,ts,ts);ctx.strokeStyle='#5d4037';ctx.strokeRect(G.ox+x*ts,G.oy+y*ts,ts,ts);}}
  G.dots.forEach(d=>{if(!d.taken){ctx.fillStyle='#ffd23f';ctx.fillRect(G.ox+d.x*ts-2,G.oy+d.y*ts-2,4,4);}});
}
function drawOwlSprite(px,py,size,moving){drawPixelOwl(ctx,px,py,size,(G.frame>>3),moving);}

function wallAt(tx,ty){if(tx<0||ty<0||tx>14||ty>14)return true;return PAC[Math.floor(ty)][Math.floor(tx)]==='#';}

function ghostMove(g,tx,ty){
  const cx=Math.floor(g.tx),cy=Math.floor(g.ty);
  const dirs=[[1,0],[-1,0],[0,1],[0,-1]].filter(d=>!wallAt(cx+d[0],cy+d[1]));
  if(!dirs.length)return;
  const cur=[g.lastDx||0,g.lastDy||0];
  let opts=dirs.length>1?dirs.filter(d=>!(d[0]===-cur[0]&&d[1]===-cur[1])):dirs;
  if(!opts.length)opts=dirs;
  let best=opts[0],bestD=1e9;
  for(const d of opts){
    const nx=cx+d[0],ny=cy+d[1];
    let dd=(nx-tx)*(nx-tx)+(ny-ty)*(ny-ty);
    for(const o2 of G.ghosts){if(o2!==g&&Math.floor(o2.tx)===nx&&Math.floor(o2.ty)===ny)dd+=10;}
    if(dd<bestD){bestD=dd;best=d;}
  }
  if(g.c>=2&&Math.random()<0.3)best=opts[Math.floor(Math.random()*opts.length)];
  g.lastDx=best[0];g.lastDy=best[1];
  g.tx=cx+best[0]+0.5;g.ty=cy+best[1]+0.5;
}

function loop(){
  if(!G||G.over)return;
  G.raf=requestAnimationFrame(loop);
  G.frame++;
  const W=cv.width,H=cv.height;
  if(G.started){
    if(gameMode==='flappy'){
      const ow=G.owl;
      ow.vy+=.45;ow.y+=ow.vy;
      G.spawn--;if(G.spawn<=0){const gap=Math.max(180,Math.min(240,H*.32));const c=120+Math.random()*Math.max(60,H-260);G.obs.push({x:W+60,gapTop:c-gap/2,gapBottom:c+gap/2,passed:false});G.spawn=115;}
      G.obs.forEach(o=>o.x-=3);G.obs=G.obs.filter(o=>o.x>-140);
      for(const o of G.obs){if(!o.passed&&o.x+72<ow.x-ow.r){o.passed=true;G.passed++;gameScoreEl.textContent=G.passed;playSound('tap');}if(ow.x+ow.r*.8>o.x+72*.15&&ow.x-ow.r*.8<o.x+72*.85){if(ow.y-ow.r*.8<o.gapTop||ow.y+ow.r*.8>o.gapBottom){draw(W,H);endGame(false);return;}}}
      if(ow.y+ow.r>H-60){ow.y=H-60-ow.r;draw(W,H);endGame(false);return;}
      if(ow.y-ow.r<0){ow.y=ow.r;ow.vy=0;}
    }
    else if(gameMode==='invaders'){
      const p=G.player,sp=6;
      if(keys['ArrowLeft']||keys['KeyA'])p.x=Math.max(30,p.x-sp);
      if(keys['ArrowRight']||keys['KeyD'])p.x=Math.min(W-30,p.x+sp);
      if(p.cd>0)p.cd--;
      if(keys['Space']&&p.cd<=0){G.bullets.push({x:p.x,y:p.y-24});p.cd=14;playSound('jump');}
      G.bullets.forEach(b=>b.y-=9);
      G.bullets=G.bullets.filter(b=>b.y>-20&&!b.dead);
      let minx=1e9,maxx=-1e9,alive=0;
      G.inv.forEach(e=>{if(e.alive){alive++;minx=Math.min(minx,e.x);maxx=Math.max(maxx,e.x);}});
      if(alive>0){const spd=1+(1-alive/32)*2.5;if(maxx>W-40&&G.invDir>0)G.invDir=-1;if(minx<40&&G.invDir<0)G.invDir=1;const desc=(maxx>=W-40&&G.invDir>0)||(minx<=40&&G.invDir<0);G.inv.forEach(e=>{if(!e.alive)return;if(desc)e.y+=2;else e.x+=G.invDir*spd;});}
      else if(!G.bossSpawned){G.bossSpawned=true;G.boss={x:W/2,y:150,hp:30,dir:1,cd:70};playSound('move');}
      for(const b of G.bullets){for(const e of G.inv){if(e.alive&&Math.abs(b.x-e.x)<24&&Math.abs(b.y-e.y)<20){e.alive=false;b.dead=true;G.passed++;gameScoreEl.textContent=G.passed;playSound('tap');break;}}}
      if(G.boss){for(const b of G.bullets){if(!b.dead&&Math.abs(b.x-G.boss.x)<70&&Math.abs(b.y-G.boss.y)<80){b.dead=true;G.boss.hp--;G.passed++;gameScoreEl.textContent=G.passed;playSound('tap');}}}
      G.bullets=G.bullets.filter(b=>!b.dead);
      if(G.boss&&G.boss.hp<=0){G.boss=null;draw(W,H);winGame();return;}
      if(G.boss){const b=G.boss;b.x+=b.dir*2.5;if(b.x>W-90)b.dir=-1;if(b.x<90)b.dir=1;b.y=150+Math.sin(G.frame*.05)*20;b.cd--;if(b.cd<=0){G.ebullets.push({x:b.x-25,y:b.y+70});G.ebullets.push({x:b.x+25,y:b.y+70});b.cd=45+Math.random()*30;}}
      G.ebullets.forEach(b=>b.y+=5);
      G.ebullets=G.ebullets.filter(b=>b.y<H+20);
      for(const b of G.ebullets){if(Math.abs(b.x-p.x)<18&&Math.abs(b.y-p.y)<18){draw(W,H);endGame(false);return;}}
      for(const e of G.inv){if(e.alive&&e.y>p.y-30){draw(W,H);endGame(false);return;}}
      G.owl.x=p.x;G.owl.y=p.y;
    }
    else if(gameMode==='pacman'){
      const ow=G.owl;
      G.dots.forEach(d=>{if(!d.taken&&Math.hypot(d.x-ow.tx,d.y-ow.ty)<.4){d.taken=true;G.passed++;gameScoreEl.textContent=G.passed;playSound('tap');}});
      if(G.dots.every(d=>d.taken)){draw(W,H);endGame(true);return;}
      for(const g of G.ghosts){
        g.t=(g.t||0)-1;
        if(g.t<=0){
          let tx=ow.tx,ty=ow.ty;
          if(g.c===1){tx=ow.tx+(ow.pdx||0)*4;ty=ow.ty+(ow.pdy||0)*4;}
          else if(g.c===2){g.wt=(g.wt||0)-1;if(g.wt<=0){g.wx=1+Math.random()*13;g.wy=1+Math.random()*13;g.wt=120;}tx=g.wx;ty=g.wy;}
          else if(g.c===3){if(Math.hypot(ow.tx-g.tx,ow.ty-g.ty)<5){tx=g.c3x;ty=g.c3y;}}
          ghostMove(g,tx,ty);
          g.t=[10,12,14,16][g.c];
        }
      }
      for(const g of G.ghosts){if(Math.hypot(g.tx-ow.tx,g.ty-ow.ty)<.5){draw(W,H);endGame(false);return;}}
    }
  }
  draw(W,H);
}

function draw(W,H){
  if(gameMode==='flappy'){
    drawBG(W,H,G.frame);
    for(const o of G.obs){if(o.gapTop>10)drawPixelPenis(o.x,0,72,o.gapTop,true);const h=H-o.gapBottom;if(h>10)drawPixelPenis(o.x,o.gapBottom,72,h,false);}
    drawOwlSprite(G.owl.x,G.owl.y,52,true);
  }else if(gameMode==='invaders'){
    drawBGShoot(W,H,G.frame);
    G.bullets.forEach(b=>{ctx.fillStyle='#ffd23f';ctx.fillRect(b.x-2,b.y-8,4,12);});
    G.ebullets.forEach(b=>{ctx.fillStyle='#e8524a';ctx.fillRect(b.x-2,b.y-6,4,12);});
    G.inv.forEach(e=>{if(e.alive)drawPixelPenis(e.x-20,e.y-20,40,40,false);});
    if(G.boss){drawPixelPenis(G.boss.x-70,G.boss.y-80,140,160,true);ctx.fillStyle='#000';ctx.fillRect(W/2-110,60,220,14);ctx.fillStyle='#e8524a';ctx.fillRect(W/2-107,63,Math.max(0,214*G.boss.hp/30),8);}
    drawOwlSprite(G.player.x,G.player.y,52,(keys['ArrowLeft']||keys['ArrowRight']||keys['KeyA']||keys['KeyD']));
  }else if(gameMode==='pacman'){
    drawBGPac(W,H);
    const ts=G.ts;const gc=['#e8524a','#2b52dd','#2fa36b','#ff9f2e'];
    G.ghosts.forEach(g=>{drawPixelPenis(G.ox+g.tx*ts-14,G.oy+g.ty*ts-14,28,28,false,gc[g.c]);});
    drawOwlSprite(G.ox+G.owl.tx*ts,G.oy+G.owl.ty*ts,ts*.9,(G.owl.pdx||G.owl.pdy?true:false));
  }
}