/* ================= GROUP GAMES (3–8 phones) ================= */
const PARTY=[];
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const sRand=(rng,a)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const PCL=['#22d3ee','#f87171','#facc15','#a78bfa','#4ade80','#fb923c','#f472b6','#94a3b8'];
function party(def){def.party=true;def.levels=[];def.tag='b';def.init=function(st,lv,api,ctx){const me=NET.pl.indexOf(NET.id);if(me<0){start(LOBBY,0);return}NET.on=null;const names=NET.pl.map(id=>NET.nameOf(id));
  const P={me,n:NET.pl.length,names,rng:mulberry(NET.seed),send:m=>NET.send({t:'mv',m,from:NET.id}),onMove:f=>{NET.on=(m,from)=>{const s=NET.pl.indexOf(from);if(s>=0&&s!==me)f(m,s)}},
    end:(w,msg)=>partyEnd(def.id,me,w,msg,names),who:i=>`<span style="color:${PCL[i]}">●</span>${i===me?'You':names[i]}`,info:t=>api.info(t)};
  if(!NET.ready){friendLeft(true);return}def.play(st,api,ctx,P)};PARTY.push(def)}
const bestOf=a=>{const m=Math.max(...a),w=a.map((v,i)=>v===m?i:-1).filter(i=>i>=0);return w.length===1?w[0]:-1};
const board=(P,a)=>a.map((v,i)=>`${P.who(i)} <b>${v}</b>`).join(' ');

/* Dots & Boxes for 2–4 */
party({id:'p_dots',name:'Dots & Boxes',icon:'🔳',min:2,max:4,play(st,api,ctx,P){const n=P.n<=2?4:5,{w,h}=avail();const S=Math.min(w,h-60,440),pad=22,u=(S-pad*2)/n;const cv=$('canvas','',st);cv.width=cv.height=S;const g=cv.getContext('2d');const stat=$('div','status',st);
  const H=Array((n+1)*n).fill(-1),V=Array(n*(n+1)).fill(-1),own=Array(n*n).fill(-1);let turn=0,done=false;
  const sides=b=>{const r=b/n|0,c=b%n;return(H[r*n+c]>=0)+(H[(r+1)*n+c]>=0)+(V[r*(n+1)+c]>=0)+(V[r*(n+1)+c+1]>=0)};
  const boxesOf=(t,i)=>{if(t==='h'){const r=i/n|0,c=i%n;return[r>0?(r-1)*n+c:-1,r<n?r*n+c:-1].filter(x=>x>=0)}const r=i/(n+1)|0,c=i%(n+1);return[c>0?r*n+c-1:-1,c<n?r*n+c:-1].filter(x=>x>=0)};
  function mv(t,i,p){const A=t==='h'?H:V;if(done||p!==turn||A[i]>=0)return false;A[i]=p;let got=0;boxesOf(t,i).forEach(b=>{if(own[b]<0&&sides(b)===4){own[b]=p;got++}});if(!got)turn=(turn+1)%P.n;beep(got?700:450,50);
    if(own.every(v=>v>=0)){done=true;const c=[...Array(P.n)].map((_,k)=>own.filter(v=>v===k).length);draw();P.end(bestOf(c),'Boxes: '+c.map((v,k)=>`${P.names[k]} ${v}`).join(', '));return true}draw();return true}
  const Pt=(r,c)=>[pad+c*u,pad+r*u];
  ctx.on(cv,'pointerdown',e=>{if(turn!==P.me||done)return;const R=cv.getBoundingClientRect();const x=(e.clientX-R.left)*(S/R.width),y=(e.clientY-R.top)*(S/R.height);let bm=null,bd=u*.35;
    H.forEach((v,i)=>{if(v>=0)return;const r=i/n|0,c=i%n;const[mx,my]=Pt(r,c+.5);const d=Math.hypot(x-mx,y-my);if(d<bd){bd=d;bm=['h',i]}});V.forEach((v,i)=>{if(v>=0)return;const r=i/(n+1)|0,c=i%(n+1);const[mx,my]=Pt(r+.5,c);const d=Math.hypot(x-mx,y-my);if(d<bd){bd=d;bm=['v',i]}});
    if(bm&&mv(bm[0],bm[1],P.me))P.send(bm)});
  function draw(){g.fillStyle='#0b0b14';g.fillRect(0,0,S,S);own.forEach((o,b)=>{if(o<0)return;const r=b/n|0,c=b%n;g.fillStyle=PCL[o]+'55';g.fillRect(pad+c*u+3,pad+r*u+3,u-6,u-6);g.fillStyle=PCL[o];g.font=`800 ${u*.32}px system-ui`;g.textAlign='center';g.textBaseline='middle';g.fillText((P.names[o]||'?').slice(0,3),pad+c*u+u/2,pad+r*u+u/2)});
    g.lineCap='round';g.lineWidth=6;const ln=(v,a,b,x2,y2)=>{g.strokeStyle=v>=0?PCL[v]:'#ffffff12';g.beginPath();g.moveTo(a,b);g.lineTo(x2,y2);g.stroke()};
    H.forEach((v,i)=>{const r=i/n|0,c=i%n;ln(v,...Pt(r,c),...Pt(r,c+1))});V.forEach((v,i)=>{const r=i/(n+1)|0,c=i%(n+1);ln(v,...Pt(r,c),...Pt(r+1,c))});g.fillStyle='#eef';for(let r=0;r<=n;r++)for(let c=0;c<=n;c++){const[a,b]=Pt(r,c);circ(g,a,b,5)}
    stat.innerHTML=done?'':turn===P.me?'Your turn – tap between two dots':`${P.who(turn)}’s turn…`;P.info(board(P,[...Array(P.n)].map((_,k)=>own.filter(v=>v===k).length)))}
  P.onMove((m,s)=>mv(m[0],m[1],s));draw()}});

