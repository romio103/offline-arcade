/* ================= BATCH 6 (76–90) ================= */
(function(){const css=`
.ctr{display:flex;flex-direction:column;align-items:center;width:100%}
.rps{display:flex;gap:12px;margin-top:20px}.rps button{width:90px;height:90px;border-radius:20px;background:var(--panel2);font-size:46px}
.vs{display:flex;gap:30px;font-size:70px;margin:30px 0 10px;min-height:90px}
.kp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;max-width:300px;margin-top:12px}.kp button{height:56px;border-radius:12px;background:var(--panel2);font-size:24px;font-weight:700}
.disp{font-size:40px;font-weight:800;min-height:56px;letter-spacing:4px;margin-top:20px}
.sch{display:grid;gap:5px;margin-top:10px}.sch button{border-radius:10px;background:var(--panel2);font-weight:800}.sch button.d{opacity:.25}
.t24{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:24px 0}.t24 button{width:72px;height:72px;border-radius:16px;background:var(--panel2);font-size:24px;font-weight:800}.t24 button.s{background:#7c5cff}
.ops{display:flex;gap:8px}.ops button{width:56px;height:56px;border-radius:14px;background:#3a3a56;font-size:26px;font-weight:800}.ops button.s{background:#22d3ee;color:#000}
.mj{position:relative;margin-top:6px}
.mj div{position:absolute;border-radius:6px;background:#fef3c7;border:1px solid #a16207;box-shadow:3px 3px 0 #92400e;display:flex;align-items:center;justify-content:center}
.mj div.lk{filter:brightness(.72)}.mj div.s{background:#86efac}.mj div.hn{background:#fde047}
.nim{display:flex;flex-direction:column;gap:18px;margin-top:20px;align-items:flex-start}
.nim .row{display:flex;gap:10px;min-height:56px}.nim .st{width:12px;height:56px;border-radius:6px;background:linear-gradient(#ef4444 0 18%,#fde68a 18%);cursor:pointer}
.emg{display:grid;gap:2px;margin-top:8px}.emg button{background:none;border-radius:8px}
.snapb{width:220px;height:90px;border-radius:24px;background:#dc2626;font-size:34px;font-weight:900;margin-top:20px}
`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();

/* 76. ROCK PAPER SCISSORS */
GAMES.push({id:'rps',name:'Rock Paper Scissors',icon:'✊',tag:'b',desc:'Beat a computer that learns your patterns.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const E=['✊','✋','✌️'],need=[3,4,5][lv];let me=0,cpu=0,hist=[],tr={};const box=$('div','ctr',st);const vs=$('div','vs',box,'<span>❔</span><span>❔</span>');const msg=$('div','status',box,`First to ${need} wins`);
  const bt=$('div','rps',box);E.forEach((e,i)=>{const b=$('button','',bt,e);b.onclick=()=>play(i)});let busy=false;
  const inf=()=>api.info(`You <b>${me}</b> – CPU <b>${cpu}</b>`);inf();
  function pick(){if(lv===0||hist.length<2)return rnd(3);let pred;if(lv===1){const c=[0,0,0];hist.forEach(x=>c[x]++);pred=c.indexOf(Math.max(...c))}
    else{const k=hist[hist.length-1],t=tr[k]||[0,0,0];pred=Math.max(...t)>0?t.indexOf(Math.max(...t)):rnd(3)}return Math.random()<.15?rnd(3):(pred+1)%3}
  function play(i){if(busy)return;busy=true;const c=pick();if(hist.length){const k=hist[hist.length-1];(tr[k]=tr[k]||[0,0,0])[i]++}hist.push(i);
    vs.innerHTML=`<span>${E[i]}</span><span style="transform:scaleX(-1)">${E[c]}</span>`;const r=(i-c+3)%3;if(r===1){me++;msg.textContent='You win this round!';beep(700,100)}else if(r===2){cpu++;msg.textContent='CPU wins this round';beep(200,150)}else msg.textContent='Draw';inf();
    if(me>=need||cpu>=need){ctx.after(()=>api.end(me>=need,me>=need?'You win!':'CPU wins',`Final ${me} – ${cpu}`),600);return}ctx.after(()=>busy=false,350)}
}});

/* 77. NUMBER GUESS */
GAMES.push({id:'guess',name:'Number Guess',icon:'🔢',tag:'t',desc:'Guess the secret number. Each wrong guess tells you higher or lower.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const max=[50,100,1000][lv],tries=[8,7,10][lv];const ans=1+rnd(max);let cur='',left=tries,lo=1,hi=max,done=false;
  const box=$('div','ctr',st);$('div','status',box,`I’m thinking of a number from 1 to ${max}`);const d=$('div','disp',box,'');const msg=$('div','status',box,'');
  const kp=$('div','kp',box);[1,2,3,4,5,6,7,8,9,'⌫',0,'✔'].forEach(k=>{const b=$('button','',kp,k);b.onclick=()=>key(k)});
  const inf=()=>api.info(`Tries left <b>${left}</b> Range <b>${lo}–${hi}</b>`);inf();
  function key(k){if(done)return;if(k==='⌫')cur=cur.slice(0,-1);else if(k==='✔')return go();else if(cur.length<String(max).length)cur+=k;d.textContent=cur}
  function go(){const v=+cur;if(!cur||v<1||v>max){msg.textContent=`Enter 1–${max}`;return}left--;cur='';d.textContent=v;
    if(v===ans){done=true;beep(880,200);const b=best('guess'+lv,tries-left,true);return ctx.after(()=>api.end(true,'You got it!',`${ans} in ${tries-left} guesses · Best ${b}`),400)}
    if(v<ans){lo=Math.max(lo,v+1);msg.textContent=`${v} is too low ⬆`}else{hi=Math.min(hi,v-1);msg.textContent=`${v} is too high ⬇`}beep(300,60);inf();
    if(!left){done=true;ctx.after(()=>api.end(false,'Out of guesses',`The number was ${ans}`),500)}}
  ctx.on(window,'keydown',e=>{if(/^\d$/.test(e.key))key(+e.key);if(e.key==='Backspace')key('⌫');if(e.key==='Enter')key('✔')});
}});

