/* ================= BATCH 5 (61–75) ================= */
(function(){const css=`
.ch{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);border-radius:8px;overflow:hidden;margin-top:6px}
.ch div{display:flex;align-items:center;justify-content:center;position:relative;line-height:1}
.ch .l{background:#eedab6}.ch .d{background:#b58863}.ch .sl{background:#f6f669!important}.ch .lm{background:#cdd26a!important}.ch .ck{background:#f87171!important}
.ch .w{color:#fff;text-shadow:0 0 2px #000,0 0 2px #000,0 1px 3px #000}.ch .b{color:#111;text-shadow:0 0 2px #fff8}
.ch .mv::after{content:'';position:absolute;width:30%;height:30%;border-radius:50%;background:#0004}
.ch .cap::after{content:'';position:absolute;inset:6%;border-radius:50%;border:4px solid #0004}
.hand2{display:flex;overflow-x:auto;gap:4px;padding:8px 4px;width:100%;max-width:500px}
.hand2 .cdi{margin:0;flex:none}
.hand2 .cdi.ok{outline:3px solid #22d3ee;transform:translateY(-6px)}
.suitp{display:flex;gap:10px;margin-top:8px}.suitp button{width:56px;height:56px;border-radius:14px;background:#fafafa;font-size:30px}
.pp{display:grid;margin-top:6px}.pp div{display:flex;align-items:center;justify-content:center}
.tq{font-size:20px;font-weight:700;text-align:center;margin:26px 10px 20px;line-height:1.35;max-width:420px}
.ta{display:flex;flex-direction:column;gap:10px;width:100%;max-width:400px}.ta button{padding:16px;border-radius:14px;background:var(--panel2);font-size:17px;font-weight:600;text-align:left}
.ta button.ok{background:#166534}.ta button.bad{background:#991b1b}
.tk{display:grid;gap:3px;margin-top:8px}.tk div{border-radius:6px;display:flex;align-items:center;justify-content:center;font-weight:800;background:#26263a}
.tk .z{background:#3b82f6}.tk .o{background:#f59e0b}.tk .g{outline:2px solid #fff6;outline-offset:-4px}.tk .x{box-shadow:inset 0 0 0 3px #ef4444}
`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();
const CRN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'],CSU=['♠','♥','♦','♣'],cRed=c=>c.s===1||c.s===2;
const cardHTML=c=>`${CRN[c.r]}${CSU[c.s]}<b>${CSU[c.s]}</b>`;
const newDeck52=()=>{const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({s,r});return shuffle(d)};

/* 61. PYRAMID */
GAMES.push({id:'pyramid',name:'Pyramid',icon:'🔺',tag:'c',desc:'Remove pairs of cards that add up to 13. Kings go alone.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const passes=[Infinity,3,1][lv];const{w,h}=avail();const cw=Math.floor(Math.min(w/7.4,(h-150)/5.6)),ch=Math.round(cw*1.4);
  const box=$('div','sol',st);box.style.width=cw*7.4+'px';box.style.height=(ch*.5*6+ch+ch*1.5)+'px';const pad=$('div','pad',st);const stat=$('div','status',st,'J=11 · Q=12 · K=13 (removes by itself)');
  const deck=newDeck52();const P=[];for(let r=0;r<7;r++)for(let k=0;k<=r;k++)P.push({r,k,c:deck.pop(),gone:false});
  const idx=(r,k)=>r*(r+1)/2+k;const free=i=>{const p=P[i];if(p.gone)return false;if(p.r===6)return true;return P[idx(p.r+1,p.k)].gone&&P[idx(p.r+1,p.k+1)].gone};
  let stock=deck,waste=[],pass=1,sel=null,done=false,score=0;
  const val=c=>c.r;
  function render(){box.innerHTML='';const card=(c,x,y,fn,on)=>{const d=$('div','cd'+(cRed(c)?' red':''),box,cardHTML(c));Object.assign(d.style,{left:x+'px',top:y+'px',width:cw+'px',height:ch+'px',fontSize:Math.max(10,cw*.3)+'px'});if(on)d.style.outline='3px solid #22d3ee';if(fn)d.onclick=fn};
    P.forEach((p,i)=>{if(p.gone)return;const x=(7.4*cw-(p.r+1)*cw*1.05)/2+p.k*cw*1.05,y=p.r*ch*.5;card(p.c,x,y,free(i)?()=>pick({t:'p',i}):null,sel&&sel.t==='p'&&sel.i===i);if(!free(i))box.lastChild.style.filter='brightness(.75)'});
    const by=ch*.5*6+ch+10;if(stock.length){const d=$('div','cd dn',box);Object.assign(d.style,{left:cw*1.5+'px',top:by+'px',width:cw+'px',height:ch+'px'});d.onclick=draw}
    else{const d=$('div','slot',box,pass<passes?'↻':'✕');Object.assign(d.style,{left:cw*1.5+'px',top:by+'px',width:cw+'px',height:ch+'px'});d.onclick=draw}
    if(waste.length)card(waste[waste.length-1],cw*3,by,()=>pick({t:'w'}),sel&&sel.t==='w');
    api.info(`Score <b>${score}</b> Pyramid <b>${P.filter(p=>!p.gone).length}</b> Stock <b>${stock.length}</b>${passes<9?` Pass <b>${pass}/${passes}</b>`:''}`)}
  const cardOf=x=>x.t==='p'?P[x.i].c:waste[waste.length-1];
  const remove=x=>{if(x.t==='p')P[x.i].gone=true;else waste.pop()};
  function pick(x){if(done)return;const c=cardOf(x);if(val(c)===13){remove(x);score+=10;sel=null;beep(700,80);after();return}
    if(!sel){sel=x;render();return}if(sel.t===x.t&&sel.i===x.i){sel=null;render();return}
    if(val(cardOf(sel))+val(c)===13){remove(sel);remove(x);score+=20;beep(700,80);sel=null;after()}else{sel=x;beep(180,60);render()}}
  function draw(){if(done)return;sel=null;if(stock.length){waste.push(stock.pop())}else if(pass<passes){stock=waste.reverse();waste=[];pass++}render();check()}
  function after(){render();if(P[0].gone){done=true;const b=best('pyr'+lv,score);ctx.after(()=>api.end(true,'Pyramid cleared!',`Score ${score} · Best ${b}`),400);return}check()}
  function check(){if(stock.length||pass<passes)return;const ex=P.map((p,i)=>free(i)?p.c:null).filter(Boolean);if(waste.length)ex.push(waste[waste.length-1]);
    const can=ex.some((a,i)=>a.r===13||ex.some((b,j)=>j!==i&&a.r+b.r===13));if(!can){done=true;ctx.after(()=>api.end(false,'No more pairs',`${P.filter(p=>!p.gone).length} cards left in the pyramid · Score ${score}`),500)}}
  padBtn(ctx,pad,'Draw card',draw,false,'wide');render();
}});

/* 62. CRAZY EIGHTS */
GAMES.push({id:'crazy8',name:'Crazy Eights',icon:'8️⃣',tag:'c',desc:'Match the suit or number to get rid of your cards. 8s are wild!',levels:['Easy 1 CPU','Medium 2 CPU','Hard 3 CPU'],
init(st,lv,api,ctx){
  const np=lv+2,NM=['You','CPU 1','CPU 2','CPU 3'];let deck=newDeck52(),H=[...Array(np)].map(()=>deck.splice(0,lv===0?7:5)),pile=[deck.pop()],suit=pile[0].s,turn=0,done=false,choosing=null;
  while(pile[0].r===8){deck.unshift(pile.pop());pile.push(deck.pop());suit=pile[0].s}
  const box=$('div','',st);box.style.cssText='display:flex;flex-direction:column;align-items:center;width:100%';const opp=$('div','status',box,'');const mid=$('div','',box);mid.style.cssText='display:flex;gap:30px;align-items:center;margin:18px 0';
  const stat=$('div','status',box,'');const hand=$('div','hand2',box);const sp=$('div','suitp',box);
  const top=()=>pile[pile.length-1];const okc=c=>c.r===8||c.s===suit||c.r===top().r;
  const drawOne=p=>{if(!deck.length){const t=pile.pop();deck=shuffle(pile);pile=[t]}if(deck.length)H[p].push(deck.pop())};
  function render(){opp.innerHTML=H.slice(1).map((x,i)=>`${NM[i+1]}: <b>${x.length}</b> 🂠`).join(' &nbsp; ');mid.innerHTML='';
    const dk=$('div','cdi dn',mid);dk.onclick=()=>{if(turn===0&&!done&&!choosing){drawOne(0);beep(300,40);const c=H[0][H[0].length-1];if(!okc(c)){stat.textContent='No match – turn passes';turn=1;render();ctx.after(cpu,700)}else{stat.textContent='You drew a playable card';render()}}};
    $('div','cdi'+(cRed(top())?' red':''),mid,cardHTML(top()));$('div','',mid,`<div style="font-size:14px;color:#9a9ab5">Suit</div><div style="font-size:34px;color:${suit===1||suit===2?'#ef4444':'#eee'}">${CSU[suit]}</div>`);
    hand.innerHTML='';H[0].sort((a,b)=>a.s-b.s||a.r-b.r).forEach((c,i)=>{const d=$('div','cdi'+(cRed(c)?' red':'')+(turn===0&&okc(c)?' ok':''),hand,cardHTML(c));d.onclick=()=>play(i)});
    sp.innerHTML='';if(choosing)CSU.forEach((x,i)=>{const b=$('button','',sp,x);if(i===1||i===2)b.style.color='#dc2626';b.onclick=()=>{suit=i;choosing=null;next()}});
    api.info(`Your cards <b>${H[0].length}</b> Deck <b>${deck.length}</b>`)}
  function play(i){if(turn!==0||done||choosing)return;const c=H[0][i];if(!okc(c)){beep(160,60);return}H[0].splice(i,1);pile.push(c);suit=c.s;beep(500,50);
    if(!H[0].length)return win(0);if(c.r===8){choosing=true;stat.textContent='Choose a suit';render();return}next()}
  function next(){turn=(turn+1)%np;render();if(turn!==0)ctx.after(cpu,700);else stat.textContent='Your turn'}
  function win(p){done=true;render();ctx.after(()=>api.end(p===0,p===0?'You win!':NM[p]+' wins',p===0?'All cards played!':'Better luck next hand'),500)}
  function cpu(){if(done)return;const p=turn,h=H[p];let opts=h.filter(okc);if(!opts.length){drawOne(p);opts=h.filter(okc)}
    if(opts.length){let c;if(lv===0)c=opts[rnd(opts.length)];else{const non8=opts.filter(x=>x.r!==8);c=non8.length?non8.sort((a,b)=>h.filter(x=>x.s===b.s).length-h.filter(x=>x.s===a.s).length)[0]:opts[0]}
      h.splice(h.indexOf(c),1);pile.push(c);suit=c.s;if(c.r===8){const cnt=[0,0,0,0];h.forEach(x=>cnt[x.s]++);suit=cnt.indexOf(Math.max(...cnt))}stat.textContent=`${NM[p]} played ${CRN[c.r]}${CSU[c.s]}${c.r===8?' → '+CSU[suit]:''}`;beep(420,50);if(!h.length)return win(p)}
    else stat.textContent=`${NM[p]} drew and passed`;next()}
  stat.textContent='Your turn – tap a highlighted card, or the deck to draw';render();
}});

/* 63. UNBLOCK */
GAMES.push({id:'unblock',name:'Unblock Car',icon:'🚗',tag:'t',desc:'Slide the cars to clear a path for the red car to exit on the right.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const N=6,EXR=2;let cars,lastCs;
  const occ=(cs,skip)=>{const o=Array(36).fill(-1);cs.forEach((c,i)=>{if(i===skip)return;for(let k=0;k<c.l;k++)o[(c.r+(c.h?0:k))*N+c.c+(c.h?k:0)]=i});return o};
  const canStep=(cs,i,d)=>{const c=cs[i],o=occ(cs,i);const nr=c.r+(c.h?0:d),nc=c.c+(c.h?d:0);for(let k=0;k<c.l;k++){const r=nr+(c.h?0:k),cc=nc+(c.h?k:0);if(r<0||r>=N||cc<0||cc>=N||o[r*N+cc]>=0)return false}return true};
  for(let tries=0;tries<400;tries++){const cs=[{r:EXR,c:4,l:2,h:true,red:true}];const want=[6,9,12][lv];let g=0;
    while(cs.length<want&&g++<500){const h=Math.random()<.5,l=Math.random()<.3?3:2,r=rnd(h?N:N-l+1),c=rnd(h?N-l+1:N);if(h&&r===EXR)continue;const o=occ(cs);let ok=true;for(let k=0;k<l;k++)if(o[(r+(h?0:k))*N+c+(h?k:0)]>=0)ok=false;if(ok)cs.push({r,c,l,h})}
    for(let k=0;k<[150,400,900][lv];k++){const i=rnd(cs.length),d=Math.random()<.5?-1:1;if(canStep(cs,i,d)){cs[i].r+=cs[i].h?0:d;cs[i].c+=cs[i].h?d:0}}
    lastCs=cs;const red=cs[0];if(red.c>1)continue;const o=occ(cs,0);let blk=0;for(let c=red.c+2;c<N;c++)if(o[EXR*N+c]>=0)blk++;if(blk<[1,2,2][lv])continue;cars=cs;break}if(!cars)cars=lastCs;
  const{w,h}=avail();const S=Math.min(w-20,h-60,420),u=S/N;const cv=$('canvas','',st);cv.width=S+16;cv.height=S;const g=cv.getContext('2d');let moves=0,done=false,drag=null;
  const CL=['#a78bfa','#22d3ee','#facc15','#4ade80','#fb923c','#f472b6','#60a5fa','#a3e635','#2dd4bf','#e879f9','#fbbf24','#94a3b8'];
  const inf=()=>api.info(`Moves <b>${moves}</b> Best <b>${best('unb'+lv)??'–'}</b>`);
  function draw(){g.fillStyle='#1d1d2b';g.fillRect(0,0,S+16,S);g.strokeStyle='#ffffff10';for(let k=1;k<N;k++){g.beginPath();g.moveTo(k*u,0);g.lineTo(k*u,S);g.stroke();g.beginPath();g.moveTo(0,k*u);g.lineTo(S,k*u);g.stroke()}
    g.fillStyle='#22c55e';g.fillRect(S,EXR*u+4,16,u-8);cars.forEach((c,i)=>{g.fillStyle=c.red?'#ef4444':CL[i%CL.length];const x=c.c*u+4,y=c.r*u+4,W2=(c.h?c.l:1)*u-8,H2=(c.h?1:c.l)*u-8;rrect(g,x,y,W2,H2,u*.18);
      g.fillStyle='#0003';if(c.h){g.fillRect(x+W2*.2,y+4,W2*.15,H2-8);g.fillRect(x+W2*.65,y+4,W2*.15,H2-8)}else{g.fillRect(x+4,y+H2*.2,W2-8,H2*.15);g.fillRect(x+4,y+H2*.65,W2-8,H2*.15)}});inf()}
  const pt=e=>{const R=cv.getBoundingClientRect();return[(e.clientX-R.left)*((S+16)/R.width),(e.clientY-R.top)*(S/R.height)]};
  ctx.on(cv,'pointerdown',e=>{if(done)return;const[x,y]=pt(e);const o=occ(cars);const i=o[Math.floor(y/u)*N+Math.floor(x/u)];if(i>=0)drag={i,x,y,moved:false}});
  ctx.on(cv,'pointermove',e=>{if(!drag)return;const[x,y]=pt(e);const c=cars[drag.i];const d=c.h?x-drag.x:y-drag.y;if(Math.abs(d)>u*.5){const s=Math.sign(d);if(canStep(cars,drag.i,s)){c.r+=c.h?0:s;c.c+=c.h?s:0;drag.moved=true;beep(300,20)}if(c.h)drag.x+=s*u;else drag.y+=s*u;draw()}});
  ctx.on(cv,'pointerup',()=>{if(drag&&drag.moved){moves++;draw();const red=cars[0];if(red.c===4){done=true;const b=best('unb'+lv,moves,true);beep(880,200);ctx.after(()=>api.end(true,'You’re free!',`${moves} moves · Best ${b}`,[['New puzzle',()=>start(curG,curL)]]),300)}}drag=null});
  $('div','status',st,'Drag cars along their direction');draw();
}});

