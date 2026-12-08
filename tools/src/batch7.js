/* ================= BATCH 7 (91–100) ================= */
(function(){const css=`
.m10{display:grid;gap:2px;margin-top:6px;touch-action:none;position:relative}
.m10 div{display:flex;align-items:center;justify-content:center;font-weight:800;border-radius:50%;background:#dc2626;color:#fff}
.m10 div.e{background:transparent}.m10 div.s{background:#facc15;color:#000}
.tubes{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:18px;max-width:420px}
.tube{width:44px;height:180px;border:3px solid #6b6b90;border-top:none;border-radius:0 0 22px 22px;display:flex;flex-direction:column-reverse;align-items:center;padding:4px 0;gap:3px;transition:transform .12s}
.tube.s{transform:translateY(-14px);border-color:#22d3ee}.tube div{width:34px;height:34px;border-radius:50%}
.bp{display:grid;gap:2px;background:#26263a;padding:3px;border-radius:8px;margin-top:6px}
.bp div{border-radius:4px;background:#1a1a2a}.bp .f{background:#7c5cff}.bp .pv{background:#22d3ee66}.bp .bad{background:#ef444466}
.pcs{display:flex;gap:14px;justify-content:center;align-items:center;margin-top:14px;min-height:90px}
.pc2{display:grid;gap:2px;padding:6px;border-radius:10px;background:#1d1d2b}.pc2.s{outline:3px solid #22d3ee}.pc2.u{opacity:.25}
.pc2 div{width:16px;height:16px;border-radius:3px}.pc2 .f{background:#a78bfa}
.lad{display:flex;flex-direction:column;gap:5px;align-items:center;margin:8px 0}
.lad div{font-size:22px;font-weight:800;letter-spacing:6px;text-transform:uppercase;padding:4px 14px;border-radius:8px;background:#26263a}
.lad .e{background:#166534}.lad .c{background:#4c3fa8;min-width:120px;text-align:center}
.utt{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}
.utt>div{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;padding:3px;border-radius:8px;background:#26263a;position:relative}
.utt>div.act{background:#4c3fa8}.utt>div .c{background:#1a1a2a;border-radius:4px;display:flex;align-items:center;justify-content:center;font-weight:900}
.utt>div .big{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#0009;border-radius:8px}
.dom{display:inline-flex;align-items:center;gap:2px;background:#fafafa;color:#111;border-radius:6px;padding:3px 6px;font-weight:900;font-size:17px;margin:3px}
.dom i{width:2px;height:18px;background:#111;display:inline-block}.dom.ok{outline:3px solid #22d3ee}.dom.no{opacity:.45}
`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();

/* 91. MAKE TEN */
GAMES.push({id:'make10',name:'Make Ten',icon:'🍎',tag:'t',desc:'Drag a box around apples whose numbers add up to exactly 10.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const C=8,R=10,goal=[40,60,80][lv];let t=[150,120,100][lv],G=Array.from({length:C*R},()=>1+rnd(9)),score=0,over=false,a=null,b=null;
  const{w,h}=avail();const cs=Math.floor(Math.min((w-2*C)/C,(h-50-2*R)/R));const bd=$('div','m10',st);bd.style.gridTemplateColumns=`repeat(${C},${cs}px)`;bd.style.gridAutoRows=cs+'px';
  const els=G.map(()=>{const d=$('div','',bd);d.style.fontSize=cs*.5+'px';return d});const msg=$('div','status',st,'Drag across a rectangle of apples that sums to 10');
  const cell=e=>{const r=bd.getBoundingClientRect();const c=clamp(Math.floor((e.clientX-r.left)/(cs+2)),0,C-1),rr=clamp(Math.floor((e.clientY-r.top)/(cs+2)),0,R-1);return[c,rr]};
  const sel=()=>{if(!a||!b)return[];const o=[];for(let y=Math.min(a[1],b[1]);y<=Math.max(a[1],b[1]);y++)for(let x=Math.min(a[0],b[0]);x<=Math.max(a[0],b[0]);x++)if(G[y*C+x])o.push(y*C+x);return o};
  const render=()=>{const S=new Set(sel());const sum=[...S].reduce((q,i)=>q+G[i],0);els.forEach((d,i)=>{d.textContent=G[i]||'';d.className=G[i]?(S.has(i)?'s':''):'e'});if(a)msg.textContent=`Sum: ${sum}`;api.info(`Cleared <b>${score}</b>/${goal} ⏱ <b>${Math.ceil(t)}</b>`)};
  ctx.on(bd,'pointerdown',e=>{if(over)return;a=b=cell(e);bd.setPointerCapture(e.pointerId);render()});ctx.on(bd,'pointermove',e=>{if(a){b=cell(e);render()}});
  ctx.on(bd,'pointerup',()=>{const S=sel();const sum=S.reduce((q,i)=>q+G[i],0);if(S.length&&sum===10){S.forEach(i=>G[i]=0);score+=S.length;beep(600+S.length*60,100);if(score>=goal){over=true;api.end(true,'Perfect tens!',`Cleared ${score} apples`)}}else if(S.length>1)beep(160,60);a=b=null;render();msg.textContent='Drag across a rectangle of apples that sums to 10'});
  ctx.loop(dt=>{if(over)return;t-=dt;if(t<=0){over=true;const bb=best('m10'+lv,score);api.end(false,'Time’s up',`Cleared ${score} of ${goal} · Best ${bb}`)}});ctx.every(render,500);render();
}});

/* 92. TANK BATTLE */
GAMES.push({id:'tanks',name:'Tank Battle',icon:'💥',tag:'b',desc:'Set your angle and power, mind the wind, and hit the enemy tank.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,460)),H=Math.floor(Math.min(h-120,W*.85));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;const pad=$('div','pad',st);pad.style.flexWrap='wrap';
  const T=[];let base=H*.65;for(let x=0;x<=W;x+=4){base=clamp(base+(Math.random()-.5)*10*s,H*.35,H*.85);T.push(base)}for(let k=0;k<3;k++){const c=rnd(T.length),r=20+rnd(30);for(let i=-r;i<=r;i++)if(T[c+i]!=null)T[c+i]-=Math.cos(i/r*Math.PI/2)*30*s}
  const ty=x=>T[clamp(Math.round(x/4),0,T.length-1)];const P=[{x:W*.12,hp:3,ang:45,pow:60},{x:W*.88,hp:3,ang:135,pow:60}];P.forEach(p=>{const y=ty(p.x);for(let i=-6;i<=6;i++){const k=Math.round(p.x/4)+i;if(T[k]!=null)T[k]=y}});
  let wind=0,turn=0,shot=null,boom=null,over=false,lastErr=null;const newWind=()=>wind=(Math.random()-.5)*[20,40,60][lv]*s;newWind();
  const inf=()=>api.info(`You <b>${'❤️'.repeat(Math.max(0,P[0].hp))}</b> CPU <b>${'❤️'.repeat(Math.max(0,P[1].hp))}</b> <b>${P[0].ang}°</b> Pow <b>${P[0].pow}</b> 🌬<b>${wind>0?'→':'←'}${Math.abs(Math.round(wind/s))}</b>`);
  const adj=(k,d)=>{if(turn||shot)return;P[0][k]=clamp(P[0][k]+d,k==='ang'?5:20,k==='ang'?90:100);inf()};
  padBtn(ctx,pad,'∠−',()=>adj('ang',-1),true);padBtn(ctx,pad,'∠+',()=>adj('ang',1),true);padBtn(ctx,pad,'P−',()=>adj('pow',-1),true);padBtn(ctx,pad,'P+',()=>adj('pow',1),true);padBtn(ctx,pad,'🔥',()=>{if(!turn&&!shot&&!over)fire(0)});
  function fire(i){const p=P[i],a=p.ang*Math.PI/180,v=p.pow*5.2*s;shot={x:p.x,y:ty(p.x)-10*s,vx:Math.cos(a)*v,vy:-Math.sin(a)*v,by:i};beep(180,200,'square')}
  function cpuAim(){const p=P[1],tx=P[0].x;let best_=null;for(let ang=100;ang<=170;ang+=2)for(let pow=25;pow<=100;pow+=1){const a=ang*Math.PI/180,v=pow*5.2*s;let x=p.x,y=ty(p.x)-10*s,vx=Math.cos(a)*v,vy=-Math.sin(a)*v;
      for(let k=0;k<600;k++){vx+=wind*.02;vy+=300*s*.02;x+=vx*.02;y+=vy*.02;if(x<0||x>W)break;if(y>=ty(x)){const e=Math.abs(x-tx);if(!best_||e<best_.e)best_={ang,pow,e};break}}}
    const err=[30,12,4][lv];p.ang=clamp(best_.ang+Math.round((Math.random()-.5)*err*.4),95,175);p.pow=clamp(best_.pow+Math.round((Math.random()-.5)*err),20,100)}
  function update(dt){if(boom){boom.t+=dt;if(boom.t>.6)boom=null}if(!shot)return;for(let k=0;k<3;k++){const d=dt/3;shot.vx+=wind*d;shot.vy+=300*s*d;shot.x+=shot.vx*d;shot.y+=shot.vy*d;
      if(shot.x<0||shot.x>W||shot.y>=ty(shot.x)){const x=shot.x,y=Math.min(shot.y,ty(x));boom={x,y,t:0};beep(90,400,'sawtooth');const R=28*s;for(let q=-R;q<=R;q+=4){const i=Math.round((x+q)/4);if(T[i]!=null)T[i]=Math.max(T[i],y+Math.sqrt(R*R-q*q)*.6)}
        P.forEach((p,i)=>{if(Math.hypot(p.x-x,ty(p.x)-6*s-y)<R+8*s){p.hp--;if(navigator.vibrate)navigator.vibrate(150)}});const by=shot.by;shot=null;inf();
        if(P[0].hp<=0||P[1].hp<=0){over=true;const win=P[1].hp<=0&&P[0].hp>0;ctx.after(()=>api.end(win,win?'Direct hit – victory!':'Your tank was destroyed',win?'Great shooting!':'The CPU won this battle.'),700);return}
        newWind();turn=1-by;inf();if(turn===1)ctx.after(()=>{cpuAim();fire(1)},900);return}}}
  function draw(){const sk=g.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#1e3a8a');sk.addColorStop(1,'#93c5fd');g.fillStyle=sk;g.fillRect(0,0,W,H);g.fillStyle='#166534';g.beginPath();g.moveTo(0,H);T.forEach((y,i)=>g.lineTo(i*4,y));g.lineTo(W,H);g.fill();
    P.forEach((p,i)=>{if(p.hp<=0)return;const y=ty(p.x);g.fillStyle=i?'#dc2626':'#2563eb';rrect(g,p.x-14*s,y-12*s,28*s,12*s,4*s);circ(g,p.x,y-12*s,7*s);const a=p.ang*Math.PI/180;g.strokeStyle=g.fillStyle;g.lineWidth=4*s;g.beginPath();g.moveTo(p.x,y-12*s);g.lineTo(p.x+Math.cos(a)*18*s,y-12*s-Math.sin(a)*18*s);g.stroke()});
    if(shot){g.fillStyle='#111';circ(g,shot.x,shot.y,3.5*s)}if(boom){g.fillStyle=`rgba(251,146,60,${1-boom.t/.6})`;circ(g,boom.x,boom.y,28*s*Math.min(1,boom.t*4))}
    g.fillStyle='#fff';g.font=`700 ${13*s}px system-ui`;g.textAlign='center';g.fillText(turn?'CPU is aiming…':'Your turn – adjust and press 🔥',W/2,16*s)}
  inf();ctx.loop(dt=>{update(dt);draw()});
}});

