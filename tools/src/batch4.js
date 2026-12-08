/* ================= BATCH 4 (46–60) ================= */
(function(){const css=`
.hn{display:flex;gap:6px;width:100%;max-width:420px;margin-top:20px}
.hn .peg{flex:1;height:240px;background:#1d1d2b;border-radius:12px;position:relative;display:flex;flex-direction:column-reverse;align-items:center;padding-bottom:8px}
.hn .peg::before{content:'';position:absolute;bottom:8px;top:30px;width:8px;background:#5b3a1e;border-radius:4px;left:calc(50% - 4px)}
.hn .peg.s{background:#2d2650}
.hn .disc{height:22px;border-radius:11px;margin-top:2px;z-index:1}
.ps{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:10px}
.ps div{border-radius:50%;aspect-ratio:1}
.ps .h{background:#26263a;box-shadow:inset 0 3px 6px #0008}.ps .p{background:radial-gradient(circle at 35% 35%,#fbbf24,#b45309)}
.ps .s{outline:3px solid #22d3ee}.ps .t{background:#22d3ee44}
.mg{display:grid;gap:6px;margin-top:10px}
.mg div{background:#26263a;border-radius:10px;transition:background .15s}
.mg .on{background:#facc15}.mg .ok{background:#22c55e}.mg .bad{background:#ef4444}
.oc{display:grid;gap:4px;margin-top:10px}.oc div{border-radius:8px}
.ty{font-size:40px;font-weight:800;margin:40px 0 16px;letter-spacing:1px}
.ty span{color:#4ade80}
#tyin{font:inherit;font-size:24px;padding:12px;border-radius:12px;border:2px solid #3a3a56;background:#1d1d2b;color:#fff;width:80%;max-width:320px;text-align:center;user-select:text;-webkit-user-select:text}
.wb .found{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px;max-width:400px}
.wb .found span{background:#166534;padding:4px 10px;border-radius:99px;font-weight:700;text-transform:uppercase;font-size:13px}
`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();

/* 46. AIR HOCKEY */
GAMES.push({id:'hockey',name:'Air Hockey',icon:'🏒',tag:'a',desc:'Slide your mallet to smash the puck into the computer’s goal.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,420)),H=Math.floor(Math.min(h-6,W*1.6));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const MR=30*s,PR=18*s,GW=W*.38,goal=[5,7,7][lv],cpuSp=[260,380,520][lv]*s;
  let me={x:W/2,y:H-80*s,vx:0,vy:0},cpu={x:W/2,y:80*s,vx:0,vy:0},pk={x:W/2,y:H/2,vx:0,vy:0},ps=0,cs=0,over=false,wait=.8,tgt={x:W/2,y:H-80*s};
  const inf=()=>api.info(`You <b>${ps}</b> – CPU <b>${cs}</b> · first to ${goal}`);inf();
  const pt=e=>{const R=cv.getBoundingClientRect();tgt={x:clamp((e.clientX-R.left)*(W/R.width),MR,W-MR),y:clamp((e.clientY-R.top)*(H/R.height),H/2+MR,H-MR)}};
  ctx.on(cv,'pointerdown',pt);ctx.on(cv,'pointermove',pt);
  function hit(m){const dx=pk.x-m.x,dy=pk.y-m.y,d=Math.hypot(dx,dy);if(d<MR+PR&&d>0){const nx=dx/d,ny=dy/d;pk.x=m.x+nx*(MR+PR);pk.y=m.y+ny*(MR+PR);
      const rv=(pk.vx-m.vx)*nx+(pk.vy-m.vy)*ny;if(rv<0){pk.vx-=1.9*rv*nx;pk.vy-=1.9*rv*ny}const sp=Math.hypot(pk.vx,pk.vy),mx=1400*s;if(sp>mx){pk.vx*=mx/sp;pk.vy*=mx/sp}beep(300,30)}}
  function point(p){if(p)ps++;else cs++;inf();beep(p?700:180,200);pk={x:W/2,y:p?H/2-60*s:H/2+60*s,vx:0,vy:0};wait=.8;
    if(ps>=goal||cs>=goal){over=true;ctx.after(()=>api.end(ps>=goal,ps>=goal?'You win!':'CPU wins',`Final ${ps} – ${cs}`),400)}}
  function update(dt){if(over)return;const ox=me.x,oy=me.y;me.x+=(tgt.x-me.x)*Math.min(1,dt*25);me.y+=(tgt.y-me.y)*Math.min(1,dt*25);me.vx=(me.x-ox)/dt;me.vy=(me.y-oy)/dt;
    let cx,cy;if(pk.y<H/2){cx=pk.x;cy=Math.min(pk.y-PR*.5,H/2-MR)}else{cx=W/2+(pk.x-W/2)*.4;cy=70*s}
    if(lv===0)cx+=Math.sin(performance.now()/300)*30*s;const ocx=cpu.x,ocy=cpu.y;const dx=cx-cpu.x,dy=cy-cpu.y,d=Math.hypot(dx,dy),m=Math.min(d,cpuSp*dt);
    if(d>0){cpu.x+=dx/d*m;cpu.y+=dy/d*m}cpu.x=clamp(cpu.x,MR,W-MR);cpu.y=clamp(cpu.y,MR,H/2-MR);cpu.vx=(cpu.x-ocx)/dt;cpu.vy=(cpu.y-ocy)/dt;
    if(wait>0){wait-=dt;return}
    const steps=4;for(let k=0;k<steps;k++){pk.x+=pk.vx*dt/steps;pk.y+=pk.vy*dt/steps;
      if(pk.x<PR){pk.x=PR;pk.vx=Math.abs(pk.vx)}if(pk.x>W-PR){pk.x=W-PR;pk.vx=-Math.abs(pk.vx)}
      const inG=Math.abs(pk.x-W/2)<GW/2;if(pk.y<PR&&!inG){pk.y=PR;pk.vy=Math.abs(pk.vy)}if(pk.y>H-PR&&!inG){pk.y=H-PR;pk.vy=-Math.abs(pk.vy)}
      if(pk.y<-PR)return point(true);if(pk.y>H+PR)return point(false);hit(me);hit(cpu)}
    pk.vx*=Math.pow(.6,dt);pk.vy*=Math.pow(.6,dt)}
  function draw(){g.fillStyle='#e0f2fe';g.fillRect(0,0,W,H);g.strokeStyle='#ef444488';g.lineWidth=3;g.beginPath();g.moveTo(0,H/2);g.lineTo(W,H/2);g.stroke();g.beginPath();g.arc(W/2,H/2,50*s,0,7);g.stroke();
    g.fillStyle='#1e293b';g.fillRect(W/2-GW/2,0,GW,6*s);g.fillRect(W/2-GW/2,H-6*s,GW,6*s);
    g.fillStyle='#111';circ(g,pk.x,pk.y,PR);g.fillStyle='#ef4444';circ(g,cpu.x,cpu.y,MR);g.fillStyle='#fca5a5';circ(g,cpu.x,cpu.y,MR*.45);
    g.fillStyle='#2563eb';circ(g,me.x,me.y,MR);g.fillStyle='#93c5fd';circ(g,me.x,me.y,MR*.45);
    g.fillStyle='#0f172a22';g.font=`900 ${70*s}px system-ui`;g.textAlign='center';g.fillText(cs,W/2,H/2-60*s);g.fillText(ps,W/2,H/2+110*s)}
  ctx.loop(dt=>{update(Math.max(dt,.001));draw()});
}});

/* 47. FRUIT SLICER */
GAMES.push({id:'fruit',name:'Fruit Slicer',icon:'🍉',tag:'a',desc:'Swipe to slice flying fruit. Don’t drop any – and avoid the bombs!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,440)),H=Math.floor(Math.min(h-6,W*1.6));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const F=['🍎','🍊','🍋','🍉','🍇','🍑','🍍','🥝','🍓'],goal=[30,45,60][lv],bombP=[0,.12,.2][lv];
  let items=[],trail=[],score=0,miss=0,over=false,t=0,next=.5,down=false,parts=[];
  const inf=()=>api.info(`Score <b>${score}</b>/${goal} Dropped <b>${'❌'.repeat(miss)}${'·'.repeat(3-miss)}</b>`);inf();
  function launch(){const n=1+rnd(lv+2);for(let k=0;k<n;k++){const x=W*(.2+Math.random()*.6);items.push({x,y:H+30*s,vx:(W/2-x)*(.6+Math.random()*.5),vy:-(620+Math.random()*180)*s*Math.sqrt(H/640/s),r:26*s,e:Math.random()<bombP?'💣':F[rnd(F.length)],a:0,va:(Math.random()-.5)*6})}}
  const pt=e=>{const R=cv.getBoundingClientRect();return{x:(e.clientX-R.left)*(W/R.width),y:(e.clientY-R.top)*(H/R.height),t}};
  ctx.on(cv,'pointerdown',e=>{down=true;trail=[pt(e)]});ctx.on(cv,'pointerup',()=>down=false);ctx.on(cv,'pointercancel',()=>down=false);
  ctx.on(cv,'pointermove',e=>{if(!down||over)return;const p=pt(e),q=trail[trail.length-1];trail.push(p);
    for(const it of items){if(it.cut)continue;const vx=p.x-q.x,vy=p.y-q.y,L=vx*vx+vy*vy||1;const u=clamp(((it.x-q.x)*vx+(it.y-q.y)*vy)/L,0,1);const dx=q.x+u*vx-it.x,dy=q.y+u*vy-it.y;
      if(dx*dx+dy*dy<it.r*it.r){it.cut=true;if(it.e==='💣'){over=true;beep(90,600,'sawtooth');if(navigator.vibrate)navigator.vibrate(300);const b=best('fruit'+lv,score);ctx.after(()=>api.end(false,'Boom!','You sliced a bomb. Score '+score+' · Best '+b),600);return}
        score++;beep(700+rnd(200),60);for(let k=0;k<8;k++)parts.push({x:it.x,y:it.y,vx:(Math.random()-.5)*300*s,vy:(Math.random()-.8)*300*s,l:.6});inf();
        if(score>=goal){over=true;const b=best('fruit'+lv,score);ctx.after(()=>api.end(true,'Fruit ninja!',`Score ${score} · Best ${b}`),400)}}}});
  function update(dt){t+=dt;trail=trail.filter(p=>t-p.t<.15);parts.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=900*s*dt;p.l-=dt});parts=parts.filter(p=>p.l>0);if(over)return;
    next-=dt;if(next<=0){launch();next=[1.6,1.3,1.05][lv]*(.7+Math.random()*.6)}
    const G=900*s*(H/640/s);items.forEach(it=>{it.x+=it.vx*dt;it.y+=it.vy*dt;it.vy+=G*dt;it.a+=it.va*dt});
    items=items.filter(it=>{if(it.y>H+60*s&&it.vy>0){if(!it.cut&&it.e!=='💣'){miss++;inf();beep(200,150);if(miss>=3){over=true;const b=best('fruit'+lv,score);ctx.after(()=>api.end(false,'Too many dropped',`Score ${score} · Best ${b}`),300)}}return false}return!it.cut})}
  function draw(){g.fillStyle='#3b2412';g.fillRect(0,0,W,H);g.fillStyle='#4a2e17';for(let y=0;y<H;y+=40*s)g.fillRect(0,y,W,3*s);
    g.textAlign='center';g.textBaseline='middle';items.forEach(it=>{g.save();g.translate(it.x,it.y);g.rotate(it.a);g.font=`${it.r*2}px system-ui`;g.fillText(it.e,0,0);g.restore()});
    g.fillStyle='#fde047';parts.forEach(p=>circ(g,p.x,p.y,4*s*p.l/.6));
    if(trail.length>1){g.strokeStyle='#fff';g.lineCap='round';for(let k=1;k<trail.length;k++){g.lineWidth=k*1.5*s;g.beginPath();g.moveTo(trail[k-1].x,trail[k-1].y);g.lineTo(trail[k].x,trail[k].y);g.stroke()}}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 48. CAVE FLYER */
GAMES.push({id:'cave',name:'Cave Flyer',icon:'🚁',tag:'a',desc:'Hold to fly up, let go to drop. Don’t touch the cave walls!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,440)),H=Math.floor(Math.min(h-6,W*1.3));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const seg=10*s;let cols=[],y=H/2,vy=0,hold=false,state='ready',dist=0,spd=[170,210,250][lv]*s,gapF=[.62,.52,.44][lv],mid=H/2,blocks=[];
  for(let x=0;x<=W+seg;x+=seg)cols.push({t:H*(1-gapF)/2,b:H*(1+gapF)/2});
  const bs=best('cave'+lv)||0;api.info(`Best <b>${bs}</b> · hold to rise`);
  ctx.on(cv,'pointerdown',e=>{e.preventDefault();hold=true;if(state==='ready')state='fly'});ctx.on(window,'pointerup',()=>hold=false);
  ctx.on(window,'keydown',e=>{if(e.key===' '){hold=true;if(state==='ready')state='fly'}});ctx.on(window,'keyup',e=>{if(e.key===' ')hold=false});
  let acc=0;
  function addCol(){const last=cols[cols.length-1];const gap=Math.max(H*.26,H*gapF-dist/(60*s));mid=clamp(mid+(Math.random()-.5)*26*s,gap/2+10*s,H-gap/2-10*s);cols.push({t:mid-gap/2,b:mid+gap/2});
    if(Math.random()<[.03,.05,.07][lv]&&dist>300*s)blocks.push({x:W+seg,y:mid-gap/2+Math.random()*(gap-50*s),h:50*s})}
  function update(dt){if(state!=='fly')return;spd+=4*s*dt;dist+=spd*dt;vy+=(hold?-1300:1100)*s*dt;vy=clamp(vy,-420*s,420*s);y+=vy*dt;
    acc+=spd*dt;while(acc>=seg){acc-=seg;cols.shift();addCol()}blocks.forEach(b=>b.x-=spd*dt);blocks=blocks.filter(b=>b.x>-20*s);
    const px=W*.25,ci=Math.floor((px+acc)/seg),c=cols[ci];const hit=!c||y-8*s<c.t||y+8*s>c.b||blocks.some(b=>px+14*s>b.x&&px-14*s<b.x+14*s&&y+8*s>b.y&&y-8*s<b.y+b.h);
    if(hit){state='dead';if(navigator.vibrate)navigator.vibrate(150);beep(120,400,'sawtooth');const sc=Math.floor(dist/(10*s)),b=best('cave'+lv,sc);ctx.after(()=>api.end(false,'Crashed!',`Distance ${sc} · Best ${b}`),600)}}
  function draw(){g.fillStyle='#0c0a09';g.fillRect(0,0,W,H);g.fillStyle='#57534e';cols.forEach((c,i)=>{const x=i*seg-acc;g.fillRect(x,0,seg+1,c.t);g.fillRect(x,c.b,seg+1,H-c.b)});
    g.fillStyle='#a8a29e';blocks.forEach(b=>g.fillRect(b.x,b.y,14*s,b.h));
    g.save();g.translate(W*.25,y);g.rotate(clamp(vy/1500/s,-.4,.4));g.scale(-1,1);g.font=`${30*s}px system-ui`;g.textAlign='center';g.textBaseline='middle';g.fillText('🚁',0,0);g.restore();
    g.fillStyle='#fff';g.font=`800 ${16*s}px system-ui`;g.textAlign='right';g.textBaseline='top';g.fillText(Math.floor(dist/(10*s)),W-10*s,10*s);
    if(state==='ready'){g.textAlign='center';g.font=`700 ${18*s}px system-ui`;g.fillText('Hold to fly up · release to fall',W/2,H*.2)}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 49. BALLOON POP */
GAMES.push({id:'balloon',name:'Balloon Pop',icon:'🎈',tag:'a',desc:'Pop the balloons before they float away. Watch out for spiky ones!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,440)),H=Math.floor(Math.min(h-6,W*1.6));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const goal=[30,45,60][lv],CL=['#ef4444','#3b82f6','#22c55e','#facc15','#a855f7','#f97316','#ec4899'];let bl=[],score=0,lives=5,over=false,next=0,t=0,pops=[];
  const inf=()=>api.info(`Popped <b>${score}</b>/${goal} Escaped <b>${5-lives}</b>/5`);inf();
  ctx.on(cv,'pointerdown',e=>{if(over)return;const R=cv.getBoundingClientRect();const x=(e.clientX-R.left)*(W/R.width),y=(e.clientY-R.top)*(H/R.height);
    for(let k=bl.length-1;k>=0;k--){const b=bl[k];if((x-b.x)**2+((y-b.y)*.85)**2<(b.r*1.15)**2){bl.splice(k,1);pops.push({x:b.x,y:b.y,l:.3,c:b.c});
      if(b.bad){lives--;beep(120,300,'square');if(navigator.vibrate)navigator.vibrate(150)}else{score++;beep(600+rnd(400),60)}inf();check();return}}});
  function check(){if(over)return;if(score>=goal){over=true;const b=best('bal'+lv,score);ctx.after(()=>api.end(true,'Pop star!',`Popped ${score}`),300)}else if(lives<=0){over=true;ctx.after(()=>api.end(false,'Too many escaped',`Popped ${score} of ${goal}`),300)}}
  function update(dt){t+=dt;pops.forEach(p=>p.l-=dt);pops=pops.filter(p=>p.l>0);if(over)return;next-=dt;
    if(next<=0){const r=(22+Math.random()*14)*s;bl.push({x:r+Math.random()*(W-2*r),y:H+r,r,v:([70,95,125][lv]+score*1.5)*s*(.8+Math.random()*.5),c:CL[rnd(CL.length)],bad:lv>0&&Math.random()<[0,.1,.18][lv],ph:Math.random()*7});next=[.75,.55,.42][lv]*(.6+Math.random()*.8)}
    bl.forEach(b=>{b.y-=b.v*dt;b.x+=Math.sin(t*2+b.ph)*20*s*dt});bl=bl.filter(b=>{if(b.y<-b.r*2){if(!b.bad){lives--;inf();check()}return false}return true})}
  function draw(){const sk=g.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#7dd3fc');sk.addColorStop(1,'#e0f2fe');g.fillStyle=sk;g.fillRect(0,0,W,H);
    bl.forEach(b=>{g.strokeStyle='#64748b';g.lineWidth=1;g.beginPath();g.moveTo(b.x,b.y+b.r*1.15);g.quadraticCurveTo(b.x+8*s,b.y+b.r*1.8,b.x,b.y+b.r*2.4);g.stroke();
      g.fillStyle=b.bad?'#1f2937':b.c;g.beginPath();g.ellipse(b.x,b.y,b.r,b.r*1.15,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(b.x-b.r*.35,b.y-b.r*.4,b.r*.2,b.r*.32,-.4,0,7);g.fill();
      if(b.bad){g.fillStyle='#fff';g.font=`${b.r}px system-ui`;g.textAlign='center';g.textBaseline='middle';g.fillText('☠',b.x,b.y)}});
    pops.forEach(p=>{g.strokeStyle=p.c;g.lineWidth=3;for(let k=0;k<8;k++){const a=k*Math.PI/4,r1=(1-p.l/.3)*40*s;g.beginPath();g.moveTo(p.x+Math.cos(a)*r1*.5,p.y+Math.sin(a)*r1*.5);g.lineTo(p.x+Math.cos(a)*r1,p.y+Math.sin(a)*r1);g.stroke()}})}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 50. SNAKES & LADDERS */
GAMES.push({id:'snl',name:'Snakes & Ladders',icon:'🎲',tag:'b',desc:'Roll the dice, climb ladders, avoid snakes. First to 100 wins!',levels:['Easy 1 CPU','Medium 2 CPU','Hard 3 CPU'],
init(st,lv,api,ctx){
  const JUMP={4:14,9:31,20:38,28:84,40:59,51:67,63:81,71:91,17:7,54:34,62:19,64:60,87:24,93:73,95:75,99:78};
  const np=lv+2,PC=['#22d3ee','#ef4444','#facc15','#a855f7'],NM=['You','CPU 1','CPU 2','CPU 3'];let pos=Array(np).fill(0),turn=0,busy=false,done=false;
  const{w,h}=avail();const S=Math.min(w,h-130,460),u=S/10;const cv=$('canvas','',st);cv.width=cv.height=S;const g=cv.getContext('2d');
  const die=$('div','big',st,'🎲');die.style.margin='10px 0 4px';die.style.fontSize='46px';const stat=$('div','status',st,'Tap ROLL');stat.style.marginTop='0';const pad=$('div','pad',st);
  const rb=padBtn(ctx,pad,'ROLL',()=>{if(turn===0&&!busy&&!done)roll()},false,'wide');
  const xy=p=>{const i=p-1,r=Math.floor(i/10),c=r%2?9-i%10:i%10;return[c*u+u/2,S-(r*u+u/2)]};
  function draw(){for(let i=1;i<=100;i++){const[x,y]=xy(i);g.fillStyle=(Math.floor((i-1)/10)+i)%2?'#1e293b':'#334155';g.fillRect(x-u/2,y-u/2,u,u);g.fillStyle='#94a3b8';g.font=`${u*.22}px system-ui`;g.textAlign='left';g.textBaseline='top';g.fillText(i,x-u/2+2,y-u/2+2)}
    Object.entries(JUMP).forEach(([a,b])=>{const[x1,y1]=xy(+a),[x2,y2]=xy(b);if(b>a){g.strokeStyle='#d97706';g.lineWidth=u*.08;const ox=u*.15;[-ox,ox].forEach(o=>{g.beginPath();g.moveTo(x1+o,y1);g.lineTo(x2+o,y2);g.stroke()});
        for(let k=1;k<6;k++){const t=k/6;g.beginPath();g.moveTo(x1-ox+(x2-x1)*t,y1+(y2-y1)*t);g.lineTo(x1+ox+(x2-x1)*t,y1+(y2-y1)*t);g.stroke()}}
      else{g.strokeStyle='#22c55e';g.lineWidth=u*.14;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);const mx=(x1+x2)/2,my=(y1+y2)/2;g.quadraticCurveTo(mx+u,my-u*.5,mx,my);g.quadraticCurveTo(mx-u,my+u*.5,x2,y2);g.stroke();g.fillStyle='#15803d';circ(g,x1,y1,u*.16)}});
    pos.forEach((p,k)=>{const[x,y]=p?xy(p):[-u,S-u/2];g.fillStyle=PC[k];g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.arc(x+(k%2?u*.18:-u*.18),y+(k>1?u*.18:-u*.05),u*.2,0,7);g.fill();g.stroke()});
    api.info(pos.map((p,k)=>`<span style="color:${PC[k]}">●</span> ${NM[k]} <b>${p}</b>`).join(' '))}
  function roll(){busy=true;let k=0;const id=ctx.every(()=>{die.textContent='⚀⚁⚂⚃⚄⚅'[rnd(6)];if(++k>7){clearInterval(id);const d=1+rnd(6);die.textContent='⚀⚁⚂⚃⚄⚅'[d-1];move(d)}},60)}
  function move(d){const p=turn;let t=pos[p]+d;if(t>100){if(lv===0)t=100;else t=100-(t-100)}
    let steps=[];for(let q=pos[p]+1;q<=Math.min(t,100);q++)steps.push(q);if(pos[p]+d>100&&lv>0)for(let q=99;q>=t;q--)steps.push(q);
    const go=()=>{if(steps.length){pos[p]=steps.shift();beep(400+pos[p]*3,30);draw();ctx.after(go,110);return}
      if(JUMP[pos[p]]){const up=JUMP[pos[p]]>pos[p];stat.textContent=`${NM[p]} ${up?'climbed a ladder 🪜':'hit a snake 🐍'}`;beep(up?800:150,250,up?'triangle':'sawtooth');pos[p]=JUMP[pos[p]];draw()}
      else stat.textContent=`${NM[p]} rolled ${d}`;
      if(pos[p]===100){done=true;draw();ctx.after(()=>api.end(p===0,p===0?'You win!':NM[p]+' wins',p===0?'First to 100!':'So close!'),600);return}
      turn=d===6?p:(p+1)%np;if(d===6)stat.textContent+=' – rolled a 6, goes again';busy=false;if(turn!==0){busy=true;ctx.after(roll,800)}else rb.textContent='ROLL'};
    go()}
  draw();
}});

/* 51. TOWER OF HANOI */
GAMES.push({id:'hanoi',name:'Tower of Hanoi',icon:'🗼',tag:'t',desc:'Move the whole tower to the right peg. Never put a big disc on a small one.',levels:['Easy 3','Medium 5','Hard 7'],
init(st,lv,api,ctx){
  const n=[3,5,7][lv];const P=[[...Array(n).keys()].map(i=>n-i),[],[]];let sel=-1,moves=0,done=false;const opt=2**n-1;
  const box=$('div','hn',st);$('div','status',st,`Tap a peg to pick up its top disc, then tap where to drop it. Best possible: ${opt} moves`);
  const CL=['#ef4444','#f97316','#facc15','#22c55e','#22d3ee','#3b82f6','#a855f7'];
  function render(){box.innerHTML='';P.forEach((pg,k)=>{const d=$('div','peg'+(k===sel?' s':''),box);d.onclick=()=>tap(k);pg.forEach(v=>{const dc=$('div','disc',d);dc.style.width=(25+v*(70/n))+'%';dc.style.background=CL[(v-1)%7]})});
    api.info(`Moves <b>${moves}</b> Minimum <b>${opt}</b> Best <b>${best('hanoi'+lv)??'–'}</b>`)}
  function tap(k){if(done)return;if(sel<0){if(P[k].length){sel=k;render()}return}if(k===sel){sel=-1;render();return}
    const a=P[sel],b=P[k];if(!b.length||b[b.length-1]>a[a.length-1]){b.push(a.pop());moves++;beep(300+b[b.length-1]*60,60)}else{beep(140,120,'square');if(navigator.vibrate)navigator.vibrate(50)}sel=-1;render();
    if(P[2].length===n){done=true;const bb=best('hanoi'+lv,moves,true);ctx.after(()=>api.end(true,moves===opt?'Perfect solve!':'Tower moved!',`${moves} moves (minimum ${opt}) · Best ${bb}`),300)}}
  render();
}});

/* 52. PEG SOLITAIRE */
GAMES.push({id:'peg',name:'Peg Solitaire',icon:'📍',tag:'t',desc:'Jump pegs over each other to remove them. Leave as few as possible.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const valid=i=>{const r=i/7|0,c=i%7;return(r>=2&&r<=4)||(c>=2&&c<=4)};const B=Array(49).fill(0).map((_,i)=>valid(i)?1:-1);B[24]=0;
  const target=[4,2,1][lv];const{w,h}=avail();const S=Math.min(w,h-60,420);const bd=$('div','ps',st);bd.style.width=S+'px';
  const stat=$('div','status',st,lv===2?'Goal: finish with 1 peg in the centre':`Goal: finish with ${target} or fewer pegs`);let sel=-1,done=false,moves=0;
  const els=B.map((v,i)=>{const d=$('div','',bd);if(v<0)d.style.visibility='hidden';d.onclick=()=>tap(i);return d});
  const jumps=i=>{const o=[];const r=i/7|0,c=i%7;for(const[dr,dc]of[[0,1],[0,-1],[1,0],[-1,0]]){const m=(r+dr)*7+c+dc,t=(r+2*dr)*7+c+2*dc;const R=r+2*dr,C=c+2*dc;if(R>=0&&R<7&&C>=0&&C<7&&B[m]===1&&B[t]===0)o.push([m,t])}return o};
  const any=()=>B.some((v,i)=>v===1&&jumps(i).length);const left=()=>B.filter(v=>v===1).length;
  function render(){const tg=sel>=0?jumps(sel).map(x=>x[1]):[];els.forEach((d,i)=>{if(B[i]<0)return;d.className=(B[i]===1?'p':'h')+(i===sel?' s':'')+(tg.includes(i)?' t':'')});api.info(`Pegs left <b>${left()}</b> Moves <b>${moves}</b>`)}
  function tap(i){if(done)return;if(B[i]===1){sel=jumps(i).length?i:-1;render();return}if(sel>=0){const j=jumps(sel).find(x=>x[1]===i);if(j){B[sel]=0;B[j[0]]=0;B[i]=1;moves++;beep(500,50);sel=-1;render();
      if(!any()){done=true;const L=left(),win=lv===2?(L===1&&B[24]===1):L<=target;const b=best('peg'+lv,L,true);ctx.after(()=>api.end(win,win?'Brilliant!':'No more jumps',`${L} peg${L>1?'s':''} left · Best ${b}`),400)}}}}
  render();
}});

/* 53. MEMORY GRID */
GAMES.push({id:'mgrid',name:'Memory Grid',icon:'🧠',tag:'t',desc:'Remember which squares light up, then tap them all.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const n=[4,5,6][lv],rounds=[6,8,10][lv];let cnt=3,round=0,lives=3,show=true,picked=new Set(),target=new Set();
  const{w,h}=avail();const S=Math.min(w,h-60,420),cs=(S-(n-1)*6)/n;const bd=$('div','mg',st);bd.style.gridTemplateColumns=`repeat(${n},${cs}px)`;bd.style.gridAutoRows=cs+'px';
  const stat=$('div','status',st,'Watch carefully…');const els=[];for(let i=0;i<n*n;i++){const d=$('div','',bd);d.onclick=()=>tap(i);els.push(d)}
  const inf=()=>api.info(`Round <b>${round+1}</b>/${rounds} Squares <b>${cnt}</b> Lives <b>${'❤️'.repeat(lives)}</b>`);
  function next(){picked=new Set();target=new Set(shuffle([...Array(n*n).keys()]).slice(0,cnt));show=true;stat.textContent='Watch carefully…';inf();
    els.forEach((d,i)=>d.className=target.has(i)?'on':'');ctx.after(()=>{show=false;els.forEach(d=>d.className='');stat.textContent='Tap the squares that lit up'},900+cnt*150)}
  function tap(i){if(show||picked.has(i))return;picked.add(i);if(target.has(i)){els[i].className='ok';beep(500+picked.size*50,60);
      if([...target].every(t=>picked.has(t))){round++;show=true;if(round>=rounds){ctx.after(()=>api.end(true,'Photographic memory!',`All ${rounds} rounds cleared`),400);return}cnt=Math.min(n*n-2,cnt+1);stat.textContent='✅ Perfect!';ctx.after(next,700)}}
    else{els[i].className='bad';lives--;inf();beep(150,200,'square');show=true;target.forEach(t=>{if(!picked.has(t))els[t].className='on'});
      if(lives<=0){const b=best('mgrid'+lv,round,false);ctx.after(()=>api.end(false,'Out of lives',`Reached round ${round+1} · Best ${b}`),900)}else{stat.textContent='Oops! Try this round again';ctx.after(next,1200)}}}
  ctx.after(next,400);
}});

/* 54. ODD COLOR */
GAMES.push({id:'odd',name:'Odd One Out',icon:'👁️',tag:'t',desc:'Spot the square that is a slightly different shade. It gets harder fast!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const goal=[15,20,25][lv];let score=0,t=40,over=false,started=false;const{w,h}=avail();const S=Math.min(w,h-60,420);
  const bd=$('div','oc',st);bd.style.width=bd.style.height=S+'px';const stat=$('div','status',st,'Tap the odd square to start the clock');
  const inf=()=>api.info(`Score <b>${score}</b>/${goal} ⏱ <b>${Math.ceil(t)}</b>`);inf();
  function next(){const k=Math.min(2+Math.floor(score/3),8);const hue=rnd(360),sat=50+rnd(30),li=45+rnd(15);const d=Math.max([22,16,12][lv]-score*[.7,.6,.45][lv],[5,4,3][lv]);const odd=rnd(k*k);
    bd.innerHTML='';bd.style.gridTemplateColumns=`repeat(${k},1fr)`;bd.style.gridTemplateRows=`repeat(${k},1fr)`;
    for(let i=0;i<k*k;i++){const c=$('div','',bd);c.style.background=`hsl(${hue},${sat}%,${i===odd?li+d:li}%)`;c.onclick=()=>pick(i===odd)}}
  function pick(ok){if(over)return;started=true;if(ok){score++;beep(600+score*20,60);if(score>=goal){over=true;const b=best('odd'+lv,score);api.end(true,'Eagle eyes!',`Score ${score} · Best ${b}`);return}next()}
    else{t-=3;beep(150,150,'square');if(navigator.vibrate)navigator.vibrate(60)}inf()}
  ctx.loop(dt=>{if(!started||over)return;t-=dt;if(t<=0){t=0;over=true;inf();const b=best('odd'+lv,score);api.end(false,'Time’s up',`Score ${score} of ${goal} · Best ${b}`)}else inf()});
  next();
}});

/* 55. SPEED TYPING */
GAMES.push({id:'typing',name:'Speed Typing',icon:'⌨️',tag:'w',desc:'Type each word as fast as you can before time runs out.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const pool=lv===0?WORDS[4].split(' '):lv===1?WORDS[5].split(' '):WORDS[6].split(' ');const goal=[15,18,20][lv];let t=60,score=0,run=false,over=false,word='';
  const box=$('div','',st);box.style.cssText='display:flex;flex-direction:column;align-items:center;width:100%';const wd=$('div','ty',box,'');
  const inp=$('input','',box);inp.id='tyin';inp.autocomplete='off';inp.autocapitalize='off';inp.spellcheck=false;inp.placeholder='Tap here and type';$('div','status',box,`Type ${goal} words in 60 seconds`);
  const inf=()=>api.info(`Words <b>${score}</b>/${goal} ⏱ <b>${Math.ceil(t)}</b>`);inf();
  const next=()=>{word=pool[rnd(pool.length)];inp.value='';show()};
  const show=()=>{const v=inp.value.toLowerCase();let k=0;while(k<v.length&&v[k]===word[k])k++;wd.innerHTML=`<span>${word.slice(0,k)}</span>${word.slice(k)}`;inp.style.borderColor=v.length>k?'#ef4444':'#3a3a56'};
  ctx.on(inp,'input',()=>{if(over)return;run=true;show();if(inp.value.trim().toLowerCase()===word){score++;beep(700,50);inf();if(score>=goal){over=true;inp.blur();const tm=Math.round(60-t);const b=best('type'+lv,tm,true);api.end(true,'Lightning fingers!',`${goal} words in ${tm}s · Best ${b}s`)}else next()}});
  ctx.loop(dt=>{if(!run||over)return;t-=dt;if(t<=0){t=0;over=true;inp.blur();inf();api.end(false,'Time’s up',`You typed ${score} of ${goal} words`)}else inf()});
  next();ctx.after(()=>inp.focus(),300);
}});

/* 56. WORD BUILDER */
GAMES.push({id:'wbuild',name:'Word Builder',icon:'🧱',tag:'w',desc:'Make as many words as you can from the letters given.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const all=[...WORDS[4].split(' '),...WORDS[5].split(' '),...WORDS[6].split(' ')];const cnt=x=>{const o={};for(const ch of x)o[ch]=(o[ch]||0)+1;return o};
  const fits=(wd,pool)=>{const a=cnt(wd);return Object.keys(a).every(k=>(pool[k]||0)>=a[k])};
  const need=[4,6,8][lv];let base,valid;const bases=shuffle(WORDS[6].split(' '));for(const b of bases){const pc=cnt(b);const v=all.filter(x=>fits(x,pc));if(v.length>=need+1){base=b;valid=new Set(v);break}}
  if(!base){base=bases[0];valid=new Set(all.filter(x=>fits(x,cnt(base))))}const goal=Math.min(need,valid.size);
  const letters=shuffle([...base]);let picked=[],found=new Set(),done=false;const box=$('div','wb',st);box.style.cssText='display:flex;flex-direction:column;align-items:center;width:100%';
  const ans=$('div','ans',box),tiles=$('div','tiles',box),pad=$('div','pad',box),stat=$('div','status',box,'Words of 4+ letters. Tap letters, then ✔'),fl=$('div','found',box);
  const inf=()=>api.info(`Found <b>${found.size}</b>/${goal} (${valid.size} possible)`);
  function render(){ans.className='ans';ans.innerHTML='';picked.forEach(i=>$('span','',ans,letters[i]));if(!picked.length)$('span','',ans,'');
    tiles.innerHTML='';letters.forEach((L,i)=>{const b=$('button','lt2'+(picked.includes(i)?' u':''),tiles,L);b.onclick=()=>{if(!picked.includes(i)){picked.push(i);render()}}});
    fl.innerHTML='';[...found].forEach(x=>$('span','',fl,x));inf()}
  function submit(){const wd=picked.map(i=>letters[i]).join('');if(wd.length<4){stat.textContent='Need at least 4 letters';return}
    if(found.has(wd)){stat.textContent='Already found!'}else if(valid.has(wd)){found.add(wd);stat.textContent='✅ '+wd.toUpperCase();beep(720,100);
      if(found.size>=goal){done=true;render();ctx.after(()=>api.end(true,'Word master!',`Found ${found.size} words. The 6-letter word was ${base.toUpperCase()}`),500);return}}
    else{stat.textContent='Not in the word list';beep(160,120,'square')}picked=[];render()}
  padBtn(ctx,pad,'🔀',()=>{shuffle(letters);picked=[];render()});padBtn(ctx,pad,'⌫',()=>{picked.pop();render()});padBtn(ctx,pad,'✔',submit);
  padBtn(ctx,pad,'Give up',()=>{if(!done){done=true;api.end(false,'Words you missed',[...valid].filter(x=>!found.has(x)).slice(0,20).join(', ').toUpperCase())}},false,'wide').style.minWidth='90px';
  render();
}});

/* 57. FREECELL */
GAMES.push({id:'freecell',name:'FreeCell',icon:'🂮',tag:'c',desc:'Use the four free cells to sort all cards onto the foundations.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const nFree=[4,4,2][lv];const{w,h}=avail();const gap=3,cw=Math.floor((w-gap*7)/8),ch=Math.round(cw*1.4);const boxH=h-66;
  const box=$('div','sol',st);box.style.height=boxH+'px';box.style.width=(cw*8+gap*7)+'px';const pad=$('div','pad',st);
  const deck=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)deck.push({s,r});shuffle(deck);
  let S={cols:[[],[],[],[],[],[],[],[]],free:Array(nFree).fill(null),found:[[],[],[],[]]};deck.forEach((c,i)=>S.cols[i%8].push(c));
  if(lv===0)S.cols.forEach(col=>{col.sort((a,b)=>(a.r<=2)-(b.r<=2))});
  const hist=[];let moves=0,done=false;const t0=Date.now();
  const RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'],SU=['♠','♥','♦','♣'],red=c=>c.s===1||c.s===2;
  const fIdx=c=>{const f=S.found[c.s];return(f.length?f[f.length-1].r===c.r-1:c.r===1)?c.s:-1};
  const ok=(c,col)=>{const t=S.cols[col];if(!t.length)return true;const tp=t[t.length-1];return red(tp)!==red(c)&&tp.r===c.r+1};
  const seqOK=a=>a.every((c,i)=>i===0||(red(a[i-1])!==red(c)&&a[i-1].r===c.r+1));
  const maxMove=toEmpty=>(S.free.filter(x=>!x).length+1)*2**(S.cols.filter(c=>!c.length).length-(toEmpty?1:0));
  const snap=()=>hist.push(JSON.stringify(S));
  function moved(){moves++;render();if(S.found.every(f=>f.length===13)){done=true;const t=Math.floor((Date.now()-t0)/1000);const b=best('fc'+lv,t,true);ctx.after(()=>api.end(true,'Solved!',`${moves} moves · ${fmt(t)} · Best ${fmt(b)}`),400)}}
  function fromCol(i,k){const col=S.cols[i],cards=col.slice(k);if(!seqOK(cards))return buzz();const c=cards[0];
    if(cards.length===1&&fIdx(c)>=0){snap();col.pop();S.found[c.s].push(c);return moved()}
    const order=[0,1,2,3,4,5,6,7].filter(j=>j!==i).sort((a,b)=>(S.cols[a].length?0:1)-(S.cols[b].length?0:1));
    for(const j of order)if(ok(c,j)&&cards.length<=maxMove(!S.cols[j].length)){if(!S.cols[j].length&&k===0)continue;snap();col.splice(k);S.cols[j].push(...cards);return moved()}
    if(cards.length===1){const f=S.free.indexOf(null);if(f>=0){snap();S.free[f]=col.pop();return moved()}}buzz()}
  function fromFree(f){const c=S.free[f];if(fIdx(c)>=0){snap();S.free[f]=null;S.found[c.s].push(c);return moved()}
    const order=[0,1,2,3,4,5,6,7].sort((a,b)=>(S.cols[a].length?0:1)-(S.cols[b].length?0:1));for(const j of order)if(ok(c,j)){snap();S.free[f]=null;S.cols[j].push(c);return moved()}buzz()}
  const buzz=()=>{if(navigator.vibrate)navigator.vibrate(40);beep(160,60)};
  const X=i=>i*(cw+gap);
  function render(){box.innerHTML='';const slot=(x,y,t)=>{const d=$('div','slot',box,t||'');Object.assign(d.style,{left:x+'px',top:y+'px',width:cw+'px',height:ch+'px',fontSize:cw*.35+'px'});return d};
    const card=(c,x,y,fn)=>{const d=$('div','cd'+(red(c)?' red':''),box,`${RN[c.r]}${SU[c.s]}<b>${SU[c.s]}</b>`);Object.assign(d.style,{left:x+'px',top:y+'px',width:cw+'px',height:ch+'px',fontSize:Math.max(10,cw*.3)+'px'});if(fn)d.onclick=fn};
    S.free.forEach((c,f)=>{slot(X(f),0,'');if(c)card(c,X(f),0,()=>fromFree(f))});for(let i=0;i<4;i++){slot(X(4+i),0,SU[i]);const f=S.found[i];if(f.length)card(f[f.length-1],X(4+i),0)}
    const ty=ch+gap*3;S.cols.forEach((col,i)=>{slot(X(i),ty);let d=cw*.42;if(col.length>1&&ty+(col.length-1)*d+ch>boxH)d=(boxH-ty-ch)/(col.length-1);col.forEach((c,k)=>card(c,X(i),ty+k*d,()=>fromCol(i,k)))});
    api.info(`Moves <b>${moves}</b> Free cells <b>${nFree}</b>`)}
  padBtn(ctx,pad,'↶ Undo',()=>{if(hist.length&&!done){S=JSON.parse(hist.pop());moves++;render()}},false,'wide');
  padBtn(ctx,pad,'⚡ Auto',()=>{const id=ctx.every(()=>{if(done){clearInterval(id);return}for(let i=0;i<8;i++){const col=S.cols[i];if(col.length&&fIdx(col[col.length-1])>=0){fromCol(i,col.length-1);return}}
    for(let f=0;f<S.free.length;f++)if(S.free[f]&&fIdx(S.free[f])>=0){fromFree(f);return}clearInterval(id)},120)},false,'wide');
  render();
}});

