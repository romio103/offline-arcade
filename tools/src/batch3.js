/* ================= BATCH 3 (31–45) ================= */
(function(){const css=`
.ng{display:grid;gap:1px;background:#3a3a56;margin-top:6px;border-radius:6px;overflow:hidden}
.ng div{background:#1a1a2a;display:flex;align-items:center;justify-content:center;font-weight:700}
.ng .cl{background:#22223a;color:#c4c4dd;font-size:10px;line-height:1.05;text-align:center;white-space:pre}
.ng .f{background:#a78bfa}.ng .x{color:#64748b}
.ng .ok{color:#4ade80}
.bs{display:grid;gap:2px;background:#1e3a8a;padding:3px;border-radius:8px}
.bs div{background:#1e40af;border-radius:3px;display:flex;align-items:center;justify-content:center}
.bs .sh{background:#64748b}.bs .hit{background:#dc2626}.bs .mis{background:#1e3a8a}.bs .mis::after{content:'•';color:#93c5fd}
.bs .sunk{background:#7f1d1d}
.mc{display:flex;flex-direction:column;gap:10px;align-items:center;margin-top:20px;width:100%}
.mcr{display:flex;gap:4px;align-items:center}
.pit{width:38px;height:54px;border-radius:19px;background:#5b3a1e;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;color:#fde68a;box-shadow:inset 0 3px 8px #0008}
.pit.my{cursor:pointer;outline:2px solid #fbbf2455}.pit.dim{opacity:.5}.pit.last{outline:3px solid #22d3ee}
.store{width:44px;height:122px;border-radius:22px;background:#4a2e17;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;color:#fde68a;box-shadow:inset 0 3px 8px #0008}
.cdi{display:inline-flex;flex-direction:column;justify-content:space-between;width:58px;height:82px;border-radius:7px;background:#fafafa;color:#111;font-weight:800;padding:4px 5px;margin:0 -14px 0 0;box-shadow:0 2px 6px #0008;font-size:18px;vertical-align:top}
.cdi.red{color:#dc2626}.cdi b{align-self:flex-end;font-size:26px}
.cdi.dn{background:repeating-linear-gradient(45deg,#4c3fa8 0 6px,#5b4fc4 6px 12px);border:2px solid #fff}
.hand{min-height:90px;margin:8px 0;padding-right:14px}
.bjl{color:var(--mut);font-size:14px;margin-top:10px}
.ws{display:grid;gap:2px;margin-top:4px;touch-action:none}
.ws div{display:flex;align-items:center;justify-content:center;font-weight:800;text-transform:uppercase;border-radius:6px;background:#1d1d2b}
.ws .s{background:#7c5cff}.ws .fd{background:#166534}
.wl{display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:center;margin-top:10px;font-size:14px;text-transform:uppercase;font-weight:700}
.wl .fd{text-decoration:line-through;color:#4ade80}
.gem{display:grid;gap:3px;margin-top:6px;touch-action:none}
.gem div{display:flex;align-items:center;justify-content:center;border-radius:10px;background:#1d1d2b;transition:transform .12s}
.gem div.s{background:#4c3fa8;transform:scale(1.08)}
.gem div.pop{animation:pop .25s ease}
.big{font-size:52px;font-weight:900;margin:36px 0 28px;letter-spacing:2px}
.yn{display:flex;gap:12px;width:100%;max-width:360px}.yn button{flex:1;height:80px;border-radius:16px;font-size:24px;font-weight:800}
`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();

/* 31. BUBBLE SHOOTER */
GAMES.push({id:'bubble',name:'Bubble Shooter',icon:'🫧',tag:'a',desc:'Aim and shoot to match 3 or more bubbles of the same colour.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,440)),H=Math.floor(Math.min(h-6,W*1.55));
  const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');
  const COLS=8,r=W/(2*COLS+1),RH=r*Math.sqrt(3);const NC=[4,5,6][lv],every=[8,6,5][lv];
  const CL=['#ef4444','#3b82f6','#22c55e','#facc15','#a855f7','#f97316'];
  let G=[],shift=0,shots=0,score=0,over=false,ball=null,aim=-Math.PI/2,aiming=false;
  const odd=row=>(row+shift)%2===1,ncol=row=>odd(row)?COLS-1:COLS;
  const cx=(row,c)=>r+c*2*r+(odd(row)?r:0),cy=row=>r+row*RH;
  const newRow=()=>Array.from({length:COLS},()=>rnd(NC));
  for(let i=0;i<[5,6,7][lv];i++)G.push(newRow());G.forEach((row,i)=>{if(odd(i))row[COLS-1]=-1});
  const fix=()=>G.forEach((row,i)=>{for(let c=0;c<COLS;c++){if(c>=ncol(i))row[c]=-1;else if(row[c]==null)row[c]=-1}});
  const get=(i,c)=>i>=0&&i<G.length&&c>=0&&c<ncol(i)?G[i][c]:-1;
  const nbs=(i,c)=>odd(i)?[[i,c-1],[i,c+1],[i-1,c],[i-1,c+1],[i+1,c],[i+1,c+1]]:[[i,c-1],[i,c+1],[i-1,c-1],[i-1,c],[i+1,c-1],[i+1,c]];
  const colorsLeft=()=>{const s=new Set();G.forEach(r=>r.forEach(v=>{if(v>=0)s.add(v)}));return[...s]};
  let cur=rnd(NC),nxt=rnd(NC);
  const pick=()=>{const c=colorsLeft();return c.length?c[rnd(c.length)]:rnd(NC)};
  const inf=()=>api.info(`Score <b>${score}</b> New row in <b>${every-shots%every}</b>`);inf();
  const bottom=H-70*r/20;
  function snap(x,y){let best=null,bd=1e9;for(let i=0;i<=G.length;i++)for(let c=0;c<(i<G.length?ncol(i):(odd(i)?COLS-1:COLS));c++){if(get(i,c)>=0)continue;
      const adj=i===0||nbs(i,c).some(([a,b])=>get(a,b)>=0);if(!adj)continue;const d=(cx(i,c)-x)**2+(cy(i)-y)**2;if(d<bd){bd=d;best=[i,c]}}return best}
  function place(i,c,col){while(G.length<=i){G.push(Array(COLS).fill(-1))}G[i][c]=col;
    const same=[[i,c]],seen=new Set([i+','+c]);for(let k=0;k<same.length;k++)for(const[a,b]of nbs(...same[k])){const key=a+','+b;if(!seen.has(key)&&get(a,b)===col){seen.add(key);same.push([a,b])}}
    if(same.length>=3){same.forEach(([a,b])=>G[a][b]=-1);score+=same.length*10;beep(600+same.length*40,90);
      const conn=new Set(),q=[];for(let c2=0;c2<ncol(0);c2++)if(get(0,c2)>=0){conn.add('0,'+c2);q.push([0,c2])}
      while(q.length){const[a,b]=q.pop();for(const[x,y]of nbs(a,b)){const key=x+','+y;if(!conn.has(key)&&get(x,y)>=0){conn.add(key);q.push([x,y])}}}
      let dropped=0;G.forEach((row,a)=>row.forEach((v,b)=>{if(v>=0&&!conn.has(a+','+b)){G[a][b]=-1;dropped++}}));score+=dropped*20}
    else beep(300,50);
    while(G.length&&G[G.length-1].every(v=>v<0))G.pop();
    shots++;if(shots%every===0){G.unshift(newRow());shift=1-shift;fix()}
    inf();
    if(!G.length){over=true;const b=best('bubble'+lv,score);ctx.after(()=>api.end(true,'All popped!',`Score ${score} · Best ${b}`),300);return}
    if(cy(G.length-1)+r>bottom){over=true;const b=best('bubble'+lv,score);ctx.after(()=>api.end(false,'Bubbles reached the bottom',`Score ${score} · Best ${b}`),300);return}
    cur=nxt;nxt=pick();if(!colorsLeft().includes(cur))cur=pick()}
  const sx=W/2,sy=H-30*r/20-r;
  const setAim=e=>{const R=cv.getBoundingClientRect();const x=(e.clientX-R.left)*(W/R.width),y=(e.clientY-R.top)*(H/R.height);aim=clamp(Math.atan2(y-sy,x-sx),-Math.PI+.12,-.12)};
  ctx.on(cv,'pointerdown',e=>{aiming=true;setAim(e)});ctx.on(cv,'pointermove',e=>{if(aiming)setAim(e)});
  ctx.on(cv,'pointerup',e=>{if(!aiming)return;aiming=false;setAim(e);if(ball||over)return;const sp=900*W/400;ball={x:sx,y:sy,vx:Math.cos(aim)*sp,vy:Math.sin(aim)*sp,c:cur}});
  function update(dt){if(!ball||over)return;const steps=8;for(let k=0;k<steps;k++){ball.x+=ball.vx*dt/steps;ball.y+=ball.vy*dt/steps;
      if(ball.x<r){ball.x=r;ball.vx=-ball.vx}if(ball.x>W-r){ball.x=W-r;ball.vx=-ball.vx}
      let hit=ball.y<=r;if(!hit)for(let i=0;i<G.length&&!hit;i++)for(let c=0;c<ncol(i);c++)if(G[i][c]>=0&&(cx(i,c)-ball.x)**2+(cy(i)-ball.y)**2<(2*r*.88)**2){hit=true;break}
      if(hit){const s=snap(ball.x,ball.y);const b=ball;ball=null;if(s)place(s[0],s[1],b.c);return}}}
  function bub(x,y,c,rad){g.fillStyle=CL[c];circ(g,x,y,rad*.94);g.fillStyle='rgba(255,255,255,.35)';circ(g,x-rad*.3,y-rad*.3,rad*.3)}
  function draw(){g.fillStyle='#0b0b14';g.fillRect(0,0,W,H);g.strokeStyle='#ef444455';g.setLineDash([6,6]);g.beginPath();g.moveTo(0,bottom);g.lineTo(W,bottom);g.stroke();g.setLineDash([]);
    G.forEach((row,i)=>row.forEach((v,c)=>{if(v>=0)bub(cx(i,c),cy(i),v,r)}));
    if(!ball){g.strokeStyle='#ffffff55';g.lineWidth=2;g.setLineDash([4,8]);g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+Math.cos(aim)*W*.5,sy+Math.sin(aim)*W*.5);g.stroke();g.setLineDash([])}
    if(ball)bub(ball.x,ball.y,ball.c,r);else bub(sx,sy,cur,r);bub(sx+r*3,sy+r*.5,nxt,r*.6);
    g.fillStyle='#9a9ab5';g.font=`${r*.7}px system-ui`;g.textAlign='left';g.fillText('Drag to aim, release to shoot',8,H-6)}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 32. ASTEROIDS */
GAMES.push({id:'asteroids',name:'Asteroid Blaster',icon:'☄️',tag:'a',desc:'Hold your finger where you want to fly. Your ship fires by itself.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,440)),H=Math.floor(Math.min(h-6,W*1.55));
  const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  let ship={x:W/2,y:H/2,a:-Math.PI/2,vx:0,vy:0},touch=null,bul=[],rocks=[],lives=3,score=0,inv=2,fire=0,over=false,wave=0;const waves=[2,3,3][lv];
  const spawn=()=>{wave++;for(let i=0;i<[3,4,5][lv]+wave-1;i++){let x,y;do{x=Math.random()*W;y=Math.random()*H}while(Math.hypot(x-ship.x,y-ship.y)<120*s);
    const a=Math.random()*7,sp=[40,60,80][lv]*s;rocks.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:40*s,sh:[...Array(10)].map(()=>.75+Math.random()*.35)})}};spawn();
  const inf=()=>api.info(`Score <b>${score}</b> Wave <b>${wave}/${waves}</b> Lives <b>${'❤️'.repeat(lives)}</b>`);inf();
  const pt=e=>{const R=cv.getBoundingClientRect();return{x:(e.clientX-R.left)*(W/R.width),y:(e.clientY-R.top)*(H/R.height)}};
  ctx.on(cv,'pointerdown',e=>touch=pt(e));ctx.on(cv,'pointermove',e=>{if(touch)touch=pt(e)});ctx.on(cv,'pointerup',()=>touch=null);ctx.on(cv,'pointercancel',()=>touch=null);
  const wrap=o=>{o.x=(o.x+W)%W;o.y=(o.y+H)%H};
  function update(dt){if(over)return;if(touch){const ta=Math.atan2(touch.y-ship.y,touch.x-ship.x);let d=ta-ship.a;d=Math.atan2(Math.sin(d),Math.cos(d));ship.a+=clamp(d,-5*dt,5*dt);
      if(Math.hypot(touch.x-ship.x,touch.y-ship.y)>40*s){ship.vx+=Math.cos(ship.a)*320*s*dt;ship.vy+=Math.sin(ship.a)*320*s*dt}}
    ship.vx*=Math.pow(.4,dt);ship.vy*=Math.pow(.4,dt);ship.x+=ship.vx*dt;ship.y+=ship.vy*dt;wrap(ship);if(inv>0)inv-=dt;
    fire-=dt;if(fire<=0){fire=.28;bul.push({x:ship.x+Math.cos(ship.a)*14*s,y:ship.y+Math.sin(ship.a)*14*s,vx:Math.cos(ship.a)*520*s+ship.vx,vy:Math.sin(ship.a)*520*s+ship.vy,t:1.1})}
    bul.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.t-=dt;wrap(b)});rocks.forEach(o=>{o.x+=o.vx*dt;o.y+=o.vy*dt;wrap(o)});
    const add=[];for(const b of bul)for(const o of rocks){if(o.dead||b.t<=0)continue;if(Math.hypot(b.x-o.x,b.y-o.y)<o.r){o.dead=true;b.t=0;score+=o.r>30*s?20:o.r>15*s?50:100;beep(180+Math.random()*80,80,'square');
      if(o.r>15*s)for(let k=0;k<2;k++){const a=Math.random()*7,sp=Math.hypot(o.vx,o.vy)*1.4;add.push({x:o.x,y:o.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:o.r/2,sh:o.sh})}}}
    rocks=rocks.filter(o=>!o.dead).concat(add);bul=bul.filter(b=>b.t>0);
    if(inv<=0)for(const o of rocks)if(Math.hypot(o.x-ship.x,o.y-ship.y)<o.r+10*s){lives--;inv=2.5;ship.vx=ship.vy=0;ship.x=W/2;ship.y=H/2;if(navigator.vibrate)navigator.vibrate(150);
      if(lives<=0){over=true;const b=best('ast'+lv,score);ctx.after(()=>api.end(false,'Ship destroyed',`Score ${score} · Best ${b}`),400)}break}
    if(!rocks.length&&!over){if(wave>=waves){over=true;const b=best('ast'+lv,score);ctx.after(()=>api.end(true,'Space is safe!',`Score ${score} · Best ${b}`),300)}else{spawn();inv=1.5}}
    inf()}
  function draw(){g.fillStyle='#05050d';g.fillRect(0,0,W,H);g.strokeStyle='#c4c4dd';g.lineWidth=2;
    rocks.forEach(o=>{g.beginPath();o.sh.forEach((m,k)=>{const a=k/o.sh.length*Math.PI*2,x=o.x+Math.cos(a)*o.r*m,y=o.y+Math.sin(a)*o.r*m;k?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.stroke()});
    g.fillStyle='#67e8f9';bul.forEach(b=>circ(g,b.x,b.y,2.5*s));
    if(!(inv>0&&Math.floor(inv*10)%2)){g.save();g.translate(ship.x,ship.y);g.rotate(ship.a);g.strokeStyle='#a78bfa';g.lineWidth=2.5;g.beginPath();g.moveTo(16*s,0);g.lineTo(-10*s,-10*s);g.lineTo(-5*s,0);g.lineTo(-10*s,10*s);g.closePath();g.stroke();
      if(touch){g.strokeStyle='#fb923c';g.beginPath();g.moveTo(-7*s,-4*s);g.lineTo(-16*s-Math.random()*6*s,0);g.lineTo(-7*s,4*s);g.stroke()}g.restore()}
    if(touch){g.strokeStyle='#ffffff22';g.beginPath();g.arc(touch.x,touch.y,18*s,0,7);g.stroke()}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 33. ROAD CROSSER */
GAMES.push({id:'frog',name:'Road Crosser',icon:'🐸',tag:'a',desc:'Hop across busy roads and a river of logs to reach home.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const C=9,R=11;const{w,h}=avail();const ts=Math.floor(Math.min(w/C,(h-76)/R));const cv=$('canvas','',st);cv.width=C*ts;cv.height=R*ts;const g=cv.getContext('2d');const pad=$('div','pad',st);
  const k=[.75,1,1.35][lv];const goal=[3,4,5][lv];
  const lanes={1:{t:'w',sp:1.2,len:[4,3,2][lv],n:2},2:{t:'w',sp:-1.6,len:[3,3,2][lv],n:3},3:{t:'w',sp:1,len:[4,3,3][lv],n:2},4:{t:'w',sp:-2,len:[3,2,2][lv],n:3},
    6:{t:'r',sp:-1.8,len:1,n:3},7:{t:'r',sp:1.4,len:2,n:2},8:{t:'r',sp:-2.4,len:1,n:2},9:{t:'r',sp:1.1,len:1,n:3}};
  const objs={};Object.entries(lanes).forEach(([r,L])=>{objs[r]=[];const gap=(C+L.len*2)/L.n;for(let i=0;i<L.n;i++)objs[r].push(i*gap+Math.random()*.5)});
  let fx=4,fy=10,lives=3,home=0,over=false,dead=0,score=0,maxY=10;
  const inf=()=>api.info(`Home <b>${home}/${goal}</b> Lives <b>${'🐸'.repeat(lives)}</b> Score <b>${score}</b>`);inf();
  const CAR=['🚗','🚕','🚙','🚌','🚓'];
  function hop(d){if(over||dead>0)return;const[dx,dy]={L:[-1,0],R:[1,0],U:[0,-1],D:[0,1]}[d];fx=clamp(Math.round(fx)+dx,0,C-1);fy=clamp(fy+dy,0,R-1);beep(520,40);
    if(fy<maxY){score+=10;maxY=fy}if(fy===0){home++;score+=100;beep(880,150);fx=4;fy=10;maxY=10;inf();if(home>=goal){over=true;const b=best('frog'+lv,score);ctx.after(()=>api.end(true,'All frogs home!',`Score ${score} · Best ${b}`),300)}}}
  function die(){lives--;dead=1;inf();beep(140,300,'sawtooth');if(navigator.vibrate)navigator.vibrate(150);if(lives<=0){over=true;const b=best('frog'+lv,score);ctx.after(()=>api.end(false,'Splat!',`Score ${score} · Best ${b}`),600)}}
  function update(dt){Object.entries(lanes).forEach(([r,L])=>{objs[r]=objs[r].map(x=>{let n=x+L.sp*k*dt;const span=C+L.len;if(n>C)n-=span+L.len*0;if(n<-L.len)n+=span;return n})});
    if(dead>0){dead-=dt;if(dead<=0&&!over){fx=4;fy=10;maxY=10}return}if(over)return;
    const L=lanes[fy];if(!L)return;
    if(L.t==='r'){for(const x of objs[fy])if(fx+.8>x+.1&&fx+.2<x+L.len-.1)return die()}
    else{let on=false;for(const x of objs[fy])if(fx+.5>x&&fx+.5<x+L.len)on=true;if(!on)return die();fx+=L.sp*k*dt;if(fx<-.3||fx>C-.7)return die()}}
  function draw(){for(let r=0;r<R;r++){g.fillStyle=r===0?'#166534':r<5?'#1e3a8a':r===5||r===10?'#365314':'#27272a';g.fillRect(0,r*ts,C*ts,ts);
      if(r>5&&r<10){g.fillStyle='#ffffff22';for(let x=0;x<C;x+=1)g.fillRect(x*ts+ts*.3,r*ts+ts-2,ts*.4,2)}}
    g.font=`${ts*.8}px system-ui`;g.textBaseline='middle';g.textAlign='center';for(let x=0;x<C;x+=2)g.fillText('🪷',x*ts+ts/2+ts/2,ts/2);
    Object.entries(lanes).forEach(([r,L])=>objs[r].forEach((x,i)=>{if(L.t==='w'){g.fillStyle='#92400e';rrect(g,x*ts+2,r*ts+ts*.15,L.len*ts-4,ts*.7,ts*.3);g.fillStyle='#78350f';g.fillRect(x*ts+ts*.3,r*ts+ts*.45,L.len*ts-ts*.6,2)}
      else{g.save();g.translate(x*ts+L.len*ts/2,r*ts+ts/2);if(L.sp>0)g.scale(-1,1);g.font=`${ts*.85}px system-ui`;g.fillText(L.len>1?'🚌':CAR[(+r+i)%CAR.length],0,0);g.restore()}}));
    g.font=`${ts*.8}px system-ui`;g.fillText(dead>0?'💥':'🐸',fx*ts+ts/2,fy*ts+ts/2)}
  ['L','U','D','R'].forEach(k2=>padBtn(ctx,pad,{L:'◀',U:'▲',D:'▼',R:'▶'}[k2],()=>hop(k2)));
  swipe(ctx,cv,d=>hop(d==='tap'?'U':d),14);ctx.on(window,'keydown',e=>{const k2=KEYS[e.key];if(k2){e.preventDefault();hop(k2)}});
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 34. NONOGRAM */
GAMES.push({id:'nono',name:'Picture Logic',icon:'🖼️',tag:'t',desc:'Nonogram: use the number clues to colour in the hidden picture.',levels:['Easy 5×5','Medium 8×8','Hard 10×10'],
init(st,lv,api,ctx){
  const n=[5,8,10][lv];const sol=Array.from({length:n*n},()=>Math.random()<.58);
  const runs=a=>{const o=[];let c=0;a.forEach(v=>{if(v)c++;else if(c){o.push(c);c=0}});if(c)o.push(c);return o.length?o:[0]};
  const rowA=(A,r)=>A.slice(r*n,r*n+n),colA=(A,c)=>A.filter((_,i)=>i%n===c);
  const RC=[...Array(n).keys()].map(r=>runs(rowA(sol,r))),CC=[...Array(n).keys()].map(c=>runs(colA(sol,c)));
  const maxR=Math.max(...RC.map(x=>x.length)),maxC=Math.max(...CC.map(x=>x.length));
  const{w,h}=avail();const clueW=Math.max(28,maxR*11+6),clueH=Math.max(26,maxC*11+6);const cs=Math.floor(Math.min((w-clueW)/n,(h-clueH-70)/n,44));
  const bd=$('div','ng',st);bd.style.gridTemplateColumns=`${clueW}px repeat(${n},${cs}px)`;bd.style.gridTemplateRows=`${clueH}px repeat(${n},${cs}px)`;
  $('div','cl',bd);const ce=[],re=[];CC.forEach(c=>{const d=$('div','cl',bd,c.join('\n'));d.style.alignItems='flex-end';ce.push(d)});
  const P=Array(n*n).fill(0);const cells=[];let mode=1,done=false,mist=0;
  for(let r=0;r<n;r++){re.push($('div','cl',bd,RC[r].join(' ')));for(let c=0;c<n;c++){const i=r*n+c;const d=$('div','',bd);d.style.fontSize=cs*.5+'px';d.onclick=()=>tap(i);cells.push(d);
      if(c%5===4&&c<n-1)d.style.marginRight='2px';if(r%5===4&&r<n-1)d.style.marginBottom='2px'}}
  const pad=$('div','pad',st);const mb=padBtn(ctx,pad,'',()=>{mode=mode===1?2:1;setM()},false,'wide');const setM=()=>mb.textContent=mode===1?'Mode: ■ Fill':'Mode: ✕ Mark empty';setM();
  const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
  function tap(i){if(done)return;P[i]=P[i]===mode?0:mode;render();
    const F=P.map(v=>v===1);if([...Array(n).keys()].every(k=>same(runs(rowA(F,k)),RC[k])&&same(runs(colA(F,k)),CC[k]))){done=true;
      P.forEach((v,j)=>{if(v===2)P[j]=0});render();const b=(store('nonow'+lv)||0)+1;store('nonow'+lv,b);ctx.after(()=>api.end(true,'Picture complete!',`Puzzles solved: ${b}`,[['Another puzzle',()=>start(curG,curL)]]),500)}}
  function render(){const F=P.map(v=>v===1);cells.forEach((d,i)=>{d.className=P[i]===1?'f':P[i]===2?'x':'';d.textContent=P[i]===2?'✕':''});
    re.forEach((d,r)=>d.classList.toggle('ok',same(runs(rowA(F,r)),RC[r])));ce.forEach((d,c)=>d.classList.toggle('ok',same(runs(colA(F,c)),CC[c])));
    api.info(`Fill squares so each row & column matches its numbers`)}
  render();
}});

/* 35. BATTLESHIP */
GAMES.push({id:'battle',name:'Battleships',icon:'🚢',tag:'b',desc:'Find and sink the enemy fleet before it sinks yours.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const n=8,FLEET=[4,3,3,2,2];const{w,h}=avail();const big=Math.floor(Math.min(w,(h-60)*.62)/n),sm=Math.floor(big*.5);
  function fleet(){const B=Array(n*n).fill(0),ships=[];for(const L of FLEET){for(;;){const hz=rnd(2),r=rnd(hz?n:n-L+1),c=rnd(hz?n-L+1:n);const cells=[...Array(L).keys()].map(k=>hz?r*n+c+k:(r+k)*n+c);
      if(cells.every(i=>!B[i])){cells.forEach(i=>B[i]=ships.length+1);ships.push({cells,hits:0});break}}}return{B,ships,shot:Array(n*n).fill(0)}}
  const E=fleet(),M=fleet();let busy=false,done=false;
  const lbl=$('div','status',st,'Enemy waters – tap to fire');lbl.style.marginTop='0';
  const eb=$('div','bs',st);eb.style.gridTemplateColumns=`repeat(${n},${big}px)`;eb.style.gridAutoRows=big+'px';
  $('div','status',st,'Your fleet').style.marginTop='8px';const mb=$('div','bs',st);mb.style.gridTemplateColumns=`repeat(${n},${sm}px)`;mb.style.gridAutoRows=sm+'px';
  const ee=[],me=[];for(let i=0;i<n*n;i++){const d=$('div','',eb);d.style.fontSize=big*.5+'px';d.onclick=()=>fireAt(i);ee.push(d);me.push($('div','',mb))}
  const left=F=>F.ships.filter(s=>s.hits<s.cells.length).length;
  const inf=()=>api.info(`Enemy ships <b>${left(E)}</b> · Yours <b>${left(M)}</b>`);
  function shoot(F,i){F.shot[i]=1;const s=F.B[i];if(!s)return 0;const sh=F.ships[s-1];sh.hits++;return sh.hits===sh.cells.length?2:1}
  function render(){ee.forEach((d,i)=>{const s=E.B[i],sunk=s&&E.ships[s-1].hits===E.ships[s-1].cells.length;d.className=E.shot[i]?(s?(sunk?'sunk':'hit'):'mis'):'';d.textContent=E.shot[i]&&s?'🔥':''});
    me.forEach((d,i)=>{const s=M.B[i];d.className=M.shot[i]?(s?'hit':'mis'):(s?'sh':'')});inf()}
  let targets=[];
  function aiPick(){const free=[...Array(n*n).keys()].filter(i=>!M.shot[i]);if(lv===0)return free[rnd(free.length)];
    targets=targets.filter(i=>!M.shot[i]);if(targets.length)return targets.shift();
    const par=lv===2?free.filter(i=>((i/n|0)+i%n)%2===0):free;const pool=par.length?par:free;return pool[rnd(pool.length)]}
  function fireAt(i){if(busy||done||E.shot[i])return;const r=shoot(E,i);beep(r?220:500,r?200:80,r?'square':'triangle');lbl.textContent=r===2?'💥 You sank a ship!':r?'🔥 Hit!':'Miss…';render();
    if(!left(E)){done=true;ctx.after(()=>api.end(true,'Victory at sea!','You sank the whole enemy fleet.'),600);return}
    busy=true;ctx.after(()=>{const t=aiPick();const rr=shoot(M,t);if(rr===1&&lv>0){const r0=t/n|0,c0=t%n;[[r0-1,c0],[r0+1,c0],[r0,c0-1],[r0,c0+1]].forEach(([a,b])=>{if(a>=0&&a<n&&b>=0&&b<n&&!M.shot[a*n+b])targets.push(a*n+b)})}
      if(rr===2)targets=[];render();busy=false;if(!left(M)){done=true;ctx.after(()=>api.end(false,'Fleet lost','The enemy sank all your ships.'),600)}},550)}
  render();
}});

/* 36. DOTS AND BOXES */
GAMES.push({id:'dots',name:'Dots & Boxes',icon:'🔳',tag:'b',desc:'Take turns drawing lines. Close a box to claim it and go again.',levels:['Easy 3×3','Medium 4×4','Hard 5×5'],
init(st,lv,api,ctx){
  const n=[3,4,5][lv];const{w,h}=avail();const S=Math.min(w,h-60,440),pad=24,u=(S-pad*2)/n;
  const cv=$('canvas','',st);cv.width=cv.height=S;const g=cv.getContext('2d');const stat=$('div','status',st,'Your turn – tap between two dots');
  const H=Array((n+1)*n).fill(0),V=Array(n*(n+1)).fill(0),own=Array(n*n).fill(0);let turn=1,done=false;
  const sides=(b,HH=H,VV=V)=>{const r=b/n|0,c=b%n;return(HH[r*n+c]?1:0)+(HH[(r+1)*n+c]?1:0)+(VV[r*(n+1)+c]?1:0)+(VV[r*(n+1)+c+1]?1:0)};
  const boxesOf=(t,i)=>{if(t==='h'){const r=i/n|0,c=i%n;return[r>0?(r-1)*n+c:-1,r<n?r*n+c:-1].filter(x=>x>=0)}const r=i/(n+1)|0,c=i%(n+1);return[c>0?r*n+c-1:-1,c<n?r*n+c:-1].filter(x=>x>=0)};
  const all=()=>[...H.map((v,i)=>v?null:['h',i]),...V.map((v,i)=>v?null:['v',i])].filter(Boolean);
  function play(t,i,p){(t==='h'?H:V)[i]=p;let got=0;boxesOf(t,i).forEach(b=>{if(!own[b]&&sides(b)===4){own[b]=p;got++}});return got}
  const sc=p=>own.filter(v=>v===p).length;
  const inf=()=>api.info(`You <b>${sc(1)}</b> – CPU <b>${sc(2)}</b>`);
  function giveaway(t,i){const HH=H.slice(),VV=V.slice(),ow=own.slice();(t==='h'?HH:VV)[i]=9;let tot=0;for(;;){let took=false;
      for(let b=0;b<n*n;b++)if(!ow[b]&&sides(b,HH,VV)===4)ow[b]=9;
      for(let b=0;b<n*n;b++)if(!ow[b]&&sides(b,HH,VV)===3){const r=b/n|0,c=b%n;const opts=[['h',r*n+c],['h',(r+1)*n+c],['v',r*(n+1)+c],['v',r*(n+1)+c+1]];for(const[tt,ii]of opts){const A=tt==='h'?HH:VV;if(!A[ii]){A[ii]=9;break}}ow[b]=9;tot++;took=true}
      if(!took)break}return tot}
  function ai(){const mv=all();const take=mv.filter(([t,i])=>boxesOf(t,i).some(b=>sides(b)===3));
    if(take.length&&(lv>0||Math.random()<.6))return take[0];
    const safe=mv.filter(([t,i])=>boxesOf(t,i).every(b=>sides(b)<2));if(safe.length&&lv>0)return safe[rnd(safe.length)];
    if(lv===2){let bm=mv[0],bv=1e9;for(const m of mv){const v=giveaway(...m);if(v<bv){bv=v;bm=m}}return bm}return mv[rnd(mv.length)]}
  function afterMove(got){render();inf();if(own.every(v=>v)){done=true;const a=sc(1),b=sc(2);ctx.after(()=>api.end(a>b,a>b?'You win!':a<b?'CPU wins':'Draw',`Boxes ${a} – ${b}`),600);return}
    if(!got)turn=3-turn;if(turn===2){stat.textContent='CPU is thinking…';ctx.after(()=>{const[t,i]=ai();afterMove(play(t,i,2))},450)}else stat.textContent=got?'Box! Go again':'Your turn'}
  const P=(r,c)=>[pad+c*u,pad+r*u];
  ctx.on(cv,'pointerdown',e=>{if(done||turn!==1)return;const R=cv.getBoundingClientRect();const x=(e.clientX-R.left)*(S/R.width),y=(e.clientY-R.top)*(S/R.height);
    let bm=null,bd=u*.35;for(const[t,i]of all()){let mx,my;if(t==='h'){const r=i/n|0,c=i%n;[mx,my]=P(r,c+.5)}else{const r=i/(n+1)|0,c=i%(n+1);[mx,my]=P(r+.5,c)}const d=Math.hypot(x-mx,y-my);if(d<bd){bd=d;bm=[t,i]}}
    if(bm){beep(500,40);afterMove(play(bm[0],bm[1],1))}});
  function render(){g.fillStyle='#0b0b14';g.fillRect(0,0,S,S);own.forEach((o,b)=>{if(!o)return;const r=b/n|0,c=b%n;g.fillStyle=o===1?'#22d3ee44':'#f8717144';g.fillRect(pad+c*u+3,pad+r*u+3,u-6,u-6);
      g.fillStyle=o===1?'#22d3ee':'#f87171';g.font=`800 ${u*.4}px system-ui`;g.textAlign='center';g.textBaseline='middle';g.fillText(o===1?'You':'CPU',pad+c*u+u/2,pad+r*u+u/2)});
    g.lineCap='round';g.lineWidth=6;H.forEach((v,i)=>{const r=i/n|0,c=i%n;const[a,b]=P(r,c),[x2,y2]=P(r,c+1);g.strokeStyle=v===1?'#22d3ee':v===2?'#f87171':'#ffffff12';g.beginPath();g.moveTo(a,b);g.lineTo(x2,y2);g.stroke()});
    V.forEach((v,i)=>{const r=i/(n+1)|0,c=i%(n+1);const[a,b]=P(r,c),[x2,y2]=P(r+1,c);g.strokeStyle=v===1?'#22d3ee':v===2?'#f87171':'#ffffff12';g.beginPath();g.moveTo(a,b);g.lineTo(x2,y2);g.stroke()});
    g.fillStyle='#eef';for(let r=0;r<=n;r++)for(let c=0;c<=n;c++){const[a,b]=P(r,c);circ(g,a,b,5)}}
  render();inf();
}});

/* 37. GOMOKU */
GAMES.push({id:'gomoku',name:'Five in a Row',icon:'⭕',tag:'b',desc:'Gomoku: be first to line up five stones in any direction.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const n=13;const{w,h}=avail();const S=Math.min(w,h-50,480),u=S/n;const cv=$('canvas','',st);cv.width=cv.height=S;const g=cv.getContext('2d');
  const stat=$('div','status',st,'You are ⚫ – tap to place');const B=Array(n*n).fill(0);let done=false,busy=false,last=-1;
  const DIR=[[0,1],[1,0],[1,1],[1,-1]];
  const line=(i,p)=>{const r=i/n|0,c=i%n;for(const[dr,dc]of DIR){const cells=[i];for(const s of[1,-1]){let a=r+dr*s,b=c+dc*s;while(a>=0&&a<n&&b>=0&&b<n&&B[a*n+b]===p){cells.push(a*n+b);a+=dr*s;b+=dc*s}}if(cells.length>=5)return cells}return null};
  function cellScore(i,p){const r=i/n|0,c=i%n;let tot=0;for(const[dr,dc]of DIR){let cnt=1,open=0;for(const s of[1,-1]){let a=r+dr*s,b=c+dc*s;while(a>=0&&a<n&&b>=0&&b<n&&B[a*n+b]===p){cnt++;a+=dr*s;b+=dc*s}if(a>=0&&a<n&&b>=0&&b<n&&!B[a*n+b])open++}
      tot+=cnt>=5?1e6:cnt===4?(open===2?5e4:open?6e3:0):cnt===3?(open===2?4e3:open?400:0):cnt===2?(open===2?200:open?30:0):open*3}return tot}
  function ai(){let bi=-1,bv=-1;const def=[.5,.9,1.05][lv];for(let i=0;i<n*n;i++){if(B[i])continue;const r=i/n|0,c=i%n;let near=false;for(let a=-2;a<=2&&!near;a++)for(let b=-2;b<=2;b++){const R=r+a,C=c+b;if(R>=0&&R<n&&C>=0&&C<n&&B[R*n+C]){near=true;break}}
      if(!near)continue;let v=cellScore(i,2)+cellScore(i,1)*def+Math.random()*(lv===0?600:20);if(v>bv){bv=v;bi=i}}return bi<0?(n*n>>1):bi}
  const rec=store('gomrec'+lv)||{w:0,l:0};const inf=()=>api.info(`W <b>${rec.w}</b> L <b>${rec.l}</b>`);inf();
  function end(win,cells){done=true;draw(cells);rec[win?'w':'l']++;store('gomrec'+lv,rec);inf();ctx.after(()=>api.end(win,win?'Five in a row!':'Computer wins',win?'Brilliant!':'The computer lined up five.'),800)}
  ctx.on(cv,'pointerdown',e=>{if(done||busy)return;const R=cv.getBoundingClientRect();const c=Math.floor((e.clientX-R.left)*(S/R.width)/u),r=Math.floor((e.clientY-R.top)*(S/R.height)/u);const i=r*n+c;
    if(r<0||c<0||r>=n||c>=n||B[i])return;B[i]=1;last=i;beep(400,40);draw();const l=line(i,1);if(l)return end(true,l);busy=true;stat.textContent='Computer is thinking…';
    ctx.after(()=>{const j=ai();B[j]=2;last=j;busy=false;draw();const l2=line(j,2);if(l2)return end(false,l2);if(B.every(v=>v)){done=true;api.end(false,'Draw','The board is full.');return}stat.textContent='Your turn'},300)});
  function draw(win){g.fillStyle='#d6a756';g.fillRect(0,0,S,S);g.strokeStyle='#7a5520';g.lineWidth=1;for(let k=0;k<n;k++){g.beginPath();g.moveTo(u/2,u/2+k*u);g.lineTo(S-u/2,u/2+k*u);g.stroke();g.beginPath();g.moveTo(u/2+k*u,u/2);g.lineTo(u/2+k*u,S-u/2);g.stroke()}
    B.forEach((v,i)=>{if(!v)return;const x=(i%n)*u+u/2,y=(i/n|0)*u+u/2;g.fillStyle=v===1?'#111':'#f5f5f5';circ(g,x,y,u*.42);if(i===last){g.fillStyle='#ef4444';circ(g,x,y,u*.1)}});
    if(win){g.strokeStyle='#22c55e';g.lineWidth=4;win.forEach(i=>{g.beginPath();g.arc((i%n)*u+u/2,(i/n|0)*u+u/2,u*.45,0,7);g.stroke()})}}
  draw();
}});

/* 38. MANCALA */
GAMES.push({id:'mancala',name:'Mancala',icon:'🥜',tag:'b',desc:'Sow seeds around the board and collect the most in your store.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  let B=Array(14).fill(4);B[6]=B[13]=0;let busy=false,done=false,lastPit=-1;
  const box=$('div','mc',st);const stat=$('div','status',st,'Your turn – tap one of your pits (bottom row)');
  function sow(B,i,p){const b=B.slice();let s=b[i];b[i]=0;let k=i;while(s){k=(k+1)%14;if(k===(p===1?13:6))continue;b[k]++;s--}
    let again=k===(p===1?6:13);const mine=p===1?(k>=0&&k<=5):(k>=7&&k<=12);if(mine&&b[k]===1&&b[12-k]>0){b[p===1?6:13]+=b[k]+b[12-k];b[k]=b[12-k]=0}
    const e1=b.slice(0,6).every(v=>!v),e2=b.slice(7,13).every(v=>!v);if(e1||e2){for(let j=0;j<6;j++){b[6]+=b[j];b[j]=0;b[13]+=b[j+7];b[j+7]=0}again=false}return{b,again,last:k}}
  const moves=(B,p)=>(p===1?[0,1,2,3,4,5]:[7,8,9,10,11,12]).filter(i=>B[i]);
  const over=B=>moves(B,1).length===0&&moves(B,2).length===0;
  function mm(B,d,p,a,b){if(over(B)||d===0)return B[13]-B[6];const ms=moves(B,p);if(!ms.length)return B[13]-B[6];
    if(p===2){let v=-1e9;for(const m of ms){const r=sow(B,m,2);v=Math.max(v,mm(r.b,d-1,r.again?2:1,a,b));a=Math.max(a,v);if(a>=b)break}return v}
    let v=1e9;for(const m of ms){const r=sow(B,m,1);v=Math.min(v,mm(r.b,d-1,r.again?1:2,a,b));b=Math.min(b,v);if(a>=b)break}return v}
  function ai(){const ms=moves(B,2);if(lv===0&&Math.random()<.5)return ms[rnd(ms.length)];const d=[2,5,8][lv];let bm=ms[0],bv=-1e9;for(const m of ms){const r=sow(B,m,2);const v=mm(r.b,d-1,r.again?2:1,-1e9,1e9);if(v>bv){bv=v;bm=m}}return bm}
  function render(){box.innerHTML='';const top=$('div','mcr',box),mid=$('div','mcr',box),bot=$('div','mcr',box);
    const st2=$('div','store',mid,B[13]);const inner=$('div','',mid);inner.style.cssText='display:flex;flex-direction:column;gap:10px';
    const tr=$('div','mcr',inner),br=$('div','mcr',inner);for(let i=12;i>=7;i--){const p=$('div','pit'+(i===lastPit?' last':''),tr,B[i])}
    const my=moves(B,1);for(let i=0;i<6;i++){const p=$('div','pit'+(!busy&&!done&&my.includes(i)?' my':' dim')+(i===lastPit?' last':''),br,B[i]);p.onclick=()=>human(i)}
    $('div','store',mid,B[6]);top.remove();bot.remove();api.info(`You <b>${B[6]}</b> – CPU <b>${B[13]}</b>`)}
  function finish(){done=true;render();const a=B[6],b=B[13];ctx.after(()=>api.end(a>b,a>b?'You win!':a<b?'CPU wins':'Draw',`Final ${a} – ${b}`),600)}
  function human(i){if(busy||done||!B[i]||i>5)return;const r=sow(B,i,1);B=r.b;lastPit=r.last;beep(440,60);if(over(B))return finish();
    if(r.again&&moves(B,1).length){stat.textContent='Landed in your store – go again!';render();return}busy=true;render();cpu()}
  function cpu(){if(!moves(B,2).length){busy=false;render();return}stat.textContent='CPU is thinking…';ctx.after(()=>{const r=sow(B,ai(),2);B=r.b;lastPit=r.last;beep(330,60);
    if(over(B))return finish();if(r.again&&moves(B,2).length){stat.textContent='CPU goes again…';render();return cpu()}
    busy=false;if(!moves(B,1).length){busy=true;render();return cpu()}stat.textContent='Your turn';render()},650)}
  render();
}});

/* 39. BLACKJACK */
GAMES.push({id:'bj',name:'Blackjack',icon:'🃏',tag:'c',desc:'Get closer to 21 than the dealer without going bust. Grow your chips!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const goal=[150,200,300][lv];let chips=100,bet=10,deck=[],P=[],D=[],phase='bet';
  const RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'],SU=['♠','♥','♦','♣'];
  const newDeck=()=>{deck=[];for(let k=0;k<(lv===0?1:4);k++)for(let s=0;s<4;s++)for(let r=1;r<=13;r++)deck.push({r,s});shuffle(deck)};newDeck();
  const val=h=>{let t=0,a=0;h.forEach(c=>{t+=Math.min(10,c.r);if(c.r===1)a++});while(a&&t+10<=21){t+=10;a--}return t};
  const soft=h=>{let t=0,a=0;h.forEach(c=>{t+=Math.min(10,c.r);if(c.r===1)a++});return a&&t+10<=21};
  const box=$('div','',st);box.style.cssText='width:100%;max-width:420px';
  const dl=$('div','bjl',box,'Dealer'),dh=$('div','hand',box),pl=$('div','bjl',box,'You'),ph=$('div','hand',box),msg=$('div','status',box,'');
  const pad=$('div','pad',st);pad.style.flexWrap='wrap';
  const card=(c,par,down)=>{const d=$('div','cdi'+(down?' dn':c.s===1||c.s===2?' red':''),par,down?'':`${RN[c.r]}${SU[c.s]}<b>${SU[c.s]}</b>`)};
  const draw=()=>{if(deck.length<15)newDeck();return deck.pop()};
  function render(){dh.innerHTML='';D.forEach((c,i)=>card(c,dh,phase==='play'&&i===1));ph.innerHTML='';P.forEach(c=>card(c,ph));
    dl.textContent=phase==='play'?'Dealer':`Dealer – ${val(D)||''}`;pl.textContent=`You – ${val(P)||''}`;api.info(`Chips <b>${chips}</b> Goal <b>${goal}</b> Bet <b>${bet}</b>`);
    pad.innerHTML='';if(phase==='play'){padBtn(ctx,pad,'Hit',hit,false,'wide').style.minWidth='100px';padBtn(ctx,pad,'Stand',stand,false,'wide').style.minWidth='100px';if(P.length===2&&chips>=bet*2)padBtn(ctx,pad,'Double',dbl,false,'wide').style.minWidth='100px'}
    else{[-10,10].forEach(d=>padBtn(ctx,pad,d<0?'− Bet':'+ Bet',()=>{bet=clamp(bet+d,10,Math.min(chips,100));render()}));padBtn(ctx,pad,'Deal',deal,false,'wide')}}
  function deal(){if(chips<bet)bet=chips;P=[draw(),draw()];D=[draw(),draw()];phase='play';msg.textContent='';beep(500,40);if(val(P)===21)return settle(true);render()}
  function hit(){P.push(draw());beep(500,40);if(val(P)>21)return settle();render()}
  function dbl(){bet*=2;P.push(draw());settle()}
  function stand(){settle()}
  function settle(bjack){phase='done';const pv=val(P);if(pv<=21&&!bjack){while(val(D)<17||(lv===2&&val(D)===17&&soft(D)))D.push(draw())}const dv=val(D);let d=0,t;
    if(pv>21){d=-bet;t='Bust! You lose '+bet}else if(bjack&&dv!==21){d=Math.floor(bet*1.5);t='Blackjack! +'+d}else if(dv>21||pv>dv){d=bet;t='You win +'+bet}else if(pv<dv){d=-bet;t='Dealer wins −'+bet}else t='Push – bet returned';
    chips+=d;msg.textContent=t;beep(d>0?720:d<0?180:400,180);if(P.length===3&&d!==0&&bet>10&&chips<bet)bet=10;bet=Math.max(10,Math.min(bet,chips));render();
    if(chips>=goal){best('bj'+lv,chips);ctx.after(()=>api.end(true,'High roller!',`You reached ${chips} chips`),700)}else if(chips<=0)ctx.after(()=>api.end(false,'Out of chips','Better luck next time!'),700)}
  render();
}});

/* 40. HIGHER OR LOWER */
GAMES.push({id:'hilo',name:'Higher or Lower',icon:'🔼',tag:'c',desc:'Guess if the next card is higher or lower. Build a winning streak.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const goal=[8,12,16][lv];const RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'],SU=['♠','♥','♦','♣'];
  let deck=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)deck.push({r,s});shuffle(deck);let cur=deck.pop(),streak=0,done=false;
  const box=$('div','',st);box.style.cssText='display:flex;flex-direction:column;align-items:center;margin-top:24px;gap:16px';
  const row=$('div','',box);row.style.transform='scale(1.8)';row.style.margin='40px 0';const msg=$('div','status',box,'Will the next card be higher or lower?');
  const yn=$('div','yn',box);const hi=$('button','',yn,'▲ Higher'),lo=$('button','',yn,'▼ Lower');hi.style.background='#166534';lo.style.background='#991b1b';
  const show=(c,prev)=>{row.innerHTML='';if(prev)$('div','cdi'+(prev.s===1||prev.s===2?' red':''),row,`${RN[prev.r]}${SU[prev.s]}<b>${SU[prev.s]}</b>`).style.opacity='.4';
    $('div','cdi'+(c.s===1||c.s===2?' red':''),row,`${RN[c.r]}${SU[c.s]}<b>${SU[c.s]}</b>`);api.info(`Streak <b>${streak}</b>/${goal} Cards left <b>${deck.length}</b>`)};
  function guess(up){if(done)return;const n=deck.pop();const ok=n.r===cur.r?lv===0:(up?n.r>cur.r:n.r<cur.r);const prev=cur;cur=n;
    if(ok){streak++;beep(700,80);msg.textContent=n.r===prev.r?'Same rank – counts as a win on Easy':'✅ Correct!';show(cur,prev);if(streak>=goal){done=true;ctx.after(()=>api.end(true,'Lucky streak!',`${goal} correct in a row`),500)}}
    else{done=true;beep(160,300,'square');show(cur,prev);msg.textContent='❌ Wrong';const b=best('hilo'+lv,streak);ctx.after(()=>api.end(false,'Streak over',`Streak ${streak} · Best ${b}`),700)}
    if(!deck.length&&!done){done=true;api.end(true,'Deck finished!',`Streak ${streak}`)}}
  hi.onclick=()=>guess(true);lo.onclick=()=>guess(false);show(cur);
}});