/* 93. DUCK SHOOT */
GAMES.push({id:'ducks',name:'Duck Shoot',icon:'🦆',tag:'a',desc:'Tap the flying ducks before they escape. Every miss costs a second!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,440)),H=Math.floor(Math.min(h-6,W*1.5));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const goal=[15,22,30][lv];let ducks=[],t=45,score=0,next=0,over=false,started=false,fx=[],tt=0;
  const inf=()=>api.info(`Ducks <b>${score}</b>/${goal} ⏱ <b>${Math.ceil(t)}</b>`);inf();
  ctx.on(cv,'pointerdown',e=>{if(over)return;started=true;const R=cv.getBoundingClientRect();const x=(e.clientX-R.left)*(W/R.width),y=(e.clientY-R.top)*(H/R.height);fx.push({x,y,l:.25});beep(140,60,'square');
    for(let k=ducks.length-1;k>=0;k--){const d=ducks[k];if(Math.hypot(x-d.x,y-d.y)<d.r*1.2){d.hit=true;d.vy=300*s;score++;beep(800,80);inf();if(score>=goal){over=true;const b=best('duck'+lv,score);ctx.after(()=>api.end(true,'Sharpshooter!',`${score} ducks with ${Math.ceil(t)}s left`),400)}return}}t-=1;inf()});
  function update(dt){tt+=dt;fx.forEach(f=>f.l-=dt);fx=fx.filter(f=>f.l>0);if(!started||over)return;t-=dt;if(t<=0){t=0;over=true;inf();const b=best('duck'+lv,score);api.end(false,'Time’s up',`${score} of ${goal} ducks · Best ${b}`);return}inf();
    next-=dt;if(next<=0){const L=Math.random()<.5;ducks.push({x:L?-30*s:W+30*s,y:H*(.15+Math.random()*.5),vx:(L?1:-1)*([110,150,200][lv]+score*3)*s,vy:0,ph:Math.random()*7,r:[24,20,16][lv]*s,hit:false});next=[1,.8,.6][lv]*(.6+Math.random()*.8)}
    ducks.forEach(d=>{if(d.hit){d.y+=d.vy*dt;return}d.x+=d.vx*dt;d.y+=Math.sin(tt*3+d.ph)*[40,70,110][lv]*s*dt});ducks=ducks.filter(d=>d.x>-60*s&&d.x<W+60*s&&d.y<H)}
  function draw(){const sk=g.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#38bdf8');sk.addColorStop(1,'#e0f2fe');g.fillStyle=sk;g.fillRect(0,0,W,H);g.fillStyle='#4d7c0f';g.fillRect(0,H*.82,W,H*.18);g.font=`${40*s}px system-ui`;g.textAlign='center';g.textBaseline='bottom';for(let x=10;x<W;x+=45*s)g.fillText('🌾',x,H*.86);
    g.textBaseline='middle';ducks.forEach(d=>{g.save();g.translate(d.x,d.y);if(d.vx>0)g.scale(-1,1);if(d.hit)g.rotate(Math.PI);g.font=`${d.r*2}px system-ui`;g.fillText('🦆',0,0);g.restore()});
    fx.forEach(f=>{g.strokeStyle=`rgba(255,255,255,${f.l*4})`;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,(1-f.l*4)*20*s+6,0,7);g.stroke()});if(!started){g.fillStyle='#0f172a';g.font=`700 ${18*s}px system-ui`;g.fillText('Tap to shoot',W/2,H*.75)}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 94. FISHING */
GAMES.push({id:'fishing',name:'Gone Fishing',icon:'🎣',tag:'a',desc:'Tap to cast, strike when the float dips, then hold to reel without snapping the line.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,420)),H=Math.floor(Math.min(h-6,W*1.5));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const goal=[5,6,7][lv],win=[1.3,.95,.65][lv];let casts=10,caught=0,state='idle',timer=0,bite=0,ten=.3,prog=0,hold=false,fish=null,msg='Tap to cast your line',tt=0;
  const FISH=['🐟','🐠','🐡','🦈','🐙','🦑'];const wy=H*.35;
  const inf=()=>api.info(`Caught <b>${caught}</b>/${goal} Casts left <b>${casts}</b>`);inf();
  const end=()=>{if(caught>=goal){best('fish'+lv,caught);api.end(true,'Great catch!',`${caught} fish`)}else if(caught+casts<goal){api.end(false,'Not enough fish',`Caught ${caught} of ${goal}`)}};
  ctx.on(cv,'pointerdown',e=>{e.preventDefault();hold=true;if(state==='idle'&&casts>0){casts--;state='wait';timer=1+Math.random()*3.5;msg='Wait for a bite…';beep(300,80);inf()}
    else if(state==='wait'){state='idle';msg='Too early – the fish swam off';beep(150,100);end()}else if(state==='bite'){state='reel';fish={e:FISH[rnd(lv===2?6:4)],pull:.4+Math.random()*.4*(lv+1)};ten=.35;prog=0;msg='Hold to reel – keep the line in the green!';beep(700,80)}});
  ctx.on(window,'pointerup',()=>hold=false);
  function update(dt){tt+=dt;if(state==='wait'){timer-=dt;if(timer<=0){state='bite';bite=win;msg='❗ BITE! Tap now!';beep(1000,100);if(navigator.vibrate)navigator.vibrate(80)}}
    else if(state==='bite'){bite-=dt;if(bite<=0){state='idle';msg='Too slow – it got away';end()}}
    else if(state==='reel'){const tug=(Math.sin(tt*3.1)+Math.sin(tt*5.3+1))*.5*fish.pull;ten+=((hold?.55:-.45)+tug*.6)*dt;if(hold)prog+=dt*.22*(1-Math.abs(ten-.5));
      if(ten>=1){state='idle';msg='💥 Snap! The line broke';beep(120,300,'sawtooth');end()}else if(ten<=0){state='idle';msg='The fish slipped off the hook';beep(150,150);end()}else if(prog>=1){state='idle';caught++;msg=`Caught a ${fish.e}!`;beep(880,200);inf();end()}}}
  function draw(){g.fillStyle='#bae6fd';g.fillRect(0,0,W,wy);g.fillStyle='#0369a1';g.fillRect(0,wy,W,H-wy);g.fillStyle='#78350f';g.fillRect(0,wy-30*s,W*.25,30*s);g.font=`${40*s}px system-ui`;g.textAlign='center';g.textBaseline='bottom';g.fillText('🧑',W*.12,wy-28*s);
    const bx=W*.62,by=wy+(state==='bite'?8*s+Math.sin(tt*30)*4*s:Math.sin(tt*2)*2*s);if(state!=='idle'){g.strokeStyle='#111';g.lineWidth=1;g.beginPath();g.moveTo(W*.2,wy-70*s);g.quadraticCurveTo(W*.45,wy-90*s,bx,by);g.stroke();g.fillStyle='#ef4444';circ(g,bx,by,6*s)}
    if(state==='reel'){g.font=`${46*s}px system-ui`;g.textBaseline='middle';g.fillText(fish.e,bx+Math.sin(tt*4)*30*s,H*.7-prog*H*.3);
      const bw=W*.8,x0=W*.1,y0=H-40*s;g.fillStyle='#1e293b';g.fillRect(x0,y0,bw,16*s);g.fillStyle='#16a34a';g.fillRect(x0+bw*.25,y0,bw*.5,16*s);g.fillStyle='#fff';g.fillRect(x0+bw*ten-3,y0-4*s,6,24*s);
      g.fillStyle='#facc15';g.fillRect(x0,y0-14*s,bw*prog,6*s)}
    g.fillStyle='#fff';g.font=`700 ${16*s}px system-ui`;g.textBaseline='middle';g.fillText(msg,W/2,H*.5)}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 95. DOMINOES */
GAMES.push({id:'domino',name:'Dominoes',icon:'🁫',tag:'b',desc:'Match the numbers at either end of the line. First to play all tiles wins.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  let bone=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)bone.push([a,b]);shuffle(bone);const H=[bone.splice(0,7),bone.splice(0,7)];let line=[],L=-1,R=-1,turn=0,done=false,passes=0;
  const canDraw=lv<2;const box=$('div','ctr',st);const opp=$('div','status',box,'');const ends=$('div','big',box,'');ends.style.margin='18px 0 6px';ends.style.fontSize='34px';
  const lineEl=$('div','',box);lineEl.style.cssText='max-width:420px;text-align:center;min-height:40px';const msg=$('div','status',box,'');const hand=$('div','',box);hand.style.cssText='max-width:420px;text-align:center;margin-top:10px';const pad=$('div','pad',box);
  const fits=t=>L<0||t[0]===L||t[1]===L||t[0]===R||t[1]===R;const tile=(t,cls)=>`<span class="dom ${cls||''}">${t[0]}<i></i>${t[1]}</span>`;
  function place(t,p){if(L<0){L=t[0];R=t[1];line=[t]}else if(t[0]===R||t[1]===R){R=t[0]===R?t[1]:t[0];line.push(t)}else{L=t[0]===L?t[1]:t[0];line.unshift(t)}H[p].splice(H[p].indexOf(t),1);passes=0;beep(400,50)}
  function render(){opp.textContent=`CPU has ${H[1].length} tiles · Boneyard ${bone.length}`;ends.textContent=L<0?'Play any tile':`${L}  ⟷  ${R}`;lineEl.innerHTML=line.slice(-8).map(t=>tile(t)).join('');
    hand.innerHTML='';H[0].forEach(t=>{const sp=document.createElement('span');sp.innerHTML=tile(t,turn===0&&fits(t)?'ok':'no');const el=sp.firstChild;el.onclick=()=>play(t);hand.appendChild(el)});
    api.info(`Your tiles <b>${H[0].length}</b>`);db.style.display=turn===0&&!H[0].some(fits)&&!done?'':'none';db.textContent=canDraw&&bone.length?'Draw a tile':'Pass'}
  function play(t){if(turn||done||!fits(t))return;place(t,0);if(!H[0].length)return finish(0);turn=1;render();ctx.after(cpu,700)}
  function finish(p){done=true;render();const pip=x=>x.reduce((a,t)=>a+t[0]+t[1],0);let wnr=p;if(p<0)wnr=pip(H[0])<=pip(H[1])?0:1;ctx.after(()=>api.end(wnr===0,wnr===0?'You win!':'CPU wins',p<0?`Blocked game – pips: you ${pip(H[0])}, CPU ${pip(H[1])}`:'All tiles played'),500)}
  function cpu(){if(done)return;let o=H[1].filter(fits);while(!o.length&&canDraw&&bone.length){H[1].push(bone.pop());o=H[1].filter(fits)}
    if(o.length){const t=lv===0?o[rnd(o.length)]:o.sort((a,b)=>(b[0]+b[1])-(a[0]+a[1]))[0];place(t,1);msg.textContent=`CPU played ${t[0]}|${t[1]}`;if(!H[1].length)return finish(1)}else{passes++;msg.textContent='CPU passed';if(passes>=2)return finish(-1)}turn=0;render()}
  const db=padBtn(ctx,pad,'Draw',()=>{if(turn||done)return;if(canDraw&&bone.length){H[0].push(bone.pop());beep(300,40);render();return}passes++;msg.textContent='You passed';if(passes>=2)return finish(-1);turn=1;render();ctx.after(cpu,700)},false,'wide');
  msg.textContent='Your turn – tap a highlighted tile';render();
}});

/* 96. BALL SORT */
GAMES.push({id:'ballsort',name:'Ball Sort',icon:'🧪',tag:'t',desc:'Sort the coloured balls so each tube holds just one colour.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const nc=[4,6,8][lv],CAP=4,CL=['#ef4444','#3b82f6','#22c55e','#facc15','#a855f7','#f97316','#ec4899','#14b8a6'];let T;
  do{const balls=shuffle([...Array(nc*CAP)].map((_,i)=>i%nc));T=[...Array(nc)].map((_,k)=>balls.slice(k*CAP,k*CAP+CAP));T.push([],[])}while(T.some(t=>t.length===CAP&&t.every(v=>v===t[0])));
  const start0=JSON.stringify(T);let sel=-1,moves=0,done=false,hist=[],extra=lv===2?1:2;const box=$('div','ctr',st);const tb=$('div','tubes',box);const pad=$('div','pad',box);
  const solved=()=>T.every(t=>!t.length||(t.length===CAP&&t.every(v=>v===t[0])));
  function render(){tb.innerHTML='';T.forEach((t,i)=>{const d=$('div','tube'+(i===sel?' s':''),tb);t.forEach(v=>{const b=$('div','',d);b.style.background=CL[v]});d.onclick=()=>tap(i)});api.info(`Moves <b>${moves}</b>`)}
  function tap(i){if(done)return;if(sel<0){if(T[i].length){sel=i;render()}return}if(i===sel){sel=-1;render();return}const a=T[sel],b=T[i];
    if(b.length<CAP&&(!b.length||b[b.length-1]===a[a.length-1])){hist.push(JSON.stringify(T));const c=a[a.length-1];while(a.length&&a[a.length-1]===c&&b.length<CAP)b.push(a.pop());moves++;beep(500,40)}else{beep(160,60);sel=i;if(!T[i].length)sel=-1;render();return}
    sel=-1;render();if(solved()){done=true;const bb=best('bsort'+lv,moves,true);ctx.after(()=>api.end(true,'All sorted!',`${moves} moves · Best ${bb}`,[['New puzzle',()=>start(curG,curL)]]),400)}}
  padBtn(ctx,pad,'↶ Undo',()=>{if(hist.length&&!done){T=JSON.parse(hist.pop());sel=-1;render()}},false,'wide').style.minWidth='90px';padBtn(ctx,pad,'⟲',()=>{T=JSON.parse(start0);moves=0;hist=[];sel=-1;render()});
  const xb=padBtn(ctx,pad,'＋ Tube',()=>{if(!extra||done)return;extra--;T.push([]);xb.textContent=extra?'＋ Tube':'No tubes';render()},false,'wide');xb.style.minWidth='90px';render();
}});

/* 97. BLOCK PUZZLE */
GAMES.push({id:'blocks',name:'Block Puzzle',icon:'🟪',tag:'t',desc:'Place the shapes to fill complete rows or columns and clear them.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const n=[9,8,8][lv],goal=[400,600,900][lv];const SH=[[[1]],[[1,1]],[[1],[1]],[[1,1,1]],[[1],[1],[1]],[[1,1],[1,1]],[[1,0],[1,1]],[[0,1],[1,1]],[[1,1],[1,0]],[[1,1,1],[0,1,0]],[[1,1,1,1]],[[1],[1],[1],[1]],[[1,1,1],[1,0,0]],[[1,1,1],[1,1,1],[1,1,1]],[[1,1,1,1,1]],[[1,0,0],[1,0,0],[1,1,1]],[[0,1,1],[1,1,0]]];
  const pool=lv===0?SH.slice(0,13):SH;const G=Array(n*n).fill(0);let pcs,sel=-1,score=0,over=false,hov=-1;
  const{w,h}=avail();const cs=Math.floor(Math.min((w-6-2*n)/n,(h-170)/n));const bd=$('div','bp',st);bd.style.gridTemplateColumns=`repeat(${n},${cs}px)`;bd.style.gridAutoRows=cs+'px';const els=G.map((_,i)=>{const d=$('div','',bd);d.onclick=()=>put(i);d.onpointerenter=()=>{hov=i;render()};return d});
  const tray=$('div','pcs',st);$('div','status',st,'Tap a shape, then tap where its top-left goes');
  const fits=(p,i)=>{const r=i/n|0,c=i%n;return p.every((row,y)=>row.every((v,x)=>!v||(r+y<n&&c+x<n&&!G[(r+y)*n+c+x])))};
  const anyFit=p=>G.some((_,i)=>fits(p,i));
  const deal=()=>{pcs=[0,1,2].map(()=>({p:pool[rnd(pool.length)],used:false}))};deal();
  function render(){const p=sel>=0?pcs[sel].p:null;const prev=new Set();let ok=false;if(p&&hov>=0){ok=fits(p,hov);const r=hov/n|0,c=hov%n;p.forEach((row,y)=>row.forEach((v,x)=>{if(v&&r+y<n&&c+x<n)prev.add((r+y)*n+c+x)}))}
    els.forEach((d,i)=>d.className=G[i]?'f':prev.has(i)?(ok?'pv':'bad'):'');tray.innerHTML='';pcs.forEach((q,k)=>{const d=$('div','pc2'+(k===sel?' s':'')+(q.used?' u':''),tray);d.style.gridTemplateColumns=`repeat(${q.p[0].length},16px)`;q.p.forEach(row=>row.forEach(v=>$('div',v?'f':'',d)));d.onclick=()=>{if(!q.used){sel=k;render()}}});
    api.info(`Score <b>${score}</b>/${goal} Best <b>${best('blk'+lv)||0}</b>`)}
  function put(i){if(over||sel<0)return;const p=pcs[sel].p;if(!fits(p,i)){beep(150,60);return}const r=i/n|0,c=i%n;let cells=0;p.forEach((row,y)=>row.forEach((v,x)=>{if(v){G[(r+y)*n+c+x]=1;cells++}}));score+=cells;pcs[sel].used=true;sel=-1;beep(400,40);
    const rows=[],cols=[];for(let k=0;k<n;k++){if([...Array(n).keys()].every(x=>G[k*n+x]))rows.push(k);if([...Array(n).keys()].every(y=>G[y*n+k]))cols.push(k)}
    rows.forEach(k=>{for(let x=0;x<n;x++)G[k*n+x]=0});cols.forEach(k=>{for(let y=0;y<n;y++)G[y*n+k]=0});const L=rows.length+cols.length;if(L){score+=L*n*L;beep(700+L*100,150)}
    if(pcs.every(q=>q.used))deal();render();if(score>=goal){over=true;const b=best('blk'+lv,score);return ctx.after(()=>api.end(true,'Block master!',`Score ${score} · Best ${b}`),300)}
    if(!pcs.some(q=>!q.used&&anyFit(q.p))){over=true;const b=best('blk'+lv,score);ctx.after(()=>api.end(false,'No space left',`Score ${score} of ${goal} · Best ${b}`),500)}}
  render();
}});

/* 98. WORD LADDER */
GAMES.push({id:'ladder',name:'Word Ladder',icon:'🪜',tag:'w',desc:'Change one letter at a time to turn the top word into the bottom word.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const list=WORDS[4].split(' '),set=new Set(list);const nb=x=>{const o=[];for(let i=0;i<4;i++)for(const ch of'abcdefghijklmnopqrstuvwxyz'){if(ch===x[i])continue;const y=x.slice(0,i)+ch+x.slice(i+1);if(set.has(y))o.push(y)}return o};
  const want=[3,4,5][lv];let A,B,par;for(let t=0;t<300;t++){A=list[rnd(list.length)];par={[A]:null};const dist={[A]:0},q=[A];while(q.length){const x=q.shift();for(const y of nb(x))if(!(y in dist)){dist[y]=dist[x]+1;par[y]=x;q.push(y)}}
    const c=Object.keys(dist).filter(k=>dist[k]===want);if(c.length){B=c[rnd(c.length)];break}}
  let path=[A],cur='',done=false,hints=0;const box=$('div','ctr',st);const lad=$('div','lad',box);const msg=$('div','status',box,'Each word must be a real 4-letter word');const kb=$('div','kb',box);const keyEl={};
  ['qwertyuiop','asdfghjkl','+zxcvbnm-'].forEach(l=>{const kr=$('div','kr',kb);[...l].forEach(k=>{const lab=k==='+'?'Enter':k==='-'?'⌫':k;const b=$('button',k==='+'||k==='-'?'wide':'',kr,lab);b.onclick=()=>key(k==='+'?'Enter':k==='-'?'Backspace':k)})});
  const pad=$('div','pad',box);padBtn(ctx,pad,'💡 Hint',()=>{if(done)return;const last=path[path.length-1];let x=B,chain=[];while(x){chain.push(x);x=par[x]}
    const bfs={[last]:null},q=[last];while(q.length){const a=q.shift();if(a===B)break;for(const y of nb(a))if(!(y in bfs)){bfs[y]=a;q.push(y)}}let y=B;while(bfs[y]!==last&&bfs[y]!=null)y=bfs[y];if(bfs[y]===last){hints++;cur=y;submit()}},false,'wide');
  padBtn(ctx,pad,'↶ Back',()=>{if(path.length>1&&!done){path.pop();render()}},false,'wide');
  function render(){lad.innerHTML='';path.forEach(x=>$('div','',lad,x));if(!done)$('div','c',lad,(cur+'____').slice(0,4));$('div','e',lad,B);api.info(`Steps <b>${path.length-1}</b> Shortest <b>${want}</b> Hints <b>${hints}</b>`)}
  function key(k){if(done)return;msg.textContent='Each word must be a real 4-letter word';if(k==='Backspace')cur=cur.slice(0,-1);else if(k==='Enter')return submit();else if(cur.length<4)cur+=k;render()}
  function submit(){const last=path[path.length-1];const diff=[...cur].filter((ch,i)=>ch!==last[i]).length;if(cur.length<4){msg.textContent='Need 4 letters';return}
    if(diff!==1){msg.textContent='Change exactly one letter';beep(160,100);return}if(!set.has(cur)){msg.textContent=`“${cur.toUpperCase()}” isn’t in the word list`;beep(160,100);return}
    path.push(cur);cur='';beep(600,60);if(path[path.length-1]===B){done=true;render();const st2=path.length-1;const b=best('lad'+lv,st2,true);return ctx.after(()=>api.end(true,'Ladder climbed!',`${st2} steps (shortest ${want}) · Best ${b}`),400)}render()}
  ctx.on(window,'keydown',e=>{if(e.key==='Enter'||e.key==='Backspace')key(e.key);else if(/^[a-z]$/i.test(e.key))key(e.key.toLowerCase())});render();
}});