/* 78. PIG DICE */
GAMES.push({id:'pig',name:'Pig Dice',icon:'🐷',tag:'b',desc:'Roll to build points, hold to bank them. Roll a 1 and you lose the lot!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const goal=[50,75,100][lv];let sc=[0,0],turnPts=0,turn=0,busy=false,done=false;const F='⚀⚁⚂⚃⚄⚅';
  const box=$('div','ctr',st);const die=$('div','big',box,'🎲');die.style.fontSize='90px';const msg=$('div','status',box,'Your turn');const pad=$('div','pad',box);
  const rb=padBtn(ctx,pad,'🎲 Roll',()=>{if(turn===0&&!busy)roll()},false,'wide');const hb=padBtn(ctx,pad,'✋ Hold',()=>{if(turn===0&&!busy)hold()},false,'wide');
  const inf=()=>api.info(`You <b>${sc[0]}</b> – CPU <b>${sc[1]}</b> · This turn <b>${turnPts}</b> · to ${goal}`);inf();
  function roll(){busy=true;let k=0;const id=ctx.every(()=>{die.textContent=F[rnd(6)];if(++k>6){clearInterval(id);const d=1+rnd(6);die.textContent=F[d-1];
      if(d===1){turnPts=0;msg.textContent=(turn?'CPU':'You')+' rolled a 1 – turn lost!';beep(150,250,'square');inf();ctx.after(swap,900)}else{turnPts+=d;beep(500,50);inf();
        if(sc[turn]+turnPts>=goal)return hold();busy=false;if(turn===1)ctx.after(cpu,600)}}},60)}
  function hold(){sc[turn]+=turnPts;turnPts=0;inf();beep(700,80);if(sc[turn]>=goal){done=true;return ctx.after(()=>api.end(turn===0,turn===0?'You win!':'CPU wins',`Final ${sc[0]} – ${sc[1]}`),500)}msg.textContent=(turn?'CPU':'You')+' banked points';ctx.after(swap,600)}
  function swap(){turn=1-turn;turnPts=0;inf();busy=turn===1;msg.textContent=turn?'CPU’s turn…':'Your turn';if(turn===1)ctx.after(cpu,700)}
  function cpu(){if(done)return;const lim=lv===0?12:lv===1?20:(sc[0]>sc[1]+15?28:sc[1]>sc[0]+15?16:21);busy=true;if(turnPts>=lim||sc[1]+turnPts>=goal)hold();else roll()}
}});

/* 79. NUMBER HUNT */
GAMES.push({id:'schulte',name:'Number Hunt',icon:'🔟',tag:'t',desc:'Tap the numbers in order from 1 as fast as you can.',levels:['Easy 4×4','Medium 5×5','Hard 6×6'],
init(st,lv,api,ctx){
  const n=[4,5,6][lv],N=n*n,goal=[25,45,75][lv];const{w,h}=avail();const S=Math.min(w,h-60,440),cs=(S-(n-1)*5)/n;const bd=$('div','sch',st);bd.style.gridTemplateColumns=`repeat(${n},${cs}px)`;bd.style.gridAutoRows=cs+'px';
  let next=1,t0=0;shuffle([...Array(N).keys()].map(i=>i+1)).forEach(v=>{const b=$('button','',bd,v);b.style.fontSize=cs*.4+'px';b.onclick=()=>{if(v!==next){beep(150,80);b.style.background='#991b1b';ctx.after(()=>b.style.background='',200);return}
    if(!t0)t0=Date.now();b.classList.add('d');beep(400+next*15,40);next++;if(next>N){const t=(Date.now()-t0)/1000;const bb=best('sch'+lv,Math.round(t*10)/10,true);api.end(t<=goal,t<=goal?'Super speedy!':'Done!',`Time ${t.toFixed(1)}s (target ${goal}s) · Best ${bb}s`)}}});
  ctx.every(()=>api.info(`Find <b>${Math.min(next,N)}</b> ⏱ <b>${t0?((Date.now()-t0)/1000).toFixed(1):'0.0'}s</b> Target <b>${goal}s</b>`),100);
}});