/* Snakes & Ladders for 2–6 */
party({id:'p_snl',name:'Snakes & Ladders',icon:'🎲',min:2,max:6,play(st,api,ctx,P){const JUMP={4:14,9:31,20:38,28:84,40:59,51:67,63:81,71:91,17:7,54:34,62:19,64:60,87:24,93:73,95:75,99:78};
  const pos=Array(P.n).fill(0);let turn=0,busy=false,done=false;const q=[];const{w,h}=avail();const S=Math.min(w,h-130,460),u=S/10;const cv=$('canvas','',st);cv.width=cv.height=S;const g=cv.getContext('2d');
  const die=$('div','big',st,'🎲');die.style.cssText='margin:8px 0 2px;font-size:44px';const stat=$('div','status',st);stat.style.marginTop='0';const pad=$('div','pad',st);const rb=$('button','wide',pad,'ROLL');rb.onclick=()=>{if(turn===P.me&&!busy&&!done){const d=1+rnd(6);P.send({d});go(P.me,d)}};
  const xy=p=>{const i=p-1,r=Math.floor(i/10),c=r%2?9-i%10:i%10;return[c*u+u/2,S-(r*u+u/2)]};
  function draw(){for(let i=1;i<=100;i++){const[x,y]=xy(i);g.fillStyle=(Math.floor((i-1)/10)+i)%2?'#1e293b':'#334155';g.fillRect(x-u/2,y-u/2,u,u);g.fillStyle='#94a3b8';g.font=`${u*.22}px system-ui`;g.textAlign='left';g.textBaseline='top';g.fillText(i,x-u/2+2,y-u/2+2)}
    Object.entries(JUMP).forEach(([a,b])=>{const[x1,y1]=xy(+a),[x2,y2]=xy(b);g.lineCap='round';if(b>a){g.strokeStyle='#d97706';g.lineWidth=u*.09}else{g.strokeStyle='#22c55e';g.lineWidth=u*.14}g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()});
    pos.forEach((p,k)=>{const[x,y]=p?xy(p):[u*.3+k*u*.25,S-u*.3];g.fillStyle=PCL[k];g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.arc(x+((k%3)-1)*u*.2,y+(k>2?u*.18:-u*.05),u*.18,0,7);g.fill();g.stroke()});
    rb.disabled=!(turn===P.me&&!busy&&!done);rb.style.opacity=rb.disabled?.4:1;if(!busy&&!done)stat.innerHTML=turn===P.me?'Your turn – tap ROLL':`${P.who(turn)}’s turn…`;P.info(board(P,pos))}
  function go(p,d){if(busy){q.push([p,d]);return}if(p!==turn||done)return;busy=true;die.textContent='⚀⚁⚂⚃⚄⚅'[d-1];let t=pos[p]+d;if(t>100)t=100-(t-100);const steps=[];for(let k=pos[p]+1;k<=Math.min(t,100);k++)steps.push(k);if(pos[p]+d>100)for(let k=99;k>=t;k--)steps.push(k);
    const tick=()=>{if(steps.length){pos[p]=steps.shift();beep(400+pos[p]*3,25);draw();ctx.after(tick,100);return}
      if(JUMP[pos[p]]){stat.innerHTML=`${P.who(p)} ${JUMP[pos[p]]>pos[p]?'climbed a ladder 🪜':'slid down a snake 🐍'}`;pos[p]=JUMP[pos[p]]}else stat.innerHTML=`${P.who(p)} rolled ${d}`;
      if(pos[p]===100){done=true;busy=false;draw();P.end(p,'First to 100!');return}turn=d===6?p:(p+1)%P.n;busy=false;draw();if(q.length)go(...q.shift())};tick()}
  P.onMove((m,s)=>go(s,m.d));draw()}});