/* 99. ULTIMATE TIC-TAC-TOE */
GAMES.push({id:'uttt',name:'Ultimate Tic-Tac-Toe',icon:'#️⃣',tag:'b',desc:'Nine boards in one. Your move decides which board your opponent must play in.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];const B=[...Array(9)].map(()=>Array(9).fill(0)),W=Array(9).fill(0);let act=-1,busy=false,done=false;
  const win=a=>{for(const l of LN)if(a[l[0]]>0&&a[l[0]]<3&&l.every(i=>a[i]===a[l[0]]))return a[l[0]];return a.every(v=>v)?3:0};
  const{w,h}=avail();const S=Math.min(w,h-50,460);const bd=$('div','utt',st);bd.style.width=bd.style.height=S+'px';const stat=$('div','status',st,'You are ❌ – play anywhere');
  const moves=(B,W,act)=>{const o=[];for(let b=0;b<9;b++){if(W[b]||(act>=0&&b!==act&&!W[act]))continue;for(let c=0;c<9;c++)if(!B[b][c])o.push([b,c])}return o};
  function ev(B,W){let s=0;const big=win(W);if(big===2)return 1e4;if(big===1)return -1e4;for(const l of LN){const v=l.map(i=>W[i]);if(!v.includes(1))s+=v.filter(x=>x===2).length**2*10;if(!v.includes(2))s-=v.filter(x=>x===1).length**2*10}
    W.forEach((v,i)=>{if(v===2)s+=i===4?15:10;if(v===1)s-=i===4?15:10});for(let b=0;b<9;b++)if(!W[b])for(const l of LN){const v=l.map(i=>B[b][i]);if(!v.includes(1)&&v.filter(x=>x===2).length===2)s+=3;if(!v.includes(2)&&v.filter(x=>x===1).length===2)s-=3}return s}
  function apply(B,W,[b,c],p){const nB=B.map(x=>x.slice()),nW=W.slice();nB[b][c]=p;nW[b]=win(nB[b]);return[nB,nW,nW[c]?-1:c]}
  let NODES=0;function mm(B,W,act,d,p,a,bt){const big=win(W);if(big||d===0||++NODES>60000)return ev(B,W);const ms=moves(B,W,act);if(!ms.length)return ev(B,W);
    if(p===2){let v=-1e9;for(const m of ms){const[x,y,z]=apply(B,W,m,2);v=Math.max(v,mm(x,y,z,d-1,1,a,bt));a=Math.max(a,v);if(a>=bt)break}return v}let v=1e9;for(const m of ms){const[x,y,z]=apply(B,W,m,1);v=Math.min(v,mm(x,y,z,d-1,2,a,bt));bt=Math.min(bt,v);if(a>=bt)break}return v}
  function ai(){const ms=shuffle(moves(B,W,act));if(lv===0)return ms[0];const d=lv===1?2:(ms.length>20?2:4);NODES=0;let bm=ms[0],bv=-1e9;for(const m of ms){const[x,y,z]=apply(B,W,m,2);const v=mm(x,y,z,d-1,1,-1e9,1e9);if(v>bv){bv=v;bm=m}}return bm}
  const cells=[],boards=[];for(let b=0;b<9;b++){const bb=$('div','',bd);boards.push(bb);cells.push([]);for(let c=0;c<9;c++){const d=$('div','c',bb);d.style.fontSize=S/9*.55+'px';d.onclick=()=>tap(b,c);cells[b].push(d)}}
  function render(){const ok=moves(B,W,act);for(let b=0;b<9;b++){boards[b].className=!done&&!busy&&ok.some(m=>m[0]===b)?'act':'';cells[b].forEach((d,c)=>d.textContent=B[b][c]===1?'❌':B[b][c]===2?'⭕':'');
      const ex=boards[b].querySelector('.big');if(ex)ex.remove();if(W[b]){const o=$('div','big',boards[b],W[b]===1?'❌':W[b]===2?'⭕':'➖');o.style.fontSize=S/3*.6+'px'}}api.info(`Boards won: You <b>${W.filter(v=>v===1).length}</b> – CPU <b>${W.filter(v=>v===2).length}</b>`)}
  function check(){const r=win(W);if(r||!moves(B,W,act).length){done=true;render();const youWin=r===1;ctx.after(()=>api.end(youWin,youWin?'Ultimate win!':r===2?'CPU wins':'Draw',youWin?'Three boards in a row!':r===2?'The CPU lined up three boards.':'No moves left.'),600);return true}return false}
  function tap(b,c){if(busy||done||!moves(B,W,act).some(m=>m[0]===b&&m[1]===c))return;B[b][c]=1;W[b]=win(B[b]);act=W[c]?-1:c;beep(450,40);render();if(check())return;busy=true;stat.textContent='CPU is thinking…';render();
    ctx.after(()=>{const[b2,c2]=ai();B[b2][c2]=2;W[b2]=win(B[b2]);act=W[c2]?-1:c2;busy=false;beep(350,40);render();if(check())return;stat.textContent=act<0?'Your turn – play in any open board':`Your turn – play in the highlighted board`},300)}
  render();
}});