/* 58. TRIPEAKS */
GAMES.push({id:'tripeaks',name:'TriPeaks',icon:'⛰️',tag:'c',desc:'Clear the three peaks by tapping cards one higher or lower than the pile.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const cw=Math.floor(w/10.6),ch=Math.round(cw*1.4);const box=$('div','sol',st);box.style.height=(ch*2.6+ch*1.6+20)+'px';box.style.width=(cw*10.6)+'px';
  const RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'],SU=['♠','♥','♦','♣'],red=c=>c.s===1||c.s===2;const wrap=lv<2;
  const deck=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)deck.push({s,r});shuffle(deck);
  const L=[];const add=(row,x)=>L.push({row,x,c:deck.pop(),gone:false,cov:[]});
  for(let p=0;p<3;p++)add(0,(p*3+1.5)*cw);for(let p=0;p<3;p++)for(let q=0;q<2;q++)add(1,(p*3+q+1)*cw);for(let k=0;k<9;k++)add(2,(k+.5)*cw);for(let j=0;j<10;j++)add(3,j*cw);
  for(let p=0;p<3;p++)L[p].cov=[3+2*p,4+2*p];for(let m=0;m<6;m++){const p=m>>1,q=m&1;L[3+m].cov=[9+p*3+q,9+p*3+q+1]}for(let k=0;k<9;k++)L[9+k].cov=[18+k,19+k];
  let stock=deck,waste=[stock.pop()],streak=0,score=0,done=false;const free=i=>!L[i].gone&&L[i].cov.every(j=>L[j].gone);
  const adj=(a,b)=>Math.abs(a.r-b.r)===1||(wrap&&Math.abs(a.r-b.r)===12);
  const pad=$('div','pad',st);
  function render(){box.innerHTML='';const card=(c,x,y,up,fn)=>{const d=$('div','cd'+(up?(red(c)?' red':''):' dn'),box,up?`${RN[c.r]}${SU[c.s]}<b>${SU[c.s]}</b>`:'');Object.assign(d.style,{left:x+'px',top:y+'px',width:cw+'px',height:ch+'px',fontSize:Math.max(10,cw*.3)+'px'});if(fn)d.onclick=fn;return d};
    L.forEach((o,i)=>{if(!o.gone)card(o.c,o.x+cw*.3,o.row*ch*.55,free(i),()=>tap(i))});const by=ch*.55*3+ch+16;
    if(stock.length)card(stock[0],cw*2,by,false,draw);else{const d=$('div','slot',box,'✕');Object.assign(d.style,{left:cw*2+'px',top:by+'px',width:cw+'px',height:ch+'px'})}
    card(waste[waste.length-1],cw*4,by,true);$('div','',box,`<span style="position:absolute;left:${cw*5.5}px;top:${by+ch/3}px;color:#9a9ab5">Stock ${stock.length} · Streak ${streak}</span>`);
    api.info(`Score <b>${score}</b> Peaks left <b>${[0,1,2].filter(p=>!L[p].gone).length}</b>`)}
  function tap(i){if(done||!free(i))return;const c=L[i].c;if(!adj(c,waste[waste.length-1])){beep(160,60);if(navigator.vibrate)navigator.vibrate(40);return}
    L[i].gone=true;waste.push(c);streak++;score+=streak*10+(i<3?100:0);beep(400+streak*40,60);render();
    if(L.every(o=>o.gone)){done=true;const b=best('tp'+lv,score);ctx.after(()=>api.end(true,'All peaks cleared!',`Score ${score} · Best ${b}`),400);return}check()}
  function draw(){if(done||!stock.length)return;waste.push(stock.pop());streak=0;beep(300,40);render();check()}
  function check(){if(stock.length)return;if(!L.some((o,i)=>free(i)&&adj(o.c,waste[waste.length-1]))){done=true;const left=L.filter(o=>!o.gone).length;ctx.after(()=>api.end(false,'No more moves',`${left} cards left · Score ${score}`),500)}}
  padBtn(ctx,pad,'Draw card',draw,false,'wide');render();
  $('div','status',st,wrap?'K and A count as neighbours':'Hard: K and A do NOT wrap');
}});