/* 80. MAKE 24 */
GAMES.push({id:'m24',name:'Make 24',icon:'🧮',tag:'t',desc:'Combine all four numbers with + − × ÷ to make exactly 24.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const maxN=[9,10,13][lv],need=[3,4,5][lv];const solv=a=>{if(a.length===1)return Math.abs(a[0]-24)<1e-6;for(let i=0;i<a.length;i++)for(let j=0;j<a.length;j++){if(i===j)continue;const r=a.filter((_,k)=>k!==i&&k!==j);
      const x=a[i],y=a[j];for(const v of[x+y,x-y,x*y,y?x/y:NaN])if(!isNaN(v)&&solv([...r,v]))return true}return false};
  let solved=0,skips=2,nums,sel=-1,op=null,hist=[];const box=$('div','ctr',st);const tl=$('div','t24',box),ops=$('div','ops',box),pad=$('div','pad',box),msg=$('div','status',box,'Tap a number, an operator, then another number');
  const OPS=['+','−','×','÷'];const opB=OPS.map(o=>{const b=$('button','',ops,o);b.onclick=()=>{if(sel>=0){op=o;render()}};return b});
  const inf=()=>api.info(`Solved <b>${solved}</b>/${need} Skips <b>${skips}</b>`);
  const fmtN=v=>Math.abs(v-Math.round(v))<1e-9?String(Math.round(v)):(Math.round(v*100)/100).toString();
  function deal(){do{nums=[...Array(4)].map(()=>1+rnd(maxN))}while(!solv(nums)||(lv===2&&solv(nums.slice(0,3).concat([nums[3]]))&&nums.every(v=>v<=6)));nums=nums.map(v=>({v}));hist=[];sel=-1;op=null;render();inf()}
  function render(){tl.innerHTML='';nums.forEach((x,i)=>{const b=$('button',i===sel?'s':'',tl,fmtN(x.v));b.onclick=()=>tap(i)});opB.forEach((b,k)=>b.className=OPS[k]===op?'s':'')}
  function tap(i){if(sel<0||op===null||i===sel){sel=i===sel?-1:i;op=null;render();return}const a=nums[sel].v,b=nums[i].v;let v;if(op==='+')v=a+b;else if(op==='−')v=a-b;else if(op==='×')v=a*b;else{if(!b){msg.textContent='Can’t divide by 0';return}v=a/b}
    hist.push(nums.map(x=>({...x})));nums=nums.filter((_,k)=>k!==sel&&k!==i);nums.push({v});sel=nums.length-1;op=null;beep(500,40);render();
    if(nums.length===1){if(Math.abs(v-24)<1e-6){solved++;beep(880,200);msg.textContent='🎉 24!';inf();if(solved>=need)return ctx.after(()=>api.end(true,'Number genius!',`Solved ${solved} puzzles`),500);ctx.after(deal,800)}else{msg.textContent=`That makes ${fmtN(v)}, not 24 – undo or reset`;beep(160,150,'square')}}}
  padBtn(ctx,pad,'↶',()=>{if(hist.length){nums=hist.pop();sel=-1;op=null;render()}});padBtn(ctx,pad,'⟲ Reset',()=>{if(hist.length){nums=hist[0];hist=[];sel=-1;op=null;render()}},false,'wide').style.minWidth='90px';
  padBtn(ctx,pad,'⏭',()=>{if(skips){skips--;msg.textContent='Skipped';deal()}});deal();
}});

/* 81. ICE SLIDE */
GAMES.push({id:'ice',name:'Ice Slide',icon:'🧊',tag:'t',desc:'You slide until you hit a rock. Stop exactly on the flag.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const n=[7,9,11][lv],minM=[3,5,7][lv];let G,sp,goal,opt;const D={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]};
  const slide=(G,p,[dx,dy])=>{let x=p%n,y=p/n|0;while(1){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=n||Y>=n||G[Y*n+X])break;x=X;y=Y}return y*n+x};
  for(let t=0;t<2000;t++){G=Array.from({length:n*n},()=>Math.random()<.16?1:0);sp=rnd(n*n);if(G[sp])continue;const dist=new Map([[sp,0]]),q=[sp];while(q.length){const p=q.shift();for(const d of Object.values(D)){const r=slide(G,p,d);if(!dist.has(r)){dist.set(r,dist.get(p)+1);q.push(r)}}}
    const far=[...dist].filter(([p,d])=>d>=minM&&d<=minM+3);if(far.length){[goal,opt]=far[rnd(far.length)];break}}
  const{w,h}=avail();const u=Math.floor(Math.min(w,h-76)/n);const cv=$('canvas','',st);cv.width=cv.height=n*u;const g=cv.getContext('2d');const pad=$('div','pad',st);let p=sp,moves=0,anim=null,done=false;
  const inf=()=>api.info(`Moves <b>${moves}</b> Best possible <b>${opt}</b>`);inf();
  function mv(k){if(done||anim)return;const t=slide(G,p,D[k]);if(t===p)return;moves++;anim={from:p,to:t,t:0};beep(300,80);inf()}
  function draw(){g.fillStyle='#bae6fd';g.fillRect(0,0,n*u,n*u);g.strokeStyle='#e0f2fe';for(let k=0;k<n;k++){g.beginPath();g.moveTo(k*u,0);g.lineTo(k*u,n*u);g.stroke();g.beginPath();g.moveTo(0,k*u);g.lineTo(n*u,k*u);g.stroke()}
    g.font=`${u*.8}px system-ui`;g.textAlign='center';g.textBaseline='middle';G.forEach((v,i)=>{if(v)g.fillText('🪨',(i%n)*u+u/2,(i/n|0)*u+u/2)});g.fillText('🚩',(goal%n)*u+u/2,(goal/n|0)*u+u/2);
    let x=p%n,y=p/n|0;if(anim){const e=Math.min(1,anim.t);x=anim.from%n+((anim.to%n)-(anim.from%n))*e;y=(anim.from/n|0)+((anim.to/n|0)-(anim.from/n|0))*e}g.fillText('🐧',x*u+u/2,y*u+u/2)}
  ctx.loop(dt=>{if(anim){anim.t+=dt*6;if(anim.t>=1){p=anim.to;anim=null;if(p===goal){done=true;beep(880,200);const b=best('ice'+lv,moves,true);ctx.after(()=>api.end(true,'Made it!',`${moves} moves (best possible ${opt})`,[['New puzzle',()=>start(curG,curL)]]),300)}}}draw()});
  ['L','U','D','R'].forEach(k=>padBtn(ctx,pad,{L:'◀',U:'▲',D:'▼',R:'▶'}[k],()=>mv(k)));padBtn(ctx,pad,'⟲',()=>{if(!anim&&!done){p=sp;moves=0;inf()}});
  swipe(ctx,cv,d=>{if(d!=='tap')mv(d)});ctx.on(window,'keydown',e=>{const k=KEYS[e.key];if(k){e.preventDefault();mv(k)}});
}});