/* 41. GEM SWAP */
GAMES.push({id:'gems',name:'Gem Swap',icon:'💎',tag:'t',desc:'Match-3: swap neighbouring gems to make lines of three or more.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const n=8,NC=[5,6,7][lv],goal=[1200,2000,2800][lv];let movesLeft=[25,22,20][lv];const GE=['💎','🔴','🟡','🟢','🔵','🟣','🟠'];
  const{w,h}=avail();const cs=Math.floor(Math.min((w-21)/n,(h-40-21)/n));const bd=$('div','gem',st);bd.style.gridTemplateColumns=`repeat(${n},${cs}px)`;bd.style.gridAutoRows=cs+'px';
  let G,score=0,sel=-1,busy=false,done=false;
  const matches=G=>{const m=new Set();for(let r=0;r<n;r++)for(let c=0;c<n;c++){const i=r*n+c,v=G[i];if(v<0)continue;
      if(c<n-2&&G[i+1]===v&&G[i+2]===v){let k=c;while(k<n&&G[r*n+k]===v){m.add(r*n+k);k++}}if(r<n-2&&G[i+n]===v&&G[i+2*n]===v){let k=r;while(k<n&&G[k*n+c]===v){m.add(k*n+c);k++}}}return m};
  const hasMove=G=>{for(let i=0;i<n*n;i++)for(const j of[i+1,i+n]){if((j===i+1&&i%n===n-1)||j>=n*n)continue;const T=G.slice();[T[i],T[j]]=[T[j],T[i]];if(matches(T).size)return true}return false};
  do{G=Array.from({length:n*n},()=>rnd(NC));while(matches(G).size){matches(G).forEach(i=>G[i]=rnd(NC))}}while(!hasMove(G));
  const els=G.map((_,i)=>{const d=$('div','',bd);d.style.fontSize=cs*.62+'px';d.onclick=()=>tap(i);return d});
  let sx=0,sy=0,si=-1;ctx.on(bd,'pointerdown',e=>{sx=e.clientX;sy=e.clientY;si=els.indexOf(e.target)});
  ctx.on(bd,'pointerup',e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(si<0||Math.max(Math.abs(dx),Math.abs(dy))<cs*.4)return;const j=Math.abs(dx)>Math.abs(dy)?(dx>0&&si%n<n-1?si+1:dx<0&&si%n>0?si-1:-1):(dy>0&&si+n<n*n?si+n:dy<0&&si-n>=0?si-n:-1);if(j>=0){sel=-1;trySwap(si,j)}si=-1});
  const inf=()=>api.info(`Score <b>${score}</b>/${goal} Moves <b>${movesLeft}</b>`);
  function render(pop){els.forEach((d,i)=>{d.textContent=G[i]>=0?GE[G[i]]:'';d.className=(i===sel?'s':'')+(pop&&pop.has(i)?' pop':'')});inf()}
  function tap(i){if(busy||done)return;if(sel<0){sel=i;render();return}if(sel===i){sel=-1;render();return}const a=sel;sel=-1;
    if([1,-1,n,-n].includes(i-a)&&!(Math.abs(i-a)===1&&(i/n|0)!==(a/n|0)))trySwap(a,i);else{sel=i;render()}}
  function trySwap(a,b){if(busy||done)return;[G[a],G[b]]=[G[b],G[a]];if(!matches(G).size){render();busy=true;ctx.after(()=>{[G[a],G[b]]=[G[b],G[a]];busy=false;render();beep(160,80)},220);return}
    movesLeft--;busy=true;let combo=0;
    const step=()=>{const m=matches(G);if(!m.size){busy=false;if(!hasMove(G)){shuffle(G);while(matches(G).size||!hasMove(G))shuffle(G)}render();
        if(score>=goal){done=true;const b=best('gems'+lv,score);api.end(true,'Dazzling!',`Score ${score} · Best ${b}`)}else if(movesLeft<=0){done=true;const b=best('gems'+lv,score);api.end(false,'Out of moves',`Score ${score} of ${goal} · Best ${b}`)}return}
      combo++;score+=m.size*10*combo;beep(500+combo*80,80);m.forEach(i=>G[i]=-1);render();
      ctx.after(()=>{for(let c=0;c<n;c++){const col=[];for(let r=n-1;r>=0;r--)if(G[r*n+c]>=0)col.push(G[r*n+c]);for(let r=n-1,k=0;r>=0;r--,k++)G[r*n+c]=k<col.length?col[k]:rnd(NC)}render(new Set(m));ctx.after(step,230)},180)};
    render();ctx.after(step,120)}
  render();
}});