/* Pig Dice for 2–6 */
party({id:'p_pig',name:'Pig Dice',icon:'🐷',min:2,max:6,play(st,api,ctx,P){const goal=50,F='⚀⚁⚂⚃⚄⚅';const sc=Array(P.n).fill(0);let tp=0,turn=0,done=false;
  const box=$('div','ctr',st);const die=$('div','big',box,'🎲');die.style.fontSize='86px';const msg=$('div','status',box,'');const pad=$('div','pad',box);
  const rb=$('button','wide',pad,'🎲 Roll'),hb=$('button','wide',pad,'✋ Hold');rb.onclick=()=>{if(turn===P.me&&!done){const d=1+rnd(6);P.send({k:'r',d});act('r',d,P.me)}};hb.onclick=()=>{if(turn===P.me&&!done&&tp){P.send({k:'h'});act('h',0,P.me)}};
  function act(k,d,p){if(p!==turn||done)return;if(k==='r'){die.textContent=F[d-1];beep(d===1?150:500,80);if(d===1){msg.innerHTML=`${P.who(p)} rolled a 1 – lost ${tp} points!`;tp=0;turn=(turn+1)%P.n}else{tp+=d;msg.innerHTML=`${P.who(p)} rolled ${d}`;if(sc[p]+tp>=goal){sc[p]+=tp;tp=0;done=true;ui();P.end(p,`Reached ${goal}`);return}}}
    else{sc[p]+=tp;msg.innerHTML=`${P.who(p)} banked ${tp}`;tp=0;turn=(turn+1)%P.n;beep(700,80)}ui()}
  function ui(){const my=turn===P.me&&!done;rb.disabled=!my;hb.disabled=!my||!tp;rb.style.opacity=my?1:.4;hb.style.opacity=my&&tp?1:.4;P.info(board(P,sc)+` · turn <b>${tp}</b> · to ${goal}`);if(!done&&!msg.dataset.k)msg.innerHTML+=`<br>${turn===P.me?'Your turn':P.who(turn)+'’s turn…'}`}
  msg.innerHTML='Roll to build points, hold to bank them. A 1 loses this turn’s points.';P.onMove((m,s)=>act(m.k,m.d,s));ui()}});