/* 100. BALL MAZE */
GAMES.push({id:'ballmaze',name:'Ball Maze',icon:'🟠',tag:'a',desc:'Drag anywhere to tilt the maze and roll the ball to the exit. Avoid the holes!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const n=[6,8,10][lv];const O=Array(n*n).fill(0);const D=[[0,-1,1,4],[1,0,2,8],[0,1,4,1],[-1,0,8,2]];{const vis=Array(n*n).fill(false),stk=[0];vis[0]=true;while(stk.length){const c=stk[stk.length-1],x=c%n,y=c/n|0;
    const ops=D.filter(([dx,dy])=>{const X=x+dx,Y=y+dy;return X>=0&&Y>=0&&X<n&&Y<n&&!vis[Y*n+X]});if(!ops.length){stk.pop();continue}const[dx,dy,b,ob]=ops[rnd(ops.length)];const nx=(y+dy)*n+x+dx;O[c]|=b;O[nx]|=ob;vis[nx]=true;stk.push(nx)}}
  const{w,h}=avail();const S=Math.floor(Math.min(w,h-20,460)),u=S/n,wt=Math.max(3,u*.1),BR=u*.24;const cv=$('canvas','',st);cv.width=cv.height=S;const g=cv.getContext('2d');
  const walls=[];for(let c=0;c<n*n;c++){const x=(c%n)*u,y=(c/n|0)*u;if(!(O[c]&1))walls.push([x-wt/2,y-wt/2,u+wt,wt]);if(!(O[c]&8))walls.push([x-wt/2,y-wt/2,wt,u+wt]);if(c%n===n-1&&!(O[c]&2))walls.push([x+u-wt/2,y-wt/2,wt,u+wt]);if((c/n|0)===n-1&&!(O[c]&4))walls.push([x-wt/2,y+u-wt/2,u+wt,wt])}
  const holes=[];if(lv>0){const ones=v=>[1,2,4,8].filter(b=>v&b).length;const cand=shuffle([...Array(n*n).keys()].filter(i=>i!==0&&i!==n*n-1&&ones(O[i])===1));for(const i of cand.slice(0,[0,4,9][lv]))holes.push([(i%n)*u+u/2,(i/n|0)*u+u/2])}
  let b={x:u/2,y:u/2,vx:0,vy:0},tilt=null,org=null,t0=0,done=false;const ex=[(n-1)*u+u/2,(n-1)*u+u/2];
  const inf=()=>api.info(`⏱ <b>${fmt(t0?(Date.now()-t0)/1000:0)}</b> Best <b>${best('bm'+lv)!=null?fmt(best('bm'+lv)):'–'}</b>`);ctx.every(()=>{if(!done)inf()},500);inf();
  ctx.on(cv,'pointerdown',e=>{org=[e.clientX,e.clientY];tilt=[0,0];if(!t0)t0=Date.now()});ctx.on(cv,'pointermove',e=>{if(org)tilt=[clamp((e.clientX-org[0])/60,-1,1),clamp((e.clientY-org[1])/60,-1,1)]});ctx.on(window,'pointerup',()=>{org=null;tilt=null});
  function update(dt){if(done)return;const A=1100*u/60;if(tilt){b.vx+=tilt[0]*A*dt;b.vy+=tilt[1]*A*dt}b.vx*=Math.pow(.25,dt);b.vy*=Math.pow(.25,dt);const steps=6;for(let k=0;k<steps;k++){b.x+=b.vx*dt/steps;b.y+=b.vy*dt/steps;
      for(const[x,y,ww,hh]of walls){const cx=clamp(b.x,x,x+ww),cy=clamp(b.y,y,y+hh),dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy);if(d<BR&&d>0){const nx=dx/d,ny=dy/d;b.x=cx+nx*BR;b.y=cy+ny*BR;const v=b.vx*nx+b.vy*ny;if(v<0){b.vx-=1.4*v*nx;b.vy-=1.4*v*ny}}}}
    for(const[hx,hy]of holes)if(Math.hypot(b.x-hx,b.y-hy)<u*.22){beep(120,400,'sawtooth');if(navigator.vibrate)navigator.vibrate(200);b={x:u/2,y:u/2,vx:0,vy:0};api.info('🕳️ Fell in a hole – back to the start!')}
    if(Math.hypot(b.x-ex[0],b.y-ex[1])<u*.3){done=true;beep(880,250);const t=Math.floor((Date.now()-t0)/1000);const bb=best('bm'+lv,t,true);ctx.after(()=>api.end(true,'Maze escaped!',`Time ${fmt(t)} · Best ${fmt(bb)}`),300)}}
  function draw(){g.fillStyle='#a16207';g.fillRect(0,0,S,S);g.fillStyle='#ca8a04';g.fillRect(wt,wt,S-2*wt,S-2*wt);g.fillStyle='#22c55e';circ(g,ex[0],ex[1],u*.32);g.fillStyle='#111';holes.forEach(([x,y])=>circ(g,x,y,u*.24));
    g.fillStyle='#78350f';walls.forEach(([x,y,ww,hh])=>g.fillRect(x,y,ww,hh));g.fillStyle='#0004';circ(g,b.x+3,b.y+3,BR);const gr=g.createRadialGradient(b.x-BR*.3,b.y-BR*.3,1,b.x,b.y,BR);gr.addColorStop(0,'#e5e7eb');gr.addColorStop(1,'#6b7280');g.fillStyle=gr;circ(g,b.x,b.y,BR);
    if(org){g.strokeStyle='#fff8';g.lineWidth=3;g.beginPath();g.moveTo(S/2,S/2);g.lineTo(S/2+tilt[0]*50,S/2+tilt[1]*50);g.stroke()}if(!t0){g.fillStyle='#fff';g.font=`700 ${S*.045}px system-ui`;g.textAlign='center';g.fillText('Hold & drag to tilt',S/2,S-12)}}
  ctx.loop(dt=>{update(dt);draw()});
}});