/* 64. PIPE CONNECT */
GAMES.push({id:'pipes',name:'Pipe Connect',icon:'🚰',tag:'t',desc:'Tap pipes to rotate them until water reaches every tile.',levels:['Easy 5×5','Medium 7×7','Hard 9×9'],
init(st,lv,api,ctx){
  const n=[5,7,9][lv];const T=Array(n*n).fill(0);const src=(n>>1)*n+(n>>1);const D=[[0,-1,1,4],[1,0,2,8],[0,1,4,1],[-1,0,8,2]];
  {const seen=new Set([src]),fr=[src];while(fr.length){const i=fr.splice(rnd(fr.length),1)[0];const x=i%n,y=i/n|0;const opts=D.filter(([dx,dy])=>{const X=x+dx,Y=y+dy;return X>=0&&Y>=0&&X<n&&Y<n&&!seen.has(Y*n+X)});
    if(!opts.length)continue;fr.push(i);const[dx,dy,b,ob]=opts[rnd(opts.length)];const j=(y+dy)*n+x+dx;T[i]|=b;T[j]|=ob;seen.add(j);fr.push(j)}}
  const rot=v=>((v<<1)&15)|(v>>3);const R=T.map(v=>{let k=rnd(4),x=v;while(k--)x=rot(x);return x});let moves=0,done=false;
  const{w,h}=avail();const S=Math.min(w,h-50,460),u=S/n;const cv=$('canvas','',st);cv.width=cv.height=S;const g=cv.getContext('2d');
  function lit(){const L=new Set([src]),q=[src];while(q.length){const i=q.pop(),x=i%n,y=i/n|0;D.forEach(([dx,dy,b,ob])=>{const X=x+dx,Y=y+dy,j=Y*n+X;if(X>=0&&Y>=0&&X<n&&Y<n&&(R[i]&b)&&(R[j]&ob)&&!L.has(j)){L.add(j);q.push(j)}})}return L}
  function draw(){const L=lit();g.fillStyle='#1d1d2b';g.fillRect(0,0,S,S);for(let i=0;i<n*n;i++){const x=(i%n)*u,y=(i/n|0)*u,cx=x+u/2,cy=y+u/2;g.fillStyle='#26263a';g.fillRect(x+1,y+1,u-2,u-2);
      g.strokeStyle=L.has(i)?'#22d3ee':'#64748b';g.lineWidth=u*.22;g.lineCap='round';g.beginPath();D.forEach(([dx,dy,b])=>{if(R[i]&b){g.moveTo(cx,cy);g.lineTo(cx+dx*u/2,cy+dy*u/2)}});g.stroke();
      if(i===src){g.fillStyle='#0ea5e9';circ(g,cx,cy,u*.28)}else if([1,2,4,8].includes(R[i])){g.fillStyle=L.has(i)?'#22d3ee':'#64748b';circ(g,cx,cy,u*.2)}}
    api.info(`Connected <b>${L.size}</b>/${n*n} Taps <b>${moves}</b>`);return L.size}
  ctx.on(cv,'pointerdown',e=>{if(done)return;const Rc=cv.getBoundingClientRect();const c=Math.floor((e.clientX-Rc.left)*(S/Rc.width)/u),r=Math.floor((e.clientY-Rc.top)*(S/Rc.height)/u);const i=r*n+c;if(i<0||i>=n*n)return;
    R[i]=rot(R[i]);moves++;beep(400,25);if(draw()===n*n){done=true;const b=best('pipe'+lv,moves,true);beep(880,200);ctx.after(()=>api.end(true,'Water flowing!',`${moves} taps · Best ${b}`,[['New puzzle',()=>start(curG,curL)]]),400)}});
  draw();
}});