/* Crazy Eights for 2–5 */
party({id:'p_c8',name:'Crazy Eights',icon:'8️⃣',min:2,max:5,play(st,api,ctx,P){let deck=sRand(P.rng,newDeck52().sort((a,b)=>a.s-b.s||a.r-b.r));const H=[...Array(P.n)].map(()=>[]);const k=P.n<=2?7:5;
  for(let r=0;r<k;r++)for(let p=0;p<P.n;p++)H[p].push(deck.pop());let pile=[deck.pop()];while(pile[0].r===8){deck.unshift(pile.pop());pile.push(deck.pop())}let suit=pile[0].s,turn=0,done=false,choosing=null;
  const box=$('div','ctr',st);const opp=$('div','status',box,'');const mid=$('div','',box);mid.style.cssText='display:flex;gap:30px;align-items:center;margin:16px 0';const stat=$('div','status',box,'');const hand=$('div','hand2',box);const sp=$('div','suitp',box);
  const top=()=>pile[pile.length-1],okc=c=>c.r===8||c.s===suit||c.r===top().r;
  const drawOne=p=>{if(!deck.length&&pile.length>1){const t=pile.pop();deck=sRand(P.rng,pile);pile=[t]}if(deck.length)H[p].push(deck.pop())};
  function act(m,p){if(p!==turn||done)return;if(m.k==='p'){const i=H[p].findIndex(c=>c.r===m.r&&c.s===m.s);if(i<0)return;const c=H[p].splice(i,1)[0];pile.push(c);suit=c.r===8?m.su:c.s;beep(500,50);stat.innerHTML=`${P.who(p)} played ${CRN[c.r]}${CSU[c.s]}${c.r===8?' → '+CSU[suit]:''}`;
      if(!H[p].length){done=true;render();P.end(p,'All cards played');return}turn=(turn+1)%P.n}
    else{drawOne(p);const c=H[p][H[p].length-1];beep(300,40);if(!c||!okc(c)){stat.innerHTML=`${P.who(p)} drew and passed`;turn=(turn+1)%P.n}else stat.innerHTML=`${P.who(p)} drew a card`}render()}
  function render(){opp.innerHTML=H.map((x,i)=>i===P.me?'':`${P.who(i)}: <b>${x.length}</b>🂠`).filter(Boolean).join(' &nbsp; ');mid.innerHTML='';const my=turn===P.me&&!done&&!choosing;
    const dk=$('div','cdi dn',mid);dk.onclick=()=>{if(my&&!H[P.me].some(okc)){P.send({k:'d'});act({k:'d'},P.me)}};$('div','cdi'+(cRed(top())?' red':''),mid,cardHTML(top()));
    $('div','',mid,`<div style="font-size:14px;color:#9a9ab5">Suit</div><div style="font-size:34px;color:${suit===1||suit===2?'#ef4444':'#eee'}">${CSU[suit]}</div>`);
    hand.innerHTML='';H[P.me].slice().sort((a,b)=>a.s-b.s||a.r-b.r).forEach(c=>{const d=$('div','cdi'+(cRed(c)?' red':'')+(my&&okc(c)?' ok':''),hand,cardHTML(c));d.onclick=()=>{if(!my||!okc(c))return;if(c.r===8){choosing=c;render();return}const m={k:'p',r:c.r,s:c.s};P.send(m);act(m,P.me)}});
    sp.innerHTML='';if(choosing)CSU.forEach((x,i)=>{const b=$('button','',sp,x);if(i===1||i===2)b.style.color='#dc2626';b.onclick=()=>{const m={k:'p',r:choosing.r,s:choosing.s,su:i};choosing=null;P.send(m);act(m,P.me)}});
    if(!done&&!stat.innerHTML.includes('turn'))stat.innerHTML+=(stat.innerHTML?' · ':'')+(turn===P.me?(choosing?'Choose a suit':H[P.me].some(okc)?'Your turn – tap a highlighted card':'Your turn – no match, tap the deck to draw'):`${P.who(turn)}’s turn`);
    P.info(`You have <b>${H[P.me].length}</b> cards · deck <b>${deck.length}</b>`)}
  P.onMove((m,s)=>act(m,s));render()}});