/* 42. WORD SEARCH */
GAMES.push({id:'wsearch',name:'Word Search',icon:'🔍',tag:'w',desc:'Find the hidden words. Tap the first letter, then the last.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const n=[8,10,11][lv],nw=[5,7,9][lv];const dirs=[[0,1],[1,0]].concat(lv>0?[[1,1],[-1,1]]:[]).concat(lv>1?[[0,-1],[-1,0],[-1,-1],[1,-1]]:[]);
  const pool=shuffle([...WORDS[4].split(' '),...WORDS[5].split(' '),...(n>=10?WORDS[6].split(' '):[])]);
  const G=Array(n*n).fill(''),words=[],pos={};
  for(const wd of pool){if(words.length>=nw)break;if(wd.length>n)continue;for(let t=0;t<60;t++){const[dr,dc]=dirs[rnd(dirs.length)];const r=rnd(n),c=rnd(n);const er=r+dr*(wd.length-1),ec=c+dc*(wd.length-1);
      if(er<0||er>=n||ec<0||ec>=n)continue;const cells=[...wd].map((_,k)=>(r+dr*k)*n+c+dc*k);if(cells.every((i,k)=>!G[i]||G[i]===wd[k])){cells.forEach((i,k)=>G[i]=wd[k]);words.push(wd);pos[wd]=cells;break}}}
  for(let i=0;i<n*n;i++)if(!G[i])G[i]='abcdefghijklmnoprstuwy'[rnd(22)];
  const{w,h}=avail();const cs=Math.floor(Math.min((w-2*n)/n,(h-110)/n));const bd=$('div','ws',st);bd.style.gridTemplateColumns=`repeat(${n},${cs}px)`;bd.style.gridAutoRows=cs+'px';
  const els=G.map((L,i)=>{const d=$('div','',bd,L);d.style.fontSize=cs*.55+'px';d.onclick=()=>tap(i);return d});const wl=$('div','wl',st);const we={};words.forEach(x=>we[x]=$('span','',wl,x));
  const found=new Set(),fc=new Set();let first=-1;const t0=Date.now();
  const inf=()=>api.info(`Found <b>${found.size}</b>/${words.length} ⏱ <b>${fmt((Date.now()-t0)/1000)}</b>`);ctx.every(()=>{if(found.size<words.length)inf()},1000);inf();
  function tap(i){if(first<0){first=i;render();return}const a=first;first=-1;
    const hit=words.find(x=>!found.has(x)&&((pos[x][0]===a&&pos[x][pos[x].length-1]===i)||(pos[x][0]===i&&pos[x][pos[x].length-1]===a)));
    if(hit){found.add(hit);pos[hit].forEach(k=>fc.add(k));we[hit].classList.add('fd');beep(720,100);inf();if(found.size===words.length){const t=Math.floor((Date.now()-t0)/1000);const b=best('ws'+lv,t,true);ctx.after(()=>api.end(true,'All words found!',`Time ${fmt(t)} · Best ${fmt(b)}`),400)}}
    else if(a!==i){beep(180,80);if(navigator.vibrate)navigator.vibrate(40)}render()}
  function render(){els.forEach((d,i)=>d.className=i===first?'s':fc.has(i)?'fd':'')}
  render();
}});