/* 65. LIGHT CYCLES */
GAMES.push({id:'cycles',name:'Light Cycles',icon:'🏍️',tag:'a',desc:'Tron-style: steer your bike and make the others crash into a trail.',levels:['Easy 1 rival','Medium 2 rivals','Hard 3 rivals'],
init(st,lv,api,ctx){
  const C=30,R=40;const{w,h}=avail();const u=Math.floor(Math.min(w/C,(h-76)/R));const cv=$('canvas','',st);cv.width=C*u;cv.height=R*u;const g=cv.getContext('2d');const pad=$('div','pad',st);
  const grid=new Uint8Array(C*R);const DIRS={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]};const COL=['#22d3ee','#f87171','#facc15','#a78bfa'];
  const bikes=[{x:C>>1,y:R-5,d:'U',alive:true}];const starts=[{x:C>>1,y:4,d:'D'},{x:4,y:R>>1,d:'R'},{x:C-5,y:R>>1,d:'L'}];for(let k=0;k<lv+1;k++)bikes.push({...starts[k],alive:true});
  bikes.forEach((b,i)=>grid[b.y*C+b.x]=i+1);let want=null,started=false,over=false,acc=0;const spd=[.11,.09,.075][lv];
  const free=(x,y)=>x>=0&&y>=0&&x<C&&y<R&&!grid[y*C+x];
  const space=(x,y,lim)=>{if(!free(x,y))return 0;const seen=new Set([y*C+x]),q=[[x,y]];while(q.length&&seen.size<lim){const[a,b]=q.shift();for(const[dx,dy]of Object.values(DIRS)){const X=a+dx,Y=b+dy,k=Y*C+X;if(free(X,Y)&&!seen.has(k)){seen.add(k);q.push([X,Y])}}}return seen.size};
  const back={U:'D',D:'U',L:'R',R:'L'};
  function ai(b,i){const opts=Object.keys(DIRS).filter(k=>k!==back[b.d]);let best_=b.d,bv=-1;for(const k of opts){const[dx,dy]=DIRS[k];const X=b.x+dx,Y=b.y+dy;let v=lv===0?(free(X,Y)?10+Math.random()*5:0):space(X,Y,lv===1?60:250);
      if(k===b.d)v+=lv===0?3:1.5;if(lv===2&&v>0){const p=bikes[0];v+=-(Math.abs(X-p.x)+Math.abs(Y-p.y))*.15}if(v>bv){bv=v;best_=k}}b.d=best_}
  function tick(){if(want&&want!==back[bikes[0].d])bikes[0].d=want;want=null;bikes.forEach((b,i)=>{if(b.alive&&i>0)ai(b,i)});
    const nxt=bikes.map(b=>b.alive?[b.x+DIRS[b.d][0],b.y+DIRS[b.d][1]]:null);
    bikes.forEach((b,i)=>{if(!b.alive)return;const[x,y]=nxt[i];const clash=nxt.some((n,j)=>j!==i&&n&&n[0]===x&&n[1]===y);if(!free(x,y)||clash){b.alive=false;beep(i?600:120,200,'square')}});
    bikes.forEach((b,i)=>{if(b.alive){[b.x,b.y]=nxt[i];grid[b.y*C+b.x]=i+1}});
    if(!bikes[0].alive){over=true;ctx.after(()=>api.end(false,'You crashed!','Rivals left: '+bikes.slice(1).filter(b=>b.alive).length),500)}
    else if(bikes.slice(1).every(b=>!b.alive)){over=true;const wins=(store('cyc'+lv)||0)+1;store('cyc'+lv,wins);ctx.after(()=>api.end(true,'Last bike standing!','Total wins: '+wins),500)}}
  function draw(){g.fillStyle='#05050d';g.fillRect(0,0,C*u,R*u);g.strokeStyle='#ffffff08';for(let x=0;x<=C;x+=5){g.beginPath();g.moveTo(x*u,0);g.lineTo(x*u,R*u);g.stroke()}for(let y=0;y<=R;y+=5){g.beginPath();g.moveTo(0,y*u);g.lineTo(C*u,y*u);g.stroke()}
    for(let i=0;i<C*R;i++)if(grid[i]){g.fillStyle=COL[grid[i]-1]+(bikes[grid[i]-1].alive?'':'55');g.fillRect((i%C)*u,(i/C|0)*u,u,u)}
    bikes.forEach((b,i)=>{if(b.alive){g.fillStyle='#fff';g.fillRect(b.x*u,b.y*u,u,u)}});
    if(!started){g.fillStyle='#fff';g.font=`700 ${u*1.4}px system-ui`;g.textAlign='center';g.fillText('Swipe or tap an arrow to start',C*u/2,R*u*.6)}
    api.info(bikes.map((b,i)=>`<span style="color:${COL[i]}">●</span>${i?'':'You'}${b.alive?'':'✕'}`).join(' '))}
  const turn=k=>{started=true;want=k};['L','U','D','R'].forEach(k=>padBtn(ctx,pad,{L:'◀',U:'▲',D:'▼',R:'▶'}[k],()=>turn(k)));swipe(ctx,cv,d=>{if(d!=='tap')turn(d)},14);
  ctx.on(window,'keydown',e=>{const k=KEYS[e.key];if(k){e.preventDefault();turn(k)}});
  ctx.loop(dt=>{if(started&&!over){acc+=dt;while(acc>spd&&!over){acc-=spd;tick()}}draw()});
}});