/* Math Race for 2–8 (everyone at once) */
party({id:'p_math',name:'Math Race',icon:'➗',min:2,max:8,play(st,api,ctx,P){const goal=12,R=P.rng,ri=(a,b)=>a+Math.floor(R()*(b-a+1));const Q=[];
  for(let i=0;i<80;i++){const op=['+','−','×'][Math.floor(R()*3)];let a,b,v;if(op==='+'){a=ri(2,40);b=ri(2,40);v=a+b}else if(op==='−'){a=ri(10,60);b=ri(1,a);v=a-b}else{a=ri(2,12);b=ri(2,10);v=a*b}
    const set=new Set([v]);while(set.size<4){const d=v+(R()<.5?-1:1)*ri(1,Math.max(3,Math.round(v*.2)));if(d>=0)set.add(d)}Q.push({t:`${a} ${op} ${b}`,v,o:sRand(R,[...set])})}
  const sc=Array(P.n).fill(0);let k=0,lock=0,done=false,go=false;const box=$('div','qm',st);box.style.cssText='display:flex;flex-direction:column;align-items:center;width:100%';const q=$('div','q',box,'3');const opts=$('div','opts',box);const msg=$('div','status',box,`First to ${goal} correct answers wins!`);
  const inf=()=>P.info(board(P,sc));inf();
  function show(){const it=Q[k%Q.length];q.textContent=it.t;opts.innerHTML='';it.o.forEach(x=>{const b=$('button','',opts,x);b.onclick=()=>pick(x,b,it)})}
  function pick(x,b,it){if(!go||done||Date.now()<lock)return;if(x===it.v){sc[P.me]++;beep(760,60);P.send({v:sc[P.me]});inf();check();if(!done){k++;show()}}else{lock=Date.now()+1500;b.classList.add('bad');beep(160,160,'square');msg.textContent='Wrong – wait a moment…';ctx.after(()=>msg.textContent=`First to ${goal} correct answers wins!`,1500)}}
  function check(){const w=sc.findIndex(v=>v>=goal);if(w>=0&&!done){done=true;go=false;P.end(w,board(P,sc).replace(/<[^>]+>/g,''))}}
  P.onMove((m,s)=>{sc[s]=Math.max(sc[s],m.v);inf();check()});
  let c=3;const id=ctx.every(()=>{c--;if(c>0){q.textContent=c;beep(400,80)}else{clearInterval(id);go=true;beep(900,120);show()}},800)}});

/* Trivia Race for 2–8 */
party({id:'p_trivia',name:'Trivia Race',icon:'❓',min:2,max:8,play(st,api,ctx,P){const all=[].concat(...TRIVIA);const Qs=sRand(P.rng,all.slice()).slice(0,10);const host=P.me===0,TL=12000;
  const sc=Array(P.n).fill(0);let k=-1,got={},t0=0,done=false;const box=$('div','ctr',st);const tm=$('div','status',box,'');const q=$('div','tq',box,'Get ready…');const ans=$('div','ta',box);const msg=$('div','status',box,'Faster correct answers score more points');
  const inf=()=>P.info(board(P,sc)+(k>=0?` · Q <b>${k+1}</b>/10`:''));inf();
  function showQ(i){if(i<=k||done)return;k=i;got={};t0=performance.now();const[qq,...o]=Qs[i];const right=o[0];q.textContent=qq;ans.innerHTML='';msg.textContent='Faster correct answers score more points';
    sRand(mulberry(NET.seed+i),o.slice()).forEach(x=>{const b=$('button','',ans,x);b.onclick=()=>{if(got[P.me]!=null||k!==i)return;const ms=performance.now()-t0;const pts=x===right?100+Math.max(0,Math.round(50*(1-ms/TL))):0;
      b.classList.add(pts?'ok':'bad');if(!pts)[...ans.children].forEach(e=>{if(e.textContent===right)e.classList.add('ok')});beep(pts?760:160,120);msg.textContent=pts?`+${pts} points! Waiting for others…`:'Wrong! Waiting for others…';P.send({k:'a',i,pts});rec(i,P.me,pts)}});
    inf();if(host)ctx.after(()=>{if(k===i)next()},TL+400)}
  function rec(i,s,pts){if(i!==k||got[s]!=null)return;got[s]=pts;sc[s]+=pts;inf();if(host&&Object.keys(got).length>=P.n)ctx.after(()=>{if(k===i)next()},1300)}
  function next(){if(done)return;if(k+1<10){P.send({k:'q',i:k+1});showQ(k+1)}else{P.send({k:'f'});fin()}}
  function fin(){if(done)return;done=true;P.end(bestOf(sc),board(P,sc).replace(/<[^>]+>/g,''))}
  P.onMove((m,s)=>{if(m.k==='q')showQ(m.i);else if(m.k==='a')rec(m.i,s,m.pts);else if(m.k==='f')fin()});
  ctx.every(()=>{if(k>=0&&!done){const left=Math.max(0,Math.ceil((TL-(performance.now()-t0))/1000));tm.textContent=`⏱ ${left}s`}},250);
  if(host)ctx.after(()=>next(),1500)}});