/* 43. COLOR MATCH */
GAMES.push({id:'stroop',name:'Color Match',icon:'🌈',tag:'t',desc:'Does the word’s meaning match its colour? Answer fast – your brain will try to trick you!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const N=['RED','BLUE','GREEN','YELLOW','PURPLE','ORANGE'],CC=['#ef4444','#3b82f6','#22c55e','#facc15','#a855f7','#f97316'];const k=[3,4,6][lv],goal=[18,24,30][lv];
  const box=$('div','',st);box.style.cssText='display:flex;flex-direction:column;align-items:center;width:100%';$('div','status',box,'Does the <b>meaning</b> of the word match its <b>ink colour</b>?');
  const wd=$('div','big',box,'READY');const yn=$('div','yn',box);const no=$('button','',yn,'✗ No'),yes=$('button','',yn,'✓ Yes');no.style.background='#991b1b';yes.style.background='#166534';
  let t=45,score=0,run=false,over=false,match=false;
  const inf=()=>api.info(`Score <b>${score}</b>/${goal} ⏱ <b>${Math.ceil(t)}</b>`);inf();
  function next(){const a=rnd(k);match=Math.random()<.5;const c=match?a:(a+1+rnd(k-1))%k;wd.textContent=N[a];wd.style.color=CC[c]}
  function ans(v){if(over)return;if(!run){run=true;next();return}if(v===match){score++;beep(760,60)}else{t-=3;beep(160,140,'square');if(navigator.vibrate)navigator.vibrate(60)}inf();if(score>=goal)return finish();next()}
  function finish(){over=true;const b=best('stroop'+lv,score);api.end(score>=goal,score>=goal?'Sharp mind!':'Time’s up',`Score ${score} (goal ${goal}) · Best ${b}`)}
  yes.onclick=()=>ans(true);no.onclick=()=>ans(false);wd.onclick=()=>{if(!run)ans(true)};
  ctx.on(window,'keydown',e=>{if(e.key==='ArrowLeft')ans(false);if(e.key==='ArrowRight')ans(true)});
  ctx.loop(dt=>{if(!run||over)return;t-=dt;if(t<=0){t=0;inf();finish()}else inf()});
  $('div','status',box,'Tap Yes or No to begin');
}});