/* 82. KNIFE HIT */
GAMES.push({id:'knife',name:'Knife Throw',icon:'🔪',tag:'a',desc:'Tap to throw knives into the spinning log. Don’t hit another knife!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,400)),H=Math.floor(Math.min(h-6,W*1.6));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const need=[6,8,10][lv],R=70*s,cx=W/2,cy=H*.32;let ang=0,spd=1.8,knives=[],left=need,fly=null,over=false,t=0,flip=2;
  for(let k=0;k<[0,2,3][lv];k++)knives.push(Math.random()*Math.PI*2);
  const inf=()=>api.info(`Knives left <b>${left}</b>`);inf();
  ctx.on(cv,'pointerdown',e=>{e.preventDefault();if(!fly&&!over&&left>0)fly={y:H-80*s}});ctx.on(window,'keydown',e=>{if(e.key===' '&&!fly&&!over&&left>0)fly={y:H-80*s}});
  function update(dt){t+=dt;if(lv>0){flip-=dt;if(flip<=0){spd=(Math.random()<.5?-1:1)*(1.2+Math.random()*[0,1.6,2.6][lv]);flip=1+Math.random()*2}}ang+=spd*dt;
    if(fly&&!over){fly.y-=1800*s*dt;if(fly.y<=cy+R){const a=(Math.PI/2-ang)%(Math.PI*2);const hit=knives.some(k=>{let d=Math.abs(((k-a)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);return d<.2});
      if(hit){over=true;beep(120,400,'square');if(navigator.vibrate)navigator.vibrate(200);ctx.after(()=>api.end(false,'Clang!','You hit another knife.'),600)}else{knives.push(a);left--;beep(400,50);inf();if(!left){over=true;ctx.after(()=>api.end(true,'Log cleared!',`All ${need} knives in`),400)}}fly=null}}}
  const knife=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#e5e7eb';g.beginPath();g.moveTo(0,-34*s);g.lineTo(6*s,0);g.lineTo(-6*s,0);g.fill();g.fillStyle='#7c2d12';g.fillRect(-4*s,0,8*s,28*s);g.restore()};
  function draw(){g.fillStyle='#1c1917';g.fillRect(0,0,W,H);knives.forEach(k=>{const a=k+ang;knife(cx+Math.cos(a)*(R+26*s),cy+Math.sin(a)*(R+26*s),a-Math.PI/2)});
    g.fillStyle='#a16207';circ(g,cx,cy,R);g.fillStyle='#ca8a04';circ(g,cx,cy,R*.75);g.strokeStyle='#854d0e';g.lineWidth=3;for(let k=1;k<4;k++){g.beginPath();g.arc(cx,cy,R*k/4,0,7);g.stroke()}
    g.save();g.translate(cx,cy);g.rotate(ang);g.strokeStyle='#713f12';g.beginPath();g.moveTo(-R,0);g.lineTo(R,0);g.stroke();g.restore();
    if(fly)knife(cx,fly.y,0);else if(!over&&left)knife(cx,H-80*s,0);for(let k=0;k<left;k++){g.fillStyle='#e5e7eb';g.fillRect(16*s,H-20*s-k*16*s,6*s,12*s)}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 83. KEEPY UPPY */
GAMES.push({id:'keepy',name:'Keepy Uppy',icon:'🦶',tag:'a',desc:'Tap the ball to kick it up. Don’t let it touch the ground!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,420)),H=Math.floor(Math.min(h-6,W*1.6));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const goal=[15,25,35][lv],BR=[36,30,24][lv]*s,GR=[900,1150,1400][lv]*s;let b={x:W/2,y:H*.4,vx:0,vy:0,a:0},kicks=0,started=false,over=false;
  const inf=()=>api.info(`Kicks <b>${kicks}</b>/${goal} Best <b>${best('keepy'+lv)||0}</b>`);inf();
  ctx.on(cv,'pointerdown',e=>{if(over)return;const R=cv.getBoundingClientRect();const x=(e.clientX-R.left)*(W/R.width),y=(e.clientY-R.top)*(H/R.height);if(Math.hypot(x-b.x,y-b.y)<BR*1.6){started=true;
    b.vy=-(620+Math.random()*80)*s;b.vx=(b.x-x)*9+(Math.random()-.5)*60*s;kicks++;beep(500+kicks*10,50);inf();if(kicks>=goal){over=true;best('keepy'+lv,kicks);ctx.after(()=>api.end(true,'Football star!',`${kicks} kicks in a row`),500)}}});
  function update(dt){if(!started||over)return;b.vy+=GR*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.vx*dt/BR;if(b.x<BR){b.x=BR;b.vx=Math.abs(b.vx)}if(b.x>W-BR){b.x=W-BR;b.vx=-Math.abs(b.vx)}if(b.y<BR){b.y=BR;b.vy=Math.abs(b.vy)}
    if(b.y>H-40*s-BR){over=true;b.y=H-40*s-BR;beep(150,300);const bb=best('keepy'+lv,kicks);ctx.after(()=>api.end(false,'Dropped it!',`${kicks} kicks · Best ${bb}`),500)}}
  function draw(){g.fillStyle='#38bdf8';g.fillRect(0,0,W,H);g.fillStyle='#16a34a';g.fillRect(0,H-40*s,W,40*s);g.save();g.translate(b.x,b.y);g.rotate(b.a);g.font=`${BR*2}px system-ui`;g.textAlign='center';g.textBaseline='middle';g.fillText('⚽',0,0);g.restore();
    if(!started){g.fillStyle='#fff';g.font=`700 ${18*s}px system-ui`;g.textAlign='center';g.fillText('Tap the ball to kick',W/2,H*.62)}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 84. MISSILE DEFENSE */
GAMES.push({id:'missile',name:'Missile Defense',icon:'🛡️',tag:'a',desc:'Tap the sky to fire interceptors and protect your cities.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,440)),H=Math.floor(Math.min(h-6,W*1.5));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const waves=[2,3,4][lv];const gy=H-30*s;const cities=[.12,.3,.7,.88].map(f=>({x:W*f,alive:true}));let wave=0,inc=[],shots=[],boom=[],toSpawn=0,spawnT=0,over=false,score=0,pause=1.5;
  const inf=()=>api.info(`Wave <b>${Math.min(wave,waves)}</b>/${waves} Cities <b>${cities.filter(c=>c.alive).length}</b> Score <b>${score}</b>`);
  const nextWave=()=>{wave++;toSpawn=[6,8,10][lv]+wave*2;pause=1.2;inf()};nextWave();
  ctx.on(cv,'pointerdown',e=>{if(over)return;const R=cv.getBoundingClientRect();const x=(e.clientX-R.left)*(W/R.width),y=(e.clientY-R.top)*(H/R.height);if(y>gy-20*s)return;shots.push({sx:W/2,sy:gy,x:W/2,y:gy,tx:x,ty:y});beep(700,40)});
  function update(dt){if(over)return;if(pause>0){pause-=dt;return}spawnT-=dt;if(toSpawn>0&&spawnT<=0){const tg=cities.filter(c=>c.alive);const t=tg.length?tg[rnd(tg.length)]:{x:W/2};inc.push({sx:Math.random()*W,sy:0,x:0,y:0,tx:t.x,ty:gy,p:0,sp:([.11,.14,.18][lv]+wave*.015)});inc[inc.length-1].x=inc[inc.length-1].sx;toSpawn--;spawnT=[1.1,.85,.65][lv]*(.5+Math.random())}
    inc.forEach(m=>{m.p+=m.sp*dt;m.x=m.sx+(m.tx-m.sx)*m.p;m.y=m.sy+(m.ty-m.sy)*m.p});shots.forEach(sh=>{const dx=sh.tx-sh.x,dy=sh.ty-sh.y,d=Math.hypot(dx,dy),st2=700*s*dt;if(d<=st2){sh.done=true;boom.push({x:sh.tx,y:sh.ty,r:0,t:0})}else{sh.x+=dx/d*st2;sh.y+=dy/d*st2}});shots=shots.filter(x=>!x.done);
    boom.forEach(b=>{b.t+=dt;b.r=Math.sin(Math.min(1,b.t/1.1)*Math.PI)*40*s});boom=boom.filter(b=>b.t<1.1);
    inc=inc.filter(m=>{if(boom.some(b=>Math.hypot(b.x-m.x,b.y-m.y)<b.r)){score+=25;beep(300,60,'square');boom.push({x:m.x,y:m.y,r:0,t:.3});return false}if(m.p>=1){cities.forEach(c=>{if(Math.abs(c.x-m.tx)<5&&c.alive){c.alive=false;beep(90,400,'sawtooth');if(navigator.vibrate)navigator.vibrate(200)}});boom.push({x:m.tx,y:gy,r:0,t:0});return false}return true});inf();
    if(!cities.some(c=>c.alive)){over=true;ctx.after(()=>api.end(false,'Cities destroyed',`Score ${score}`),800);return}
    if(!toSpawn&&!inc.length){if(wave>=waves){over=true;const n=cities.filter(c=>c.alive).length;score+=n*100;const b=best('mis'+lv,score);ctx.after(()=>api.end(true,'Defended!',`${n} cities saved · Score ${score} · Best ${b}`),600)}else nextWave()}}
  function draw(){g.fillStyle='#0b1020';g.fillRect(0,0,W,H);g.fillStyle='#713f12';g.fillRect(0,gy,W,H-gy);g.fillStyle='#64748b';g.beginPath();g.moveTo(W/2-22*s,gy);g.lineTo(W/2,gy-22*s);g.lineTo(W/2+22*s,gy);g.fill();
    g.font=`${26*s}px system-ui`;g.textAlign='center';g.textBaseline='bottom';cities.forEach(c=>g.fillText(c.alive?'🏙️':'🔥',c.x,gy+4*s));
    g.lineWidth=1.5;inc.forEach(m=>{g.strokeStyle='#f87171';g.beginPath();g.moveTo(m.sx,m.sy);g.lineTo(m.x,m.y);g.stroke();g.fillStyle='#fff';g.fillRect(m.x-1.5,m.y-1.5,3,3)});
    shots.forEach(sh=>{g.strokeStyle='#60a5fa';g.beginPath();g.moveTo(sh.sx,sh.sy);g.lineTo(sh.x,sh.y);g.stroke();g.strokeStyle='#fff';g.beginPath();g.moveTo(sh.tx-4,sh.ty-4);g.lineTo(sh.tx+4,sh.ty+4);g.moveTo(sh.tx+4,sh.ty-4);g.lineTo(sh.tx-4,sh.ty+4);g.stroke()});
    boom.forEach(b=>{g.fillStyle=`hsla(${30+b.t*60},100%,60%,.85)`;circ(g,b.x,b.y,Math.max(0,b.r))});if(pause>0){g.fillStyle='#fff';g.font=`800 ${24*s}px system-ui`;g.textBaseline='middle';g.fillText('WAVE '+wave,W/2,H*.4)}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 85. DIGIT SPAN */
GAMES.push({id:'digits',name:'Number Memory',icon:'🔐',tag:'t',desc:'Memorise the number shown, then type it back. It grows each round.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const goal=[7,9,11][lv],showMs=[1100,800,550][lv];let len=3,lives=3,ans='',cur='',phase='show';
  const box=$('div','ctr',st);const d=$('div','disp',box,'');d.style.fontSize='46px';const msg=$('div','status',box,'');const kp=$('div','kp',box);
  [1,2,3,4,5,6,7,8,9,'⌫',0,'✔'].forEach(k=>{const b=$('button','',kp,k);b.onclick=()=>key(k)});
  const inf=()=>api.info(`Length <b>${len}</b>/${goal} Lives <b>${'❤️'.repeat(lives)}</b>`);
  function round(){ans=[...Array(len)].map(()=>rnd(10)).join('');cur='';phase='show';d.textContent=ans;d.style.color='#facc15';msg.textContent='Memorise!';inf();ctx.after(()=>{d.textContent='';d.style.color='';phase='input';msg.textContent='Type it back'},400+len*showMs*.5+showMs)}
  function key(k){if(phase!=='input')return;if(k==='⌫')cur=cur.slice(0,-1);else if(k==='✔'){check();return}else if(cur.length<len)cur+=k;d.textContent=cur}
  function check(){phase='wait';if(cur===ans){beep(800,120);msg.textContent='✅ Correct';if(len>=goal){best('dig'+lv,len);return ctx.after(()=>api.end(true,'Memory master!',`You remembered ${len} digits`),500)}len++;ctx.after(round,800)}
    else{lives--;beep(150,250,'square');msg.textContent=`❌ It was ${ans}`;inf();if(!lives){const b=best('dig'+lv,len-1);return ctx.after(()=>api.end(false,'Out of lives',`Longest number: ${len-1} digits · Best ${b}`),1200)}ctx.after(round,1500)}}
  ctx.on(window,'keydown',e=>{if(/^\d$/.test(e.key))key(+e.key);if(e.key==='Backspace')key('⌫');if(e.key==='Enter')key('✔')});ctx.after(round,500);
}});

/* 86. EMOJI FIND */
GAMES.push({id:'efind',name:'Emoji Finder',icon:'🔎',tag:'t',desc:'Find the target emoji in the crowd before time runs out.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const SETS=[['🍎','🍌','🍇','🍉','🍓','🍒','🍍','🥝','🍋','🍑','🥥','🍐'],['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮','🐷','🐸','🐵'],['😀','😃','😄','😁','😆','😅','😂','🙂','😉','😊','😇','🥲','😋','😛','😜','🤪']];
  const goal=[12,16,20][lv];let score=0,t=40,started=false,over=false,target;const{w,h}=avail();const S=Math.min(w,h-110,440);
  const box=$('div','ctr',st);const tg=$('div','',box);tg.style.cssText='font-size:15px;color:#9a9ab5;display:flex;align-items:center;gap:8px';const bd=$('div','emg',box);bd.style.width=bd.style.height=S+'px';
  const inf=()=>api.info(`Found <b>${score}</b>/${goal} ⏱ <b>${Math.ceil(t)}</b>`);inf();
  function next(){const set=lv===2?SETS[2]:lv===1?SETS[rnd(2)+1]:SETS[rnd(3)];const k=Math.min(4+Math.floor(score/3),lv===0?7:9);target=set[rnd(set.length)];tg.innerHTML=`Find: <span style="font-size:40px">${target}</span>`;
    const others=set.filter(e=>e!==target);const pos=rnd(k*k);bd.innerHTML='';bd.style.gridTemplateColumns=`repeat(${k},1fr)`;
    for(let i=0;i<k*k;i++){const b=$('button','',bd,i===pos?target:others[rnd(others.length)]);b.style.fontSize=S/k*.62+'px';b.onclick=()=>pick(i===pos)}}
  function pick(ok){if(over)return;started=true;if(ok){score++;beep(700+score*15,50);inf();if(score>=goal){over=true;const b=best('ef'+lv,score);return api.end(true,'Sharp eyes!',`Found ${score} · Best ${b}`)}next()}else{t-=3;beep(150,100,'square')}}
  ctx.loop(dt=>{if(!started||over)return;t-=dt;if(t<=0){t=0;over=true;inf();api.end(false,'Time’s up',`Found ${score} of ${goal}`)}else inf()});next();
}});

/* 87. MAHJONG */
GAMES.push({id:'mahjong',name:'Mahjong Pairs',icon:'🀄',tag:'t',desc:'Mahjong solitaire: match pairs of free tiles (nothing on top, a side open).',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const L=[[[6,4],[4,2]],[[6,6],[4,4],[2,2]],[[6,7],[4,5],[2,3],[2,1]]][lv];const pos=[];L.forEach(([cw,rh],z)=>{const ox=(6-cw)/2,oy=(L[0][1]-rh)/2;for(let y=0;y<rh;y++)for(let x=0;x<cw;x++)pos.push({x:x+ox,y:y+oy,z})});
  const FACES=['🍎','🍊','🍋','🍇','🍉','🍓','🍒','🥝','🍍','🥥','🌽','🥕','🍄','🌸','🌻','🌵','🍀','⭐','🌙','☀️','⚡','❄️','🔥','💧','🎈','🎁','🎵','⚽','🏀','🎲','🐶','🐱','🐸','🐼'];
  const freeIn=(set,i)=>{const p=pos[i];if(set.some(j=>j!==i&&pos[j].z===p.z+1&&Math.abs(pos[j].x-p.x)<1&&Math.abs(pos[j].y-p.y)<1))return false;
    const side=dx=>set.some(j=>pos[j].z===p.z&&pos[j].y===p.y&&pos[j].x===p.x+dx);return!side(-1)||!side(1)};
  let face;for(let t=0;t<200;t++){face=Array(pos.length);let rem=[...pos.keys()],ok=true;const fs=shuffle(FACES.slice());let fi=0;
    while(rem.length){const fr=rem.filter(i=>freeIn(rem,i));if(fr.length<2){ok=false;break}shuffle(fr);const f=fs[fi++%fs.length];face[fr[0]]=f;face[fr[1]]=f;rem=rem.filter(i=>i!==fr[0]&&i!==fr[1])}if(ok)break}
  let alive=[...pos.keys()],sel=-1,hint=[],done=false,shuf=[3,2,1][lv];const{w,h}=avail();const tw=Math.floor(Math.min((w-20)/6.3,(h-90)/(L[0][1]*1.3+.5))),th=Math.round(tw*1.3);
  const bd=$('div','mj',st);bd.style.width=(tw*6+12)+'px';bd.style.height=(th*L[0][1]+12)+'px';const pad=$('div','pad',st);
  function render(){bd.innerHTML='';alive.slice().sort((a,b)=>pos[a].z-pos[b].z||pos[a].y-pos[b].y).forEach(i=>{const p=pos[i];const d=$('div',(freeIn(alive,i)?'':'lk')+(i===sel?' s':'')+(hint.includes(i)?' hn':''),bd,face[i]);
      Object.assign(d.style,{left:p.x*tw+8-p.z*4+'px',top:p.y*th+8-p.z*4+'px',width:tw-2+'px',height:th-2+'px',fontSize:tw*.62+'px',zIndex:p.z*100+p.y});d.onclick=()=>tap(i)});
    api.info(`Tiles <b>${alive.length}</b> Shuffles <b>${shuf}</b>`)}
  const moves=()=>{const fr=alive.filter(i=>freeIn(alive,i));for(let a=0;a<fr.length;a++)for(let b=a+1;b<fr.length;b++)if(face[fr[a]]===face[fr[b]])return[fr[a],fr[b]];return null};
  function tap(i){if(done||!freeIn(alive,i)){beep(150,40);return}hint=[];if(sel<0||sel===i){sel=sel===i?-1:i;render();return}
    if(face[sel]===face[i]){alive=alive.filter(j=>j!==sel&&j!==i);sel=-1;beep(700,70);render();if(!alive.length){done=true;const b=(store('mjw'+lv)||0)+1;store('mjw'+lv,b);return ctx.after(()=>api.end(true,'Board cleared!',`Wins: ${b}`),400)}
      if(!moves()){if(shuf>0){ctx.after(()=>{api.info('No moves – tap 🔀 to shuffle')},100)}else{done=true;ctx.after(()=>api.end(false,'No more moves',`${alive.length} tiles left`),500)}}}else{sel=i;render()}}
  padBtn(ctx,pad,'💡 Hint',()=>{const m=moves();if(m){hint=m;render()}},false,'wide').style.minWidth='100px';
  padBtn(ctx,pad,'🔀 Shuffle',()=>{if(!shuf||done)return;shuf--;const f=shuffle(alive.map(i=>face[i]));alive.forEach((i,k)=>face[i]=f[k]);sel=-1;render()},false,'wide').style.minWidth='100px';render();
}});

/* 88. NIM */
GAMES.push({id:'nim',name:'Nim',icon:'🪵',tag:'b',desc:'Take any number of sticks from one row. Whoever takes the last stick wins.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  let P=[3,4,5,6].slice(0,lv===0?3:4);if(lv===2)P=[3,5,7];let turn=0,done=false;const box=$('div','ctr',st);const nim=$('div','nim',box);const msg=$('div','status',box,'Tap a stick to take it and every stick to its right');
  function render(){nim.innerHTML='';P.forEach((n,r)=>{const row=$('div','row',nim);for(let k=0;k<n;k++){const s2=$('div','st',row);s2.onclick=()=>take(r,n-k)}if(!n)$('div','',row,'<span style="color:#555">—</span>')});api.info(`Sticks left <b>${P.reduce((a,b)=>a+b,0)}</b>`)}
  function take(r,k){if(turn||done)return;P[r]-=k;beep(400,50);render();if(check(0))return;turn=1;msg.textContent='CPU is thinking…';ctx.after(cpu,700)}
  function check(p){if(P.every(v=>!v)){done=true;ctx.after(()=>api.end(p===0,p===0?'You took the last stick!':'CPU took the last stick',p===0?'You win!':'Try again!'),400);return true}return false}
  function cpu(){const x=P.reduce((a,b)=>a^b,0);let r,k;const smart=lv===2||(lv===1&&Math.random()<.6);if(smart&&x){r=P.findIndex(v=>(v^x)<v);k=P[r]-(P[r]^x)}else{const nz=P.map((v,i)=>v?i:-1).filter(i=>i>=0);r=nz[rnd(nz.length)];k=1+rnd(P[r])}
    P[r]-=k;msg.textContent=`CPU took ${k} from row ${r+1}`;beep(300,50);render();if(check(1))return;turn=0}
  render();
}});

/* 89. SPIDER SOLITAIRE */
GAMES.push({id:'spider',name:'Spider Solitaire',icon:'🕷️',tag:'c',desc:'Build runs from King down to Ace in one suit to clear them.',levels:['Easy 1 suit','Medium 2 suits','Hard 4 suits'],
init(st,lv,api,ctx){
  const suits=[[0],[0,1],[0,1,2,3]][lv];const deck=[];for(let k=0;k<8;k++)for(let r=1;r<=13;r++)deck.push({s:suits[k%suits.length],r,up:false});shuffle(deck);
  let S={cols:[...Array(10)].map((_,i)=>deck.splice(0,i<4?6:5)),stock:deck,done:0};S.cols.forEach(c=>c[c.length-1].up=true);const hist=[];let moves=0,over=false;
  const{w,h}=avail();const gap=2,cw=Math.floor((w-gap*9)/10),ch=Math.round(cw*1.4),boxH=h-66;const box=$('div','sol',st);box.style.height=boxH+'px';box.style.width=(cw*10+gap*9)+'px';const pad=$('div','pad',st);
  const RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'],SU=['♠','♥','♦','♣'];
  const run=(col,k)=>{for(let i=k;i<col.length;i++){if(!col[i].up)return false;if(i>k&&(col[i].s!==col[i-1].s||col[i].r!==col[i-1].r-1))return false}return true};
  function clearRuns(){S.cols.forEach(col=>{if(col.length>=13){const k=col.length-13;if(col[k].r===13&&run(col,k)){col.splice(k);S.done++;beep(880,200)}}if(col.length&&!col[col.length-1].up)col[col.length-1].up=true})}
  function moved(){moves++;clearRuns();render();if(S.done>=8){over=true;const b=best('spd'+lv,moves,true);ctx.after(()=>api.end(true,'All runs complete!',`${moves} moves · Best ${b}`),400)}}
  function tap(i,k){if(over)return;const col=S.cols[i];if(!run(col,k)){beep(150,40);return}const c=col[k],cards=col.slice(k);
    const tgts=[...Array(10).keys()].filter(j=>j!==i).map(j=>{const t=S.cols[j];if(!t.length)return[j,0];const tp=t[t.length-1];return tp.r===c.r+1?[j,tp.s===c.s?3:2]:[j,-1]}).filter(x=>x[1]>=0&&!(x[1]===0&&k===0));
    tgts.sort((a,b)=>b[1]-a[1]);if(!tgts.length){beep(150,40);if(navigator.vibrate)navigator.vibrate(40);return}hist.push(JSON.stringify(S));col.splice(k);S.cols[tgts[0][0]].push(...cards);beep(450,40);moved()}
  function dealRow(){if(over||!S.stock.length)return;hist.push(JSON.stringify(S));S.cols.forEach(col=>{const c=S.stock.pop();c.up=true;col.push(c)});beep(300,60);moved()}
  function render(){box.innerHTML='';const X=i=>i*(cw+gap);S.cols.forEach((col,i)=>{const sl=$('div','slot',box);Object.assign(sl.style,{left:X(i)+'px',top:0,width:cw+'px',height:ch+'px'});
      const up=col.filter(c=>c.up).length,dn=col.length-up;let dU=cw*.42,dD=cw*.14;if(up>1&&dn*dD+(up-1)*dU+ch>boxH)dU=Math.max(cw*.2,(boxH-ch-dn*dD)/(up-1));let y=0;
      col.forEach((c,k)=>{const d=$('div','cd'+(c.up?(c.s===1||c.s===2?' red':''):' dn'),box,c.up?`${RN[c.r]}${SU[c.s]}`:'');Object.assign(d.style,{left:X(i)+'px',top:y+'px',width:cw+'px',height:ch+'px',fontSize:Math.max(9,cw*.32)+'px',padding:'2px'});if(c.up)d.onclick=()=>tap(i,k);y+=c.up?dU:dD})});
    api.info(`Runs <b>${S.done}</b>/8 Deals left <b>${S.stock.length/10}</b> Moves <b>${moves}</b>`)}
  padBtn(ctx,pad,'↶ Undo',()=>{if(hist.length&&!over){S=JSON.parse(hist.pop());moves++;render()}},false,'wide');padBtn(ctx,pad,'＋ Deal row',dealRow,false,'wide');render();
}});

/* 90. SNAP */
GAMES.push({id:'snap',name:'Snap!',icon:'🖐️',tag:'c',desc:'Tap SNAP when two cards in a row match – before the computer does!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const iv=[1000,820,650][lv],cpuR=[800,560,380][lv];let deck=newDeck52(),prev=null,cur=null,me=0,cpu=0,lock=false,over=false,cpuT=null;
  const box=$('div','ctr',st);const row=$('div','',box);row.style.cssText='display:flex;gap:16px;margin-top:30px;transform:scale(1.5);transform-origin:top';const msg=$('div','status',box,'');msg.style.marginTop='80px';
  const btn=$('button','snapb',box,'SNAP!');const inf=()=>api.info(`You <b>${me}</b> – CPU <b>${cpu}</b> · first to 5`);inf();
  function show(){row.innerHTML='';[prev,cur].forEach(c=>{if(c)$('div','cdi'+(cRed(c)?' red':''),row,cardHTML(c));else $('div','cdi dn',row)})}
  function flip(){if(over)return;if(!deck.length)deck=newDeck52();prev=cur;cur=Math.random()<.22&&prev?{r:prev.r,s:(prev.s+1+rnd(3))%4}:deck.pop();lock=false;show();
    if(prev&&cur.r===prev.r){cpuT=ctx.after(()=>{if(!lock){lock=true;cpu++;msg.textContent='CPU snapped first!';beep(200,200);inf();end()}},cpuR*(.8+Math.random()*.4))}}
  function end(){if(me>=5||cpu>=5){over=true;ctx.after(()=>api.end(me>=5,me>=5?'Snap champion!':'CPU wins',`Final ${me} – ${cpu}`),500)}}
  ctx.on(btn,'pointerdown',e=>{e.preventDefault();if(over||lock||!cur)return;lock=true;if(prev&&cur.r===prev.r){me++;msg.textContent='✅ SNAP! Point to you';beep(880,150)}else{me=Math.max(0,me-1);msg.textContent='❌ No match – you lose a point';beep(150,200,'square')}inf();end()});
  show();ctx.every(flip,iv);
}});