/* 66. MOON LANDER */
GAMES.push({id:'lander',name:'Moon Lander',icon:'🚀',tag:'a',desc:'Fire thrusters to land gently on the green pad before fuel runs out.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,440)),H=Math.floor(Math.min(h-80,W*1.3));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;const pad=$('div','pad',st);
  const GR=[30,40,50][lv]*s,TH=[95,95,100][lv]*s;let fuel=[100,75,55][lv],x=W*.2,y=40*s,vx=[20,35,50][lv]*s,vy=0,a=0,thr=false,left=false,right=false,over=false;
  const pw=[90,65,45][lv]*s,px=W*(.5+Math.random()*.35)-pw/2;const terr=[];for(let k=0;k<=40;k++){const tx=k*W/40;const flat=tx>=px&&tx<=px+pw;terr.push([tx,flat?H-50*s:H-(30+Math.random()*90)*s])}
  terr.forEach(p=>{if(p[0]>=px-W/40&&p[0]<=px+pw+W/40&&!(p[0]>=px&&p[0]<=px+pw))p[1]=Math.max(p[1],H-50*s-20*s)});
  const gy=X=>{const k=Math.min(39,Math.floor(X/(W/40)));const[a1,b1]=terr[k],[a2,b2]=terr[k+1];return b1+(b2-b1)*(X-a1)/(a2-a1)};
  const inf=()=>api.info(`Fuel <b>${Math.max(0,Math.round(fuel))}</b> Speed <b>${Math.round(Math.hypot(vx,vy)/s)}</b>`);
  const hold=(lab,set)=>{const b=$('button','',pad,lab);ctx.on(b,'pointerdown',e=>{e.preventDefault();set(true)});['pointerup','pointerleave','pointercancel'].forEach(v=>ctx.on(b,v,()=>set(false)));return b};
  hold('⟲',v=>left=v);hold('🔥 Thrust',v=>thr=v).style.minWidth='140px';hold('⟳',v=>right=v);
  ctx.on(window,'keydown',e=>{if(e.key==='ArrowUp'||e.key===' ')thr=true;if(e.key==='ArrowLeft')left=true;if(e.key==='ArrowRight')right=true});ctx.on(window,'keyup',e=>{if(e.key==='ArrowUp'||e.key===' ')thr=false;if(e.key==='ArrowLeft')left=false;if(e.key==='ArrowRight')right=false});
  function update(dt){if(over)return;if(left)a-=2*dt;if(right)a+=2*dt;a=clamp(a,-1.4,1.4);const on=thr&&fuel>0;if(on){vx+=Math.sin(a)*TH*dt;vy-=Math.cos(a)*TH*dt;fuel-=12*dt}vy+=GR*dt;x+=vx*dt;y+=vy*dt;
    if(x<0||x>W){x=clamp(x,0,W);vx*=-.3}inf();
    if(y+12*s>=gy(x)){over=true;const onPad=x-10*s>=px&&x+10*s<=px+pw;const soft=vy<[45,40,35][lv]*s&&Math.abs(vx)<[30,25,20][lv]*s&&Math.abs(a)<.3;y=gy(x)-12*s;
      if(onPad&&soft){const sc=Math.round(fuel*10+(1-Math.abs(a))*100);const b=best('land'+lv,sc);beep(880,300);ctx.after(()=>api.end(true,'The Eagle has landed!',`Score ${sc} · Best ${b}`),500)}
      else{beep(90,600,'sawtooth');if(navigator.vibrate)navigator.vibrate(300);ctx.after(()=>api.end(false,'Crash!',!onPad?'You missed the landing pad.':'Too fast or tilted – land slowly and upright.'),700)}}}
  function draw(){g.fillStyle='#020617';g.fillRect(0,0,W,H);g.fillStyle='#fff';for(let k=0;k<40;k++)g.fillRect((k*97)%W,(k*53)%(H*.6),1.5,1.5);
    g.fillStyle='#475569';g.beginPath();g.moveTo(0,H);terr.forEach(([a1,b1])=>g.lineTo(a1,b1));g.lineTo(W,H);g.fill();g.fillStyle='#22c55e';g.fillRect(px,H-50*s-3*s,pw,4*s);
    g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#e5e7eb';g.beginPath();g.moveTo(0,-14*s);g.lineTo(10*s,6*s);g.lineTo(-10*s,6*s);g.fill();g.strokeStyle='#e5e7eb';g.lineWidth=2;g.beginPath();g.moveTo(-8*s,6*s);g.lineTo(-12*s,12*s);g.moveTo(8*s,6*s);g.lineTo(12*s,12*s);g.stroke();
    if(thr&&fuel>0&&!over){g.fillStyle='#fb923c';g.beginPath();g.moveTo(-5*s,7*s);g.lineTo(5*s,7*s);g.lineTo(0,(16+Math.random()*10)*s);g.fill()}g.restore();
    const ok=vy<[45,40,35][lv]*s&&Math.abs(vx)<[30,25,20][lv]*s;g.fillStyle=ok?'#4ade80':'#f87171';g.font=`700 ${13*s}px system-ui`;g.textAlign='left';g.fillText(ok?'Speed OK':'Too fast',8*s,18*s)}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 67. CATCH */
GAMES.push({id:'catch',name:'Fruit Catcher',icon:'🧺',tag:'a',desc:'Drag the basket to catch falling fruit. Dodge the bombs!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,440)),H=Math.floor(Math.min(h-6,W*1.6));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const goal=[30,40,50][lv];const F=['🍎','🍊','🍌','🍇','🍓','🍒','🍑'];let bx=W/2,items=[],score=0,lives=3,next=0,over=false,t=0;
  const inf=()=>api.info(`Caught <b>${score}</b>/${goal} Lives <b>${'❤️'.repeat(lives)}</b>`);inf();
  const mv=e=>{const R=cv.getBoundingClientRect();bx=clamp((e.clientX-R.left)*(W/R.width),40*s,W-40*s)};ctx.on(cv,'pointerdown',mv);ctx.on(cv,'pointermove',mv);
  ctx.on(window,'keydown',e=>{if(e.key==='ArrowLeft')bx=clamp(bx-30*s,40*s,W-40*s);if(e.key==='ArrowRight')bx=clamp(bx+30*s,40*s,W-40*s)});
  function update(dt){if(over)return;t+=dt;next-=dt;if(next<=0){const bomb=Math.random()<[.15,.22,.3][lv];items.push({x:20*s+Math.random()*(W-40*s),y:-20*s,v:([160,200,240][lv]+score*4)*s,e:bomb?'💣':F[rnd(F.length)],bomb});next=[.8,.6,.45][lv]*(.6+Math.random()*.8)}
    items.forEach(it=>it.y+=it.v*dt);items=items.filter(it=>{if(it.y>H-60*s&&it.y<H-30*s&&Math.abs(it.x-bx)<42*s){if(it.bomb){lives--;beep(110,400,'sawtooth');if(navigator.vibrate)navigator.vibrate(200)}else{score++;beep(700,50)}inf();return false}
      if(it.y>H+20*s){if(!it.bomb&&lv===2){lives--;inf()}return false}return true});
    if(score>=goal){over=true;const b=best('catch'+lv,score);ctx.after(()=>api.end(true,'Basket full!',`Caught ${score}`),300)}else if(lives<=0){over=true;const b=best('catch'+lv,score);ctx.after(()=>api.end(false,'Game Over',`Caught ${score} of ${goal}`),300)}}
  function draw(){const sk=g.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#38bdf8');sk.addColorStop(1,'#bbf7d0');g.fillStyle=sk;g.fillRect(0,0,W,H);g.fillStyle='#65a30d';g.fillRect(0,H-24*s,W,24*s);
    g.font=`${34*s}px system-ui`;g.textAlign='center';g.textBaseline='middle';items.forEach(it=>g.fillText(it.e,it.x,it.y));g.font=`${60*s}px system-ui`;g.fillText('🧺',bx,H-48*s);
    if(lv===2){g.fillStyle='#0008';g.font=`600 ${12*s}px system-ui`;g.fillText('Hard: missed fruit costs a life',W/2,14*s)}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 68. LANE RUNNER */
GAMES.push({id:'lanes',name:'Lane Runner',icon:'🏃',tag:'a',desc:'Swipe left and right to dodge barriers and grab coins.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,420)),H=Math.floor(Math.min(h-6,W*1.6));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const LW=W/3;let lane=1,px=LW*1.5,rows=[],dist=0,coins=0,spd=[300,360,420][lv]*s,over=false,started=false,next=0;
  const bs=best('lane'+lv)||0;const inf=()=>api.info(`Distance <b>${Math.floor(dist/(20*s))}</b> Coins <b>${coins}</b> Best <b>${bs}</b>`);inf();
  const mv=d=>{started=true;if(d==='L')lane=Math.max(0,lane-1);if(d==='R')lane=Math.min(2,lane+1)};swipe(ctx,cv,d=>{if(d==='L'||d==='R')mv(d);else if(d==='tap')started=true},14);
  ctx.on(window,'keydown',e=>{const k=KEYS[e.key];if(k)mv(k)});
  function update(dt){if(!started||over)return;spd+=[6,9,12][lv]*s*dt;dist+=spd*dt;px+=(LW*(lane+.5)-px)*Math.min(1,dt*14);next-=spd*dt;
    if(next<=0){const nb=Math.random()<[.25,.4,.55][lv]?2:1;const bl=shuffle([0,1,2]).slice(0,nb);rows.push({y:-40*s,bl,coin:[0,1,2].find(k=>!bl.includes(k))});next=[300,250,210][lv]*s*(0.8+Math.random()*.5)}
    rows.forEach(r=>r.y+=spd*dt);const py=H-90*s;for(const r of rows){if(r.y>py-30*s&&r.y<py+20*s){const pl=Math.floor(px/LW);if(r.bl.includes(pl)&&Math.abs(px-LW*(pl+.5))<LW*.4){over=true;beep(110,500,'sawtooth');if(navigator.vibrate)navigator.vibrate(200);
        const sc=Math.floor(dist/(20*s))+coins*5,b=best('lane'+lv,sc);ctx.after(()=>api.end(false,'Bonk!',`Score ${sc} (distance + coins×5) · Best ${b}`),500);return}if(r.coin===pl&&!r.got){r.got=true;coins++;beep(900,50)}}}
    rows=rows.filter(r=>r.y<H+40*s);inf()}
  function draw(){g.fillStyle='#334155';g.fillRect(0,0,W,H);g.strokeStyle='#fff6';g.lineWidth=3;g.setLineDash([20*s,20*s]);g.lineDashOffset=-dist;for(let k=1;k<3;k++){g.beginPath();g.moveTo(k*LW,0);g.lineTo(k*LW,H);g.stroke()}g.setLineDash([]);
    g.textAlign='center';g.textBaseline='middle';rows.forEach(r=>{r.bl.forEach(k=>{g.fillStyle='#f97316';g.fillRect(k*LW+10*s,r.y-14*s,LW-20*s,28*s);g.fillStyle='#fff';for(let q=0;q<4;q++)g.fillRect(k*LW+10*s+q*(LW-20*s)/4+4*s,r.y-14*s,(LW-20*s)/8,28*s)});
      if(r.coin!=null&&!r.got){g.font=`${26*s}px system-ui`;g.fillText('🪙',LW*(r.coin+.5),r.y)}});
    g.font=`${44*s}px system-ui`;g.fillText('🏃',px,H-90*s);if(!started){g.fillStyle='#fff';g.font=`700 ${17*s}px system-ui`;g.fillText('Swipe left / right to start',W/2,H*.35)}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 69. MINI GOLF */
const GOLF=[[{b:[.5,1.3],h:[.5,.25],p:2,w:[]},{b:[.2,1.3],h:[.8,.25],p:3,w:[[0,.7,.65,.06]]},{b:[.5,1.35],h:[.5,.2],p:3,w:[[.3,.75,.4,.08],[.2,.45,.2,.06],[.6,.45,.2,.06]]}],
  [{b:[.15,1.35],h:[.85,.2],p:3,w:[[0,1,.7,.05],[.3,.6,.7,.05]]},{b:[.5,1.35],h:[.5,.2],p:3,w:[[0,.9,.42,.05],[.58,.9,.42,.05],[.25,.55,.5,.05]]},{b:[.85,1.35],h:[.15,.2],p:4,w:[[.3,1.05,.7,.05],[0,.75,.7,.05],[.3,.45,.7,.05]]}],
  [{b:[.5,1.38],h:[.5,.15],p:3,w:[[0,1.1,.44,.05],[.56,1.1,.44,.05],[.15,.8,.7,.05],[0,.5,.44,.05],[.56,.5,.44,.05]]},{b:[.1,1.38],h:[.9,.15],p:4,w:[[0,1.15,.8,.04],[.2,.9,.8,.04],[0,.65,.8,.04],[.2,.4,.8,.04]]},{b:[.5,1.38],h:[.5,.12],p:4,w:[[.1,1.1,.35,.05],[.55,1.1,.35,.05],[.45,.85,.1,.3],[.15,.6,.3,.05],[.55,.6,.3,.05],[.3,.35,.4,.05]],m:1}]];
GAMES.push({id:'golf',name:'Mini Golf',icon:'⛳',tag:'a',desc:'Drag back from the ball and let go to putt. Sink it in as few shots as you can.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,420)),H=Math.floor(Math.min(h-6,W*1.5));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const sx=W,sy=H/1.5;
  const holes=GOLF[lv];let hi=0,strokes=0,total=0,ball,vel,aim=null,sunk=false,over=false,t=0;const BR=W*.022,HR=W*.04;
  const load=()=>{const H0=holes[hi];ball={x:H0.b[0]*sx,y:H0.b[1]*sy};vel={x:0,y:0};strokes=0;sunk=false};load();
  const par=holes.reduce((a,b)=>a+b.p,0);const inf=()=>api.info(`Hole <b>${hi+1}</b>/3 Par <b>${holes[hi].p}</b> Shots <b>${strokes}</b> Total <b>${total+strokes}</b>`);inf();
  const walls=()=>{const ws=holes[hi].w.map(([x,y,ww,hh])=>({x:x*sx,y:y*sy,w:ww*sx,h:hh*sy}));if(holes[hi].m){const off=Math.sin(t*1.5)*.25*sx;ws[2]={...ws[2],x:ws[2].x+off}}return ws};
  const pt=e=>{const R=cv.getBoundingClientRect();return{x:(e.clientX-R.left)*(W/R.width),y:(e.clientY-R.top)*(H/R.height)}};
  ctx.on(cv,'pointerdown',e=>{if(over||sunk||Math.hypot(vel.x,vel.y)>2)return;aim=pt(e)});ctx.on(cv,'pointermove',e=>{if(aim)aim.cur=pt(e)});
  ctx.on(cv,'pointerup',e=>{if(!aim)return;const p=pt(e);const dx=aim.x-p.x,dy=aim.y-p.y;aim=null;const L=Math.hypot(dx,dy);if(L<8)return;const pw=Math.min(L,W*.45)*4.2;vel={x:dx/L*pw,y:dy/L*pw};strokes++;beep(300,40);inf()});
  function update(dt){t+=dt;if(over)return;const steps=6;for(let k=0;k<steps;k++){ball.x+=vel.x*dt/steps;ball.y+=vel.y*dt/steps;
      if(ball.x<BR){ball.x=BR;vel.x=Math.abs(vel.x)*.8}if(ball.x>W-BR){ball.x=W-BR;vel.x=-Math.abs(vel.x)*.8}if(ball.y<BR){ball.y=BR;vel.y=Math.abs(vel.y)*.8}if(ball.y>H-BR){ball.y=H-BR;vel.y=-Math.abs(vel.y)*.8}
      for(const r of walls()){const cx=clamp(ball.x,r.x,r.x+r.w),cy=clamp(ball.y,r.y,r.y+r.h),dx=ball.x-cx,dy=ball.y-cy,d=Math.hypot(dx,dy);if(d<BR){const nx=d?dx/d:0,ny=d?dy/d:-1;ball.x=cx+nx*BR;ball.y=cy+ny*BR;const v=vel.x*nx+vel.y*ny;if(v<0){vel.x-=1.8*v*nx;vel.y-=1.8*v*ny;beep(250,20)}}}}
    const f=Math.pow(.35,dt);vel.x*=f;vel.y*=f;if(Math.hypot(vel.x,vel.y)<6){vel.x=vel.y=0}
    const hx=holes[hi].h[0]*sx,hy=holes[hi].h[1]*sy;const dh=Math.hypot(ball.x-hx,ball.y-hy);if(!sunk&&dh<HR&&Math.hypot(vel.x,vel.y)<W*1.1){sunk=true;vel={x:0,y:0};ball.x=hx;ball.y=hy;beep(880,200);total+=strokes;
      const msg=strokes===1?'Hole in one!':strokes<holes[hi].p?'Birdie!':strokes===holes[hi].p?'Par':'Bogey';
      ctx.after(()=>{if(hi<2){hi++;load();inf()}else{over=true;const b=best('golf'+lv,total,true);api.end(total<=par+2,total<=par?'Under par!':total<=par+2?'Nice round!':'Round complete',`${total} shots (par ${par}) · Best ${b}`)}},900);api.info(`<b>${msg}</b> ${strokes} shot${strokes>1?'s':''}`)}}
  function draw(){g.fillStyle='#166534';g.fillRect(0,0,W,H);g.fillStyle='#15803d';for(let y=0;y<H;y+=30)g.fillRect(0,y,W,15);
    g.fillStyle='#78350f';walls().forEach(r=>{g.fillRect(r.x,r.y,r.w,r.h)});const hx=holes[hi].h[0]*sx,hy=holes[hi].h[1]*sy;g.fillStyle='#000';circ(g,hx,hy,HR);
    g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(hx,hy);g.lineTo(hx,hy-HR*3);g.stroke();g.fillStyle='#ef4444';g.beginPath();g.moveTo(hx,hy-HR*3);g.lineTo(hx+HR*1.6,hy-HR*2.5);g.lineTo(hx,hy-HR*2);g.fill();
    if(!sunk){g.fillStyle='#fff';circ(g,ball.x,ball.y,BR)}
    if(aim&&aim.cur){const dx=aim.x-aim.cur.x,dy=aim.y-aim.cur.y,L=Math.min(Math.hypot(dx,dy),W*.45);if(L>8){const a=Math.atan2(dy,dx);g.strokeStyle=`hsl(${120-L/(W*.45)*120},90%,60%)`;g.lineWidth=4;g.setLineDash([6,6]);g.beginPath();g.moveTo(ball.x,ball.y);g.lineTo(ball.x+Math.cos(a)*L,ball.y+Math.sin(a)*L);g.stroke();g.setLineDash([])}}
    if(strokes===0&&!aim){g.fillStyle='#fff';g.font=`600 ${W*.038}px system-ui`;g.textAlign='center';g.fillText('Drag back from anywhere, release to putt',W/2,H-10)}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 70. PENALTY KICK */
GAMES.push({id:'penalty',name:'Penalty Kick',icon:'⚽',tag:'a',desc:'Swipe to shoot past the goalkeeper. Score enough out of 10!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,420)),H=Math.floor(Math.min(h-6,W*1.5));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/400;
  const goal=[5,6,7][lv],read=[.25,.45,.65][lv],kSp=[260,340,420][lv]*s;const GX=W*.1,GW=W*.8,GY=H*.16,GH=H*.2;let shots=0,goals=0,state='aim',ball,kp={x:W/2,tx:W/2,ty:0,y:0},sp=null,tgt=null,res='',tt=0;
  const reset=()=>{ball={x:W/2,y:H*.82,r:16*s};kp={x:W/2,tx:W/2,y:0,ty:0};state='aim';res=''};reset();
  const inf=()=>api.info(`Goals <b>${goals}</b>/${shots} · need ${goal} of 10`);inf();
  const pt=e=>{const R=cv.getBoundingClientRect();return{x:(e.clientX-R.left)*(W/R.width),y:(e.clientY-R.top)*(H/R.height)}};
  ctx.on(cv,'pointerdown',e=>{if(state==='aim')sp=pt(e)});
  ctx.on(cv,'pointerup',e=>{if(!sp||state!=='aim')return;const p=pt(e);const dx=p.x-sp.x,dy=p.y-sp.y;sp=null;if(dy>-30*s)return;
    const k=(GY+GH*.5-ball.y)/dy;tgt={x:ball.x+dx*k,y:clamp(ball.y+dy*k*1.0,GY-30*s,GY+GH)};tgt.y=clamp(GY+GH-(-dy-40*s)/(H*.5)*GH,GY-20*s,GY+GH-8*s);
    state='fly';tt=0;beep(220,60);const guess=Math.random()<read?tgt.x:GX+Math.random()*GW;kp.tx=clamp(guess,GX+20*s,GX+GW-20*s);kp.ty=Math.random()<.5?0:-GH*.4;ball.sx=ball.x;ball.sy=ball.y});
  function update(dt){if(state==='fly'){tt+=dt/.55;const e=Math.min(1,tt);ball.x=ball.sx+(tgt.x-ball.sx)*e;ball.y=ball.sy+(tgt.y-ball.sy)*e;ball.r=16*s*(1-.45*e);
      const m=kSp*dt;kp.x+=clamp(kp.tx-kp.x,-m,m);kp.y+=clamp(kp.ty-kp.y,-m,m);
      if(e>=1){const inGoal=tgt.x>GX+6*s&&tgt.x<GX+GW-6*s&&tgt.y>GY+4*s;const saved=Math.abs(tgt.x-kp.x)<46*s&&tgt.y>GY+GH+kp.y-70*s;shots++;
        if(!inGoal){res='Missed!';beep(150,200)}else if(saved){res='Saved!';beep(160,300,'square')}else{res='GOAL!';goals++;beep(880,300)}inf();state='done';
        ctx.after(()=>{if(goals>=goal){api.end(true,'Champion!',`${goals} goals from ${shots} shots`);return}if(shots>=10||goals+(10-shots)<goal){const b=best('pen'+lv,goals);api.end(false,'Full time',`${goals} goals (needed ${goal}) · Best ${b}`);return}reset()},1100)}}}
  function draw(){g.fillStyle='#15803d';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=40*s){g.fillStyle='#16a34a';g.fillRect(0,y,W,20*s)}g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(W*.25,GY+GH,W*.5,H*.15);
    g.strokeStyle='#ffffff55';g.lineWidth=1;for(let x=GX;x<=GX+GW;x+=14*s){g.beginPath();g.moveTo(x,GY);g.lineTo(x,GY+GH);g.stroke()}for(let y=GY;y<=GY+GH;y+=14*s){g.beginPath();g.moveTo(GX,y);g.lineTo(GX+GW,y);g.stroke()}
    g.strokeStyle='#fff';g.lineWidth=6*s;g.beginPath();g.moveTo(GX,GY+GH);g.lineTo(GX,GY);g.lineTo(GX+GW,GY);g.lineTo(GX+GW,GY+GH);g.stroke();
    g.font=`${70*s}px system-ui`;g.textAlign='center';g.textBaseline='bottom';g.fillText('🧤',kp.x,GY+GH+kp.y+10*s);g.font=`${ball.r*2}px system-ui`;g.textBaseline='middle';g.fillText('⚽',ball.x,ball.y);
    if(res){g.fillStyle='#fff';g.font=`900 ${40*s}px system-ui`;g.fillText(res,W/2,H*.55)}else if(state==='aim'){g.fillStyle='#fff';g.font=`600 ${15*s}px system-ui`;g.fillText('Swipe up – longer swipe = higher shot',W/2,H*.95)}}
  ctx.loop(dt=>{update(dt);draw()});
}});

/* 71. BINARY PUZZLE */
GAMES.push({id:'takuzu',name:'Binary Puzzle',icon:'🔵',tag:'t',desc:'Takuzu: fill with blue and orange. No three in a row, equal counts per line.',levels:['Easy 6×6','Medium 8×8','Hard 10×10'],
init(st,lv,api,ctx){
  const n=[6,8,10][lv];const msg=$('div','note',st,'Generating puzzle…');ctx.after(()=>{msg.remove();build()},30);
  function okAt(G,i){const r=i/n|0,c=i%n,v=G[i];if(c>=2&&G[i-1]===v&&G[i-2]===v)return false;if(r>=2&&G[i-n]===v&&G[i-2*n]===v)return false;
    let rc=0,cc=0;for(let k=0;k<n;k++){if(G[r*n+k]===v)rc++;if(G[k*n+c]===v)cc++}if(rc>n/2||cc>n/2)return false;
    if(c===n-1){for(let r2=0;r2<r;r2++){let same=true;for(let k=0;k<n;k++)if(G[r2*n+k]!==G[r*n+k]){same=false;break}if(same)return false}}
    if(r===n-1){for(let c2=0;c2<c;c2++){let same=true;for(let k=0;k<n;k++)if(G[k*n+c2]!==G[k*n+c]){same=false;break}if(same)return false}}return true}
  function solve(G,lim,rand,budget){let cnt=0;const order=[...Array(n*n).keys()].filter(i=>G[i]<0);
    const rec=k=>{if(budget.n--<0)return;if(k===order.length){cnt++;return}const i=order[k];const vals=rand&&Math.random()<.5?[1,0]:[0,1];for(const v of vals){G[i]=v;if(okAt(G,i)){rec(k+1);if(cnt>=lim)return}G[i]=-1}};
    rec(0);return cnt}
  function build(){let sol;for(;;){sol=Array(n*n).fill(-1);if(solve(sol,1,true,{n:200000})===1&&sol.every(v=>v>=0))break}
    const P=sol.slice();const keep=[.5,.42,.38][lv];for(const i of shuffle([...Array(n*n).keys()])){if(P.filter(v=>v>=0).length<=n*n*keep)break;const v=P[i];P[i]=-1;const T=P.slice();const b={n:[20000,40000,60000][lv]};if(solve(T,2,false,b)!==1||b.n<0)P[i]=v}
    const fixed=P.map(v=>v>=0);const G=P.slice();let done=false;const{w,h}=avail();const S=Math.min(w,h-60,440),cs=(S-(n-1)*3)/n;
    const bd=$('div','tk',st);bd.style.gridTemplateColumns=`repeat(${n},${cs}px)`;bd.style.gridAutoRows=cs+'px';const els=G.map((_,i)=>{const d=$('div','',bd);d.onclick=()=>tap(i);return d});
    $('div','status',st,'Tap to cycle: blue → orange → empty');
    const bad=i=>{if(G[i]<0)return false;const r=i/n|0,c=i%n,v=G[i];const chk=(a,b2)=>a>=0&&b2>=0&&G[a]===v&&G[b2]===v;
      if(c>=2&&chk(i-1,i-2)||c>=1&&c<n-1&&chk(i-1,i+1)||c<n-2&&chk(i+1,i+2))return true;if(r>=2&&chk(i-n,i-2*n)||r>=1&&r<n-1&&chk(i-n,i+n)||r<n-2&&chk(i+n,i+2*n))return true;
      let rc=0,cc=0;for(let k=0;k<n;k++){if(G[r*n+k]===v)rc++;if(G[k*n+c]===v)cc++}return rc>n/2||cc>n/2};
    function render(){els.forEach((d,i)=>{d.className=(G[i]===0?'z':G[i]===1?'o':'')+(fixed[i]?' g':'')+(bad(i)?' x':'')});api.info(`Filled <b>${G.filter(v=>v>=0).length}</b>/${n*n}`)}
    function tap(i){if(done||fixed[i])return;G[i]=G[i]===-1?0:G[i]===0?1:-1;beep(400,20);render();
      if(G.every(v=>v>=0)&&G.every((_,k)=>!bad(k))&&[...Array(n*n).keys()].every(k=>okAt(G,k))){done=true;const b=(store('tkw'+lv)||0)+1;store('tkw'+lv,b);ctx.after(()=>api.end(true,'Solved!',`Puzzles solved: ${b}`,[['New puzzle',()=>start(curG,curL)]]),400)}}
    render()}
}});

/* 72. REACTION TIME */
GAMES.push({id:'react',name:'Reaction Time',icon:'⚡',tag:'a',desc:'Wait for green, then tap as fast as you can. Don’t jump the gun!',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const target=[450,350,300][lv];const{w,h}=avail();const pad=$('div','',st);pad.style.cssText=`width:${Math.min(w,460)}px;height:${h-50}px;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:28px;font-weight:800;text-align:center;padding:20px;touch-action:none`;
  let times=[],state='idle',t0=0,timer=null,fouls=0;const setP=(bg,txt)=>{pad.style.background=bg;pad.innerHTML=txt};
  const inf=()=>api.info(`Round <b>${Math.min(times.length+1,5)}</b>/5 Goal avg <b>${target} ms</b>${fouls?` Fouls <b>${fouls}</b>`:''}`);inf();
  setP('#1e3a8a','Tap to start<br><span style="font-size:16px;font-weight:500">5 rounds. Tap the moment it turns green.</span>');
  function arm(){state='wait';setP('#991b1b','Wait for green…');const d=1200+Math.random()*2800;
    if(lv===2&&Math.random()<.5){ctx.after(()=>{if(state==='wait')setP('#a16207','Not yet…')},d*.5);ctx.after(()=>{if(state==='wait')setP('#991b1b','Wait for green…')},d*.5+350)}
    timer=ctx.after(()=>{if(state!=='wait')return;state='go';t0=performance.now();setP('#15803d','TAP!')},d)}
  ctx.on(pad,'pointerdown',e=>{e.preventDefault();if(state==='idle'||state==='show'){if(times.length>=5)return;arm();return}
    if(state==='wait'){clearTimeout(timer);fouls++;state='show';beep(150,300,'square');setP('#7c2d12','Too soon! 😬<br><span style="font-size:16px">Tap to retry this round</span>');inf();return}
    if(state==='go'){const ms=Math.round(performance.now()-t0);times.push(ms);beep(880,80);state='show';inf();
      if(times.length>=5){const avg=Math.round(times.reduce((a,b)=>a+b)/5);const b=best('react'+lv,avg,true);setP('#1e3a8a',`Average ${avg} ms`);ctx.after(()=>api.end(avg<=target,avg<=target?'Lightning reflexes!':'A bit slow',`Times: ${times.join(', ')} ms<br>Average ${avg} ms (goal ${target}) · Best ${b}`),500)}
      else setP('#1e3a8a',`${ms} ms<br><span style="font-size:16px">Tap for the next round</span>`)}});
}});

/* 73. CHESS */
GAMES.push({id:'chess',name:'Chess',icon:'♟️',tag:'b',desc:'Play the classic game against the computer. You are white.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const V={p:100,n:320,b:330,r:500,q:900,k:0};const GL={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
  let B='rnbqkbnrpppppppp'.split('').concat(Array(32).fill('.'),'PPPPPPPPRNBQKBNR'.split(''));let cast={K:1,Q:1,k:1,q:1},ep=-1,turn='w',sel=-1,last=null,done=false,busy=false,ply=0;
  const isW=p=>p!=='.'&&p===p.toUpperCase(),col=p=>p==='.'?null:isW(p)?'w':'b';
  const N8=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],K8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
  function attacked(B,sq,by){const r=sq>>3,c=sq&7;const at=(R,C)=>R>=0&&R<8&&C>=0&&C<8?B[R*8+C]:null;const own=p=>p&&p!=='.'&&col(p)===by;
    const pr=by==='w'?r+1:r-1;for(const dc of[-1,1]){const p=at(pr,c+dc);if(own(p)&&p.toLowerCase()==='p')return true}
    for(const[a,b]of N8){const p=at(r+a,c+b);if(own(p)&&p.toLowerCase()==='n')return true}for(const[a,b]of K8){const p=at(r+a,c+b);if(own(p)&&p.toLowerCase()==='k')return true}
    for(const[a,b]of K8){let R=r+a,C=c+b;while(R>=0&&R<8&&C>=0&&C<8){const p=B[R*8+C];if(p!=='.'){if(own(p)){const t=p.toLowerCase();if(t==='q'||(a&&b?t==='b':t==='r'))return true}break}R+=a;C+=b}}return false}
  function pseudo(S,side){const{B,cast,ep}=S;const m=[];for(let i=0;i<64;i++){const p=B[i];if(col(p)!==side)continue;const t=p.toLowerCase(),r=i>>3,c=i&7;
      const add=(j,f)=>m.push({f:i,t:j,...f});const tgt=(R,C)=>{if(R<0||R>7||C<0||C>7)return 0;const q=B[R*8+C];if(q==='.')return 1;return col(q)!==side?2:0};
      if(t==='p'){const d=side==='w'?-1:1,sr=side==='w'?6:1;if(tgt(r+d,c)===1){add((r+d)*8+c);if(r===sr&&tgt(r+2*d,c)===1)add((r+2*d)*8+c,{dbl:1})}
        for(const dc of[-1,1]){const R=r+d,C=c+dc;if(C<0||C>7||R<0||R>7)continue;const j=R*8+C;if(tgt(R,C)===2)add(j);else if(j===ep)add(j,{ep:1})}}
      else if(t==='n'||t==='k'){for(const[a,b]of t==='n'?N8:K8)if(tgt(r+a,c+b))add((r+a)*8+c+b);
        if(t==='k'){const opp=side==='w'?'b':'w',home=side==='w'?60:4;if(i===home&&!attacked(B,i,opp)){const K=side==='w'?'K':'k',Q=side==='w'?'Q':'q';
          if(cast[K]&&B[i+1]==='.'&&B[i+2]==='.'&&!attacked(B,i+1,opp)&&!attacked(B,i+2,opp))add(i+2,{cs:1});if(cast[Q]&&B[i-1]==='.'&&B[i-2]==='.'&&B[i-3]==='.'&&!attacked(B,i-1,opp)&&!attacked(B,i-2,opp))add(i-2,{cs:-1})}}}
      else{const dirs=t==='b'?K8.slice(4):t==='r'?K8.slice(0,4):K8;for(const[a,b]of dirs){let R=r+a,C=c+b;while(1){const q=tgt(R,C);if(!q)break;add(R*8+C);if(q===2)break;R+=a;C+=b}}}}return m}
  function make(S,m){const B=S.B.slice();const cast={...S.cast};const p=B[m.f];B[m.t]=p;B[m.f]='.';if(m.ep)B[m.t+(isW(p)?8:-8)]='.';if(m.cs){if(m.cs>0){B[m.f+1]=B[m.f+3];B[m.f+3]='.'}else{B[m.f-1]=B[m.f-4];B[m.f-4]='.'}}
    if(p.toLowerCase()==='p'&&(m.t<8||m.t>55))B[m.t]=isW(p)?'Q':'q';if(p==='K'){cast.K=cast.Q=0}if(p==='k'){cast.k=cast.q=0}
    [[63,'K'],[56,'Q'],[7,'k'],[0,'q']].forEach(([sq,k])=>{if(m.f===sq||m.t===sq)cast[k]=0});return{B,cast,ep:m.dbl?(m.f+m.t)/2:-1}}
  const kingSq=(B,side)=>B.indexOf(side==='w'?'K':'k');
  const legal=(S,side)=>pseudo(S,side).filter(m=>{const N=make(S,m);return!attacked(N.B,kingSq(N.B,side),side==='w'?'b':'w')});
  const PST_C=[0,1,2,3,3,2,1,0];
  function evalS(B){let s=0;for(let i=0;i<64;i++){const p=B[i];if(p==='.')continue;const t=p.toLowerCase(),r=i>>3,c=i&7;let v=V[t];if(t==='n'||t==='b'||t==='q')v+=(PST_C[r]+PST_C[c])*(t==='q'?1:4);
      if(t==='p')v+=(isW(p)?6-r:r-1)*8+(c>=2&&c<=5?6:0);s+=isW(p)?v:-v}return s}
  function nm(S,d,side,a,b){const ms=legal(S,side);if(!ms.length)return attacked(S.B,kingSq(S.B,side),side==='w'?'b':'w')?-99999-d:0;if(d===0)return(side==='w'?1:-1)*evalS(S.B);
    ms.sort((x,y)=>(S.B[y.t]!=='.'?V[S.B[y.t].toLowerCase()]:0)-(S.B[x.t]!=='.'?V[S.B[x.t].toLowerCase()]:0));let bv=-1e9;
    for(const m of ms){const v=-nm(make(S,m),d-1,side==='w'?'b':'w',-b,-a);if(v>bv)bv=v;if(v>a)a=v;if(a>=b)break}return bv}
  function ai(){const S={B,cast,ep};const ms=shuffle(legal(S,'b'));if(lv===0&&Math.random()<.35)return ms[0];const d=[1,2,3][lv];let bm=ms[0],bv=-1e9;
    ms.sort((x,y)=>(B[y.t]!=='.'?1:0)-(B[x.t]!=='.'?1:0));for(const m of ms){const v=-nm(make(S,m),d-1,'w',-1e9,-bv);if(v>bv){bv=v;bm=m}}return bm}
  const{w,h}=avail();const S0=Math.min(w,h-50,480);const bd=$('div','ch',st);bd.style.width=bd.style.height=S0+'px';const stat=$('div','status',st,'Your move');
  const cells=[];for(let i=0;i<64;i++){const d=$('div',((i>>3)+(i&7))%2?'d':'l',bd);d.style.fontSize=S0/8*.78+'px';d.onclick=()=>tap(i);cells.push(d)}
  function render(){const S={B,cast,ep};const lm=sel>=0?legal(S,'w').filter(m=>m.f===sel):[];const chk=attacked(B,kingSq(B,turn),turn==='w'?'b':'w');
    cells.forEach((d,i)=>{const p=B[i];d.innerHTML=p==='.'?'':`<span class="${isW(p)?'w':'b'}">${GL[p.toLowerCase()]}︎</span>`;d.className=((i>>3)+(i&7))%2?'d':'l';
      if(last&&(i===last.f||i===last.t))d.classList.add('lm');if(i===sel)d.classList.add('sl');if(chk&&B[i]===(turn==='w'?'K':'k'))d.classList.add('ck');
      const m=lm.find(x=>x.t===i);if(m)d.classList.add(B[i]!=='.'||m.ep?'cap':'mv')});
    const mat=s=>B.filter(p=>p!=='.'&&col(p)===s).reduce((a,p)=>a+V[p.toLowerCase()],0);api.info(`Material: You <b>${mat('w')/100|0}</b> – CPU <b>${mat('b')/100|0}</b>`)}
  function after(){const S={B,cast,ep};const ms=legal(S,turn);const chk=attacked(B,kingSq(B,turn),turn==='w'?'b':'w');
    if(!ms.length){done=true;render();const youWin=chk&&turn==='b';ctx.after(()=>api.end(youWin,chk?(youWin?'Checkmate – you win!':'Checkmate'):'Stalemate',chk?(youWin?'Brilliant game!':'The computer checkmated you.'):'No legal moves – it’s a draw.'),700);return true}
    if(ply>=300){done=true;api.end(false,'Draw','Move limit reached.');return true}stat.textContent=chk?'Check!':turn==='w'?'Your move':'Computer is thinking…';return false}
  function apply(m){const N=make({B,cast,ep},m);const cap=B[m.t]!=='.'||m.ep;B=N.B;cast=N.cast;ep=N.ep;last=m;ply++;beep(cap?300:450,60);turn=turn==='w'?'b':'w'}
  function tap(i){if(done||busy||turn!=='w')return;const p=B[i];if(sel>=0){const m=legal({B,cast,ep},'w').find(x=>x.f===sel&&x.t===i);if(m){sel=-1;apply(m);render();if(after())return;busy=true;render();ctx.after(cpu,60);return}}
    sel=p!=='.'&&isW(p)?i:-1;render()}
  function cpu(){const m=ai();apply(m);busy=false;render();after();render()}
  render();
}});

/* 74. TRIVIA */
const TRIVIA=[
[['How many days are in a week?','7','5','6','8'],['What colour do you get by mixing blue and yellow?','Green','Purple','Orange','Brown'],['Which animal is called the King of the Jungle?','Lion','Tiger','Elephant','Bear'],['How many legs does a spider have?','8','6','10','4'],['Which planet do we live on?','Earth','Mars','Venus','Jupiter'],['How many continents are there?','7','5','6','8'],['What is the largest ocean on Earth?','Pacific','Atlantic','Indian','Arctic'],['How many hours are in a day?','24','12','20','36'],['What do bees make?','Honey','Milk','Silk','Butter'],['What is the fastest land animal?','Cheetah','Horse','Lion','Kangaroo'],['What shape has three sides?','Triangle','Square','Circle','Pentagon'],['Which gas do plants take in from the air?','Carbon dioxide','Oxygen','Helium','Nitrogen'],['What is the largest planet in our solar system?','Jupiter','Saturn','Earth','Neptune'],['What is frozen water called?','Ice','Steam','Mist','Rain'],['How many minutes are in an hour?','60','30','100','45']],
[['What is the capital of Australia?','Canberra','Sydney','Melbourne','Perth'],['Who painted the Mona Lisa?','Leonardo da Vinci','Pablo Picasso','Vincent van Gogh','Michelangelo'],['What is the chemical symbol for gold?','Au','Ag','Gd','Go'],['How many bones are in the adult human body?','206','186','226','250'],['Which planet is known as the Red Planet?','Mars','Venus','Mercury','Jupiter'],['What is the largest country by area?','Russia','Canada','China','USA'],['In which year did people first land on the Moon?','1969','1959','1972','1965'],['What is the hardest natural substance?','Diamond','Gold','Iron','Quartz'],['What is the longest river in Africa?','Nile','Congo','Niger','Zambezi'],['How many players does a soccer team have on the field?','11','9','10','12'],['Which organ pumps blood around the body?','Heart','Lungs','Liver','Kidney'],['Who wrote “Romeo and Juliet”?','William Shakespeare','Charles Dickens','Jane Austen','Mark Twain'],['What is the smallest prime number?','2','1','3','0'],['What is the capital of Japan?','Tokyo','Osaka','Kyoto','Seoul'],['How many strings does a standard guitar have?','6','4','5','8']],
[['Roughly how fast does light travel (km per second)?','300,000','150,000','30,000','3,000,000'],['Which element has atomic number 1?','Hydrogen','Helium','Oxygen','Carbon'],['What is the capital of Canada?','Ottawa','Toronto','Vancouver','Montreal'],['Who developed the theory of general relativity?','Albert Einstein','Isaac Newton','Niels Bohr','Galileo Galilei'],['In what year did World War II end?','1945','1944','1939','1950'],['What is the largest desert in the world?','Antarctica','Sahara','Gobi','Arabian'],['How many sides does a dodecagon have?','12','10','14','20'],['Which part of a cell produces most of its energy?','Mitochondria','Nucleus','Ribosome','Cell wall'],['What is the smallest country in the world?','Vatican City','Monaco','San Marino','Liechtenstein'],['What is the square root of 144?','12','14','11','16'],['Which metal is liquid at room temperature?','Mercury','Lead','Tin','Aluminium'],['Who was the first person to walk on the Moon?','Neil Armstrong','Buzz Aldrin','Yuri Gagarin','John Glenn'],['What is the capital of Brazil?','Brasília','Rio de Janeiro','São Paulo','Salvador'],['What is the largest bone in the human body?','Femur','Tibia','Humerus','Skull'],['How many minutes are in a full day?','1440','1240','1640','1000']]];
GAMES.push({id:'trivia',name:'Trivia Quiz',icon:'❓',tag:'w',desc:'Ten general-knowledge questions. Get 7 right to win.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const Q=shuffle(TRIVIA[lv].slice()).slice(0,10);let k=0,score=0,lock=false;const box=$('div','',st);box.style.cssText='display:flex;flex-direction:column;align-items:center;width:100%';
  const q=$('div','tq',box),ans=$('div','ta',box);
  function show(){const[qq,...opts]=Q[k];q.textContent=qq;ans.innerHTML='';const right=opts[0];shuffle(opts.slice()).forEach(o=>{const b=$('button','',ans,o);b.onclick=()=>pick(b,o===right,right)});api.info(`Question <b>${k+1}</b>/10 Score <b>${score}</b>`);lock=false}
  function pick(b,ok,right){if(lock)return;lock=true;if(ok){score++;b.classList.add('ok');beep(760,90)}else{b.classList.add('bad');[...ans.children].forEach(x=>{if(x.textContent===right)x.classList.add('ok')});beep(160,160,'square')}
    api.info(`Question <b>${k+1}</b>/10 Score <b>${score}</b>`);ctx.after(()=>{k++;if(k<10)show();else{const b2=best('triv'+lv,score);api.end(score>=7,score>=7?'Quiz champion!':'Good try',`${score}/10 correct · Best ${b2}`)}},1100)}
  show();
}});

/* 75. BOWLING */
GAMES.push({id:'bowling',name:'Bowling',icon:'🎳',tag:'a',desc:'Swipe up to roll. Knock down the pins over 5 frames.',levels:['Easy','Medium','Hard'],
init(st,lv,api,ctx){
  const{w,h}=avail();const W=Math.floor(Math.min(w,360)),H=Math.floor(Math.min(h-6,W*1.9));const cv=$('canvas','',st);cv.width=W;cv.height=H;const g=cv.getContext('2d');const s=W/300;
  const goal=[25,32,38][lv],LX=W*.18,LW=W*.64,PR=7*s,BRd=[14,12,11][lv]*s;let frame=0,roll=0,total=0,pins,ball,state='aim',sp=null,frameKnock=0,msg='',tm=0;
  const rack=()=>{pins=[];const top=H*.14;for(let r=0;r<4;r++)for(let k=0;k<=r;k++)pins.push({x:W/2+(k-r/2)*PR*3.2,y:top+(3-r)*PR*2.9,vx:0,vy:0,ox:0,oy:0,down:false});pins.forEach(p=>{p.ox=p.x;p.oy=p.y})};rack();
  const resetBall=()=>{ball={x:W/2,y:H-40*s,vx:0,vy:0,spin:0}};resetBall();
  const inf=()=>api.info(`Frame <b>${Math.min(frame+1,5)}</b>/5 Roll <b>${roll+1}</b> Score <b>${total}</b>/${goal}`);inf();
  const pt=e=>{const R=cv.getBoundingClientRect();return{x:(e.clientX-R.left)*(W/R.width),y:(e.clientY-R.top)*(H/R.height),t:performance.now()}};
  ctx.on(cv,'pointerdown',e=>{if(state==='aim'){sp=pt(e);ball.x=clamp(sp.x,LX+BRd,LX+LW-BRd)}});ctx.on(cv,'pointermove',e=>{if(sp&&state==='aim'){const p=pt(e);if(p.y>H*.7)ball.x=clamp(p.x,LX+BRd,LX+LW-BRd)}});
  ctx.on(cv,'pointerup',e=>{if(!sp||state!=='aim')return;const p=pt(e);const dx=p.x-sp.x,dy=p.y-sp.y,dt=Math.max(60,p.t-sp.t);sp=null;if(dy>-40*s)return;
    const sp2=clamp(-dy/dt*1000,500*s,1300*s);const ang=Math.atan2(dx,-dy)*[.6,.8,1][lv];ball.vx=Math.sin(ang)*sp2;ball.vy=-Math.cos(ang)*sp2;ball.spin=lv===2?(Math.random()-.5)*60*s:0;state='roll';tm=0;beep(150,400,'triangle')});
  function coll(a,ra,b,rb,ma,mb){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=ra+rb||d===0)return;const nx=dx/d,ny=dy/d,ov=ra+rb-d;a.x-=nx*ov*mb/(ma+mb);a.y-=ny*ov*mb/(ma+mb);b.x+=nx*ov*ma/(ma+mb);b.y+=ny*ov*ma/(ma+mb);
    const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv>0)return;const j=-1.9*rv/(1/ma+1/mb);a.vx-=j*nx/ma;a.vy-=j*ny/ma;b.vx+=j*nx/mb;b.vy+=j*ny/mb;beep(500+Math.random()*300,25)}
  function update(dt){if(state!=='roll')return;tm+=dt;const steps=6;for(let k=0;k<steps;k++){const d=dt/steps;ball.vx+=ball.spin*d;ball.x+=ball.vx*d;ball.y+=ball.vy*d;
      if(ball.x<LX+BRd*.3||ball.x>LX+LW-BRd*.3){ball.vx=0;ball.x=clamp(ball.x,LX-BRd*.5,LX+LW+BRd*.5)}
      pins.forEach(p=>{if(!p.gone){p.x+=p.vx*d;p.y+=p.vy*d}});pins.forEach(p=>{if(!p.gone)coll(ball,BRd,p,PR,6,1)});for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(!pins[i].gone&&!pins[j].gone)coll(pins[i],PR,pins[j],PR,1,1)}
    pins.forEach(p=>{p.vx*=Math.pow(.2,dt);p.vy*=Math.pow(.2,dt);if(Math.hypot(p.x-p.ox,p.y-p.oy)>PR*1.2)p.down=true;if(p.x<LX-PR||p.x>LX+LW+PR||p.y<0)p.gone=true});
    const moving=pins.some(p=>!p.gone&&Math.hypot(p.vx,p.vy)>8*s);if((ball.y<-BRd&&!moving)||tm>5)endRoll()}
  function endRoll(){state='wait';const knocked=pins.filter(p=>p.down||p.gone).length;const now=knocked-frameKnock;frameKnock=knocked;
    if(roll===0&&knocked===10){total+=20;msg='STRIKE! +20'}else if(roll===1&&knocked===10){total+=now+5;msg='SPARE! +'+(now+5)}else{total+=now;msg=now+' pin'+(now===1?'':'s')}inf();beep(knocked===10?880:400,200);
    ctx.after(()=>{msg='';if(roll===0&&knocked<10){roll=1;pins.forEach(p=>{if(p.down)p.gone=true});resetBall();state='aim'}else{frame++;roll=0;frameKnock=0;
        if(frame>=5){const b=best('bowl'+lv,total);api.end(total>=goal,total>=goal?'Bowling star!':'Game over',`Score ${total} (goal ${goal}) · Best ${b}`);return}rack();resetBall();state='aim'}inf()},1100)}
  function draw(){g.fillStyle='#1c1917';g.fillRect(0,0,W,H);g.fillStyle='#d6a756';g.fillRect(LX,0,LW,H);g.fillStyle='#44403c';g.fillRect(LX-12*s,0,12*s,H);g.fillRect(LX+LW,0,12*s,H);
    g.fillStyle='#a1662f';for(let k=0;k<7;k++){const y=H*.62;g.beginPath();g.moveTo(LX+LW*(k+1)/8,y);g.lineTo(LX+LW*(k+1)/8-5*s,y+12*s);g.lineTo(LX+LW*(k+1)/8+5*s,y+12*s);g.fill()}
    pins.forEach(p=>{if(p.gone)return;g.fillStyle=p.down?'#e7e5e4aa':'#fff';circ(g,p.x,p.y,PR);g.fillStyle='#dc2626';circ(g,p.x,p.y,PR*.35)});
    g.fillStyle='#1d4ed8';circ(g,ball.x,ball.y,BRd);g.fillStyle='#0008';circ(g,ball.x-BRd*.3,ball.y-BRd*.2,BRd*.15);circ(g,ball.x+BRd*.1,ball.y-BRd*.35,BRd*.15);
    g.fillStyle='#fff';g.textAlign='center';if(msg){g.font=`900 ${26*s}px system-ui`;g.fillText(msg,W/2,H*.45)}else if(state==='aim'){g.font=`600 ${12*s}px system-ui`;g.fillText('Drag the ball sideways, then swipe up to roll',W/2,H-8*s)}}
  ctx.loop(dt=>{update(dt);draw()});
}});