/* 44. SKY JUMPER */
GAMES.push({id:'jumper',name:'Sky Jumper',icon:'🐰',tag:'a',desc:'Bounce up from platform to platform. Hold left or right side to steer.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,420)),H=Math.floor(Math.min(h-6,W*1.6));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const gapY=[70,85,100][lv]*s,pw=[80,66,54][lv]*s;let pl=[],p={x:W/2,y:H-80*s,vx:0,vy:-700*s},cam=0,maxH=0,steer=0,over=false,started=false;
  for(let y=H-30*s;y>-H;y-=gapY*(0.7+Math.random()*.5))pl.push({x:Math.random()*(W-pw),y,m:lv>0&&Math.random()<.2*lv?(Math.random()<.5?1:-1)*60*s:0,b:lv===2&&Math.random()<.12});
  pl.push({x:W/2-pw/2,y:H-30*s,m:0});
  const inf=()=>api.info(`Height <b>${Math.floor(maxH/10)}</b> Best <b>${best('jump'+lv)||0}</b>`);inf();
  const side=e=>{const R=cv.getBoundingClientRect();return(e.clientX-R.left)<R.width/2?-1:1};
  ctx.on(cv,'pointerdown',e=>{started=true;steer=side(e)});ctx.on(cv,'pointermove',e=>{if(steer)steer=side(e)});ctx.on(cv,'pointerup',()=>steer=0);ctx.on(cv,'pointercancel',()=>steer=0);
  ctx.on(window,'keydown',e=>{started=true;if(e.key==='ArrowLeft')steer=-1;if(e.key==='ArrowRight')steer=1});ctx.on(window,'keyup',()=>steer=0);
  function update(dt){if(!started||over)return;p.vx+=(steer*900*s-p.vx)*Math.min(1,dt*6);p.x+=p.vx*dt;if(p.x<-15*s)p.x=W+15*s;if(p.x>W+15*s)p.x=-15*s;
    const pvy=p.vy;p.vy+=1400*s*dt;p.y+=p.vy*dt;
    if(pvy>0)for(const q of pl){if(q.gone)continue;if(p.x>q.x-10*s&&p.x<q.x+pw+10*s&&p.y>=q.y-2&&p.y-p.vy*dt<=q.y+2){p.vy=-720*s;p.y=q.y;beep(520,50);if(q.b)q.gone=true}}
    pl.forEach(q=>{if(q.m){q.x+=q.m*dt;if(q.x<0||q.x>W-pw)q.m*=-1}});
    if(p.y-cam<H*.4)cam=p.y-H*.4;maxH=Math.max(maxH,(H-80*s)-p.y);inf();
    let top=Math.min(...pl.map(q=>q.y));while(top>cam-gapY){top-=gapY*(0.7+Math.random()*.6);pl.push({x:Math.random()*(W-pw),y:top,m:lv>0&&Math.random()<.2*lv?(Math.random()<.5?1:-1)*(50+maxH/80)*s:0,b:lv===2&&Math.random()<.15})}
    pl=pl.filter(q=>q.y-cam<H+20);
    if(p.y-cam>H+30){over=true;const sc=Math.floor(maxH/10);const b=best('jump'+lv,sc);beep(150,400,'sawtooth');ctx.after(()=>api.end(false,'Fell!',`Height ${sc} · Best ${b}`),400)}}
  function draw(){const sk=g.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#0c4a6e');sk.addColorStop(1,'#38bdf8');g.fillStyle=sk;g.fillRect(0,0,W,H);
    pl.forEach(q=>{if(q.gone)return;g.fillStyle=q.b?'#a16207':q.m?'#38bdf8':'#22c55e';rrect(g,q.x,q.y-cam,pw,12*s,6*s);if(!q.b&&!q.m){g.fillStyle='#86efac';g.fillRect(q.x+4*s,q.y-cam,pw-8*s,3*s)}});
    g.font=`${34*s}px system-ui`;g.textAlign='center';g.textBaseline='bottom';g.fillText('🐰',p.x,p.y-cam+4*s);
    if(!started){g.fillStyle='#fff';g.font=`700 ${17*s}px system-ui`;g.textBaseline='middle';g.fillText('Hold left / right side to steer',W/2,H*.3)}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 45. PIANO TILES */
GAMES.push({id:'piano',name:'Piano Tiles',icon:'🎹',tag:'a',desc:'Tap the black tiles as they scroll down. Don’t miss any – and don’t tap white!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,420)),H=Math.floor(Math.min(h-6,W*1.7));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');
  const cw=W/4,th=H/4.2,goal=[50,80,120][lv];let sp=[1.6,2.2,2.8][lv]*th,off=0,rows=[],hit=0,over=false,started=false,wrong=null;
  const NOTES=[262,294,330,349,392,440,494,523];
  for(let k=0;k<6;k++)rows.push({c:rnd(4),ok:false});
  const inf=()=>api.info(`Tiles <b>${hit}</b>/${goal}`);inf();
  const rowY=k=>H-(k+1)*th+off;
  function end(win){over=true;const b=best('piano'+lv,hit);ctx.after(()=>api.end(win,win?'Bravo!':'Missed!',`Tiles ${hit} · Best ${b}`),600)}
  ctx.on(cv,'pointerdown',e=>{e.preventDefault();if(over)return;const R=cv.getBoundingClientRect();const x=(e.clientX-R.left)*(W/R.width),y=(e.clientY-R.top)*(H/R.height);const c=Math.floor(x/cw);
    const k=rows.findIndex(r=>!r.ok);if(k<0)return;const y0=rowY(k);
    if(c===rows[k].c&&y>y0-th*.6&&y<y0+th*1.4){rows[k].ok=true;hit++;started=true;beep(NOTES[hit%8],140,'sine');inf();if(hit>=goal)end(true)}
    else if(started||c!==rows[k].c){wrong={c,y:Math.floor((y-off)/th)};beep(120,300,'square');end(false)}});
  function update(dt){if(!started||over)return;sp+=[.03,.05,.07][lv]*th*dt;off+=sp*dt;while(off>=th){off-=th;const r=rows.shift();if(!r.ok){wrong={miss:true};end(false);off=0;rows.unshift(r);return}rows.push({c:rnd(4),ok:false})}}
  function draw(){g.fillStyle='#f8fafc';g.fillRect(0,0,W,H);g.strokeStyle='#cbd5e1';for(let c=1;c<4;c++){g.beginPath();g.moveTo(c*cw,0);g.lineTo(c*cw,H);g.stroke()}
    rows.forEach((r,k)=>{const y=rowY(k);g.fillStyle=r.ok?'#cbd5e1':(over&&wrong&&wrong.miss&&k===0?'#ef4444':'#111827');g.fillRect(r.c*cw+1,y+1,cw-2,th-2)});
    if(over&&wrong&&!wrong.miss){g.fillStyle='#ef4444aa';g.fillRect(wrong.c*cw,wrong.y*th+off,cw,th)}
    if(!started){g.fillStyle='#fff';g.font=`700 ${cw*.2}px system-ui`;g.textAlign='center';g.textBaseline='middle';g.fillText('START',rows[0].c*cw+cw/2,rowY(0)+th/2)}}
  ctx.loop(dt=>{update(dt);draw()});
}});