/* 59. ARCHERY */
GAMES.push({id:'archery',name:'Archery',icon:'🎯',tag:'a',desc:'Tap to stop the sight left-right, then up-down. Watch the wind!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,420)),H=Math.floor(Math.min(h-6,W*1.25));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const goal=[60,70,78][lv],sp=[1.4,2,2.7][lv];const R=150*s,cx=W/2,cy=H/2;let arrows=10,score=0,phase=0,t=0,ax=0,ay=0,hits=[],wind=0,over=false;
  const newWind=()=>{wind=lv===0?0:(Math.random()-.5)*[0,40,80][lv]*s};newWind();
  const inf=()=>api.info(`Score <b>${score}</b> Goal <b>${goal}</b> Arrows <b>${arrows}</b>${lv?` Wind <b>${wind>0?'→':'←'} ${Math.abs(Math.round(wind/s/8))}</b>`:''}`);inf();
  ctx.on(cv,'pointerdown',e=>{e.preventDefault();if(over)return;if(phase===0){phase=1;t=0}else{phase=0;shoot()}});
  function shoot(){const x=ax+wind,y=ay;const d=Math.hypot(x,y);const ring=Math.max(0,10-Math.floor(d/(R/10)));hits.push({x,y,ring});score+=ring;arrows--;beep(ring>=9?880:ring>0?500:150,120);newWind();t=Math.random()*5;inf();
    if(!arrows){over=true;const b=best('arch'+lv,score);ctx.after(()=>api.end(score>=goal,score>=goal?'Bullseye!':'Out of arrows',`Score ${score} (goal ${goal}) · Best ${b}`),600)}}
  function update(dt){t+=dt;if(phase===0)ax=Math.sin(t*sp*2)*R*1.05;else ay=Math.sin(t*sp*2.3)*R*1.05;if(lv===2){ax+=Math.sin(t*9)*2*s;ay+=Math.cos(t*7)*2*s}}
  function draw(){g.fillStyle='#14532d';g.fillRect(0,0,W,H);const C=['#fff','#fff','#111','#111','#3b82f6','#3b82f6','#ef4444','#ef4444','#facc15','#facc15'];
    for(let k=0;k<10;k++){g.fillStyle=C[k];circ(g,cx,cy,R*(10-k)/10);g.strokeStyle='#0005';g.lineWidth=1;g.beginPath();g.arc(cx,cy,R*(10-k)/10,0,7);g.stroke()}
    hits.forEach(p=>{g.fillStyle='#22d3ee';circ(g,cx+p.x,cy+p.y,4*s);g.strokeStyle='#000';g.beginPath();g.arc(cx+p.x,cy+p.y,4*s,0,7);g.stroke()});
    if(!over){g.strokeStyle='#f472b6';g.lineWidth=2.5;g.beginPath();g.moveTo(cx+ax,phase?cy+ay-20*s:0);g.lineTo(cx+ax,phase?cy+ay+20*s:H);g.stroke();if(phase){g.beginPath();g.moveTo(cx+ax-20*s,cy+ay);g.lineTo(cx+ax+20*s,cy+ay);g.stroke()}
      g.fillStyle='#fff';g.font=`700 ${15*s}px system-ui`;g.textAlign='center';g.fillText(phase?'Tap to set height & shoot':'Tap to lock left-right',W/2,H-12*s);
      if(lv){g.fillText('Wind '+(wind>0?'→':'←').repeat(1+Math.floor(Math.abs(wind)/(25*s))),W/2,22*s)}}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 60. BASKETBALL */
GAMES.push({id:'hoops',name:'Hoop Shot',icon:'🏀',tag:'a',desc:'Flick the ball up towards the hoop. Score as many baskets as you can.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,420)),H=Math.floor(Math.min(h-6,W*1.6));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const goal=[8,10,12][lv];let t=45,score=0,over=false,started=false,hx=W/2,hd=1;const hy=H*.3,RW=[62,54,48][lv]*s,BR=20*s;const GR=1500*s;
  let ball={x:W/2,y:H-70*s,vx:0,vy:0,fly:false,scored:false},sp=null;
  const inf=()=>api.info(`Baskets <b>${score}</b>/${goal} ⏱ <b>${Math.ceil(t)}</b>`);inf();
  const pt=e=>{const R=cv.getBoundingClientRect();return{x:(e.clientX-R.left)*(W/R.width),y:(e.clientY-R.top)*(H/R.height),t:performance.now()}};
  ctx.on(cv,'pointerdown',e=>{if(!ball.fly&&!over)sp=pt(e)});
  ctx.on(cv,'pointerup',e=>{if(!sp||ball.fly||over)return;const p=pt(e);const dx=p.x-sp.x,dy=p.y-sp.y;sp=null;if(dy>-20*s)return;started=true;
    const k=clamp(-dy/(H*.35),.55,1.25);ball.vy=-Math.sqrt(2*GR*(ball.y-hy+60*s))*k;ball.vx=dx*2.2;ball.fly=true;ball.scored=false;beep(300,50)});
  const reset=()=>{ball={x:W*(.3+Math.random()*.4),y:H-70*s,vx:0,vy:0,fly:false,scored:false}};
  const rims=()=>[[hx-RW/2,hy],[hx+RW/2,hy]];
  function update(dt){if(lv===2){hx+=hd*70*s*dt;if(hx>W-RW||hx<RW)hd*=-1}if(started&&!over){t-=dt;if(t<=0){t=0;over=true;inf();const b=best('hoop'+lv,score);api.end(score>=goal,score>=goal?'Slam dunk!':'Time’s up',`Baskets ${score} (goal ${goal}) · Best ${b}`);return}inf()}
    if(!ball.fly)return;const steps=4;for(let k=0;k<steps;k++){const py=ball.y;ball.vy+=GR*dt/steps;ball.x+=ball.vx*dt/steps;ball.y+=ball.vy*dt/steps;
      for(const[rx,ry]of rims()){const dx=ball.x-rx,dy=ball.y-ry,d=Math.hypot(dx,dy);if(d<BR+3*s){const nx=dx/d,ny=dy/d;ball.x=rx+nx*(BR+3*s);ball.y=ry+ny*(BR+3*s);const v=ball.vx*nx+ball.vy*ny;if(v<0){ball.vx-=1.6*v*nx;ball.vy-=1.6*v*ny;beep(200,30)}}}
      const bbx=hx+RW/2+8*s;if(ball.x+BR>bbx&&ball.x-BR<bbx+6*s&&ball.y>hy-80*s&&ball.y<hy+10*s&&ball.vx>0){ball.x=bbx-BR;ball.vx*=-.6}
      if(!ball.scored&&ball.vy>0&&py<hy&&ball.y>=hy&&Math.abs(ball.x-hx)<RW/2-BR*.4){ball.scored=true;score++;beep(880,150);inf();if(score>=goal&&!over){over=true;const b=best('hoop'+lv,score);ctx.after(()=>api.end(true,'Slam dunk!',`${goal} baskets with ${Math.ceil(t)}s left`),500)}}
      if(ball.x<BR){ball.x=BR;ball.vx=Math.abs(ball.vx)*.7}if(ball.x>W-BR){ball.x=W-BR;ball.vx=-Math.abs(ball.vx)*.7}}
    if(ball.y>H+BR*2)reset()}
  function draw(){g.fillStyle='#1e1b4b';g.fillRect(0,0,W,H);g.fillStyle='#78350f';g.fillRect(0,H-40*s,W,40*s);
    g.fillStyle='#e5e7eb';g.fillRect(hx+RW/2+8*s,hy-80*s,6*s,95*s);g.strokeStyle='#ef4444';g.lineWidth=2;g.strokeRect(hx-10*s,hy-48*s,26*s,22*s);
    const front=ball.fly&&ball.y>hy;const drawNet=()=>{g.strokeStyle='#fff9';g.lineWidth=1.5;for(let k=0;k<=5;k++){g.beginPath();g.moveTo(hx-RW/2+k*RW/5,hy);g.lineTo(hx-RW/3+k*RW/7.5,hy+34*s);g.stroke()}};
    const drawBall=()=>{g.fillStyle='#f97316';circ(g,ball.x,ball.y,BR);g.strokeStyle='#7c2d12';g.lineWidth=1.5;g.beginPath();g.arc(ball.x,ball.y,BR,0,7);g.moveTo(ball.x-BR,ball.y);g.lineTo(ball.x+BR,ball.y);g.moveTo(ball.x,ball.y-BR);g.lineTo(ball.x,ball.y+BR);g.stroke()};
    if(!front)drawBall();drawNet();g.strokeStyle='#f97316';g.lineWidth=4*s;g.beginPath();g.moveTo(hx-RW/2,hy);g.lineTo(hx+RW/2,hy);g.stroke();if(front)drawBall();
    if(!started){g.fillStyle='#fff';g.font=`700 ${17*s}px system-ui`;g.textAlign='center';g.fillText('Flick up from the ball to shoot',W/2,H*.62)}}
  ctx.loop(dt=>{update(dt);draw()});
}});
