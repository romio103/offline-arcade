/* ================= 2-PLAYER OVER WI-FI ================= */
(function(){const css=`
.lob{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:440px;padding:4px 6px 30px;overflow-y:auto;max-height:100%}
.lob .bigb{width:100%;padding:18px;border-radius:16px;background:var(--acc);font-size:18px;font-weight:800}
.lob .bigb.alt{background:var(--panel2)}
.lob .stepc{background:var(--panel);border-radius:16px;padding:14px;width:100%;text-align:center;font-size:14px;color:#c4c4dd;line-height:1.45}
.lob .stepc b{color:#fff}.lob canvas{border-radius:8px;margin:8px auto 4px;background:#fff}
.lob .row2{display:flex;gap:8px;width:100%}.lob .row2>*{flex:1}
.lob input{font:inherit;font-size:18px;padding:12px;border-radius:12px;border:2px solid #3a3a56;background:#1d1d2b;color:#fff;text-align:center;user-select:text;-webkit-user-select:text;width:100%}
.lob .dg{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}
.lob .dg button{background:var(--panel);border-radius:14px;padding:14px 8px;font-weight:700;font-size:15px}
.lob .ok{color:#4ade80;font-weight:800}.lob .err{color:#f87171}
#duelBanner{width:100%;margin:0 0 14px;padding:14px;border-radius:16px;background:linear-gradient(135deg,#7c5cff,#22d3ee);font-weight:800;font-size:16px;text-align:left;display:flex;gap:12px;align-items:center}
#duelBanner small{display:block;font-weight:500;font-size:12px;opacity:.9}
`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();

/* ---- tiny offline QR code maker (byte mode, level L, versions 1–6) ---- */
const QR=(()=>{const TOT=[0,26,44,70,100,134,172],ECB=[0,7,10,15,20,26,18],NB=[0,1,1,1,1,1,2],AL=[0,0,18,22,26,30,34];
  const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z&255};
  const div=d=>{const r=Array(d).fill(0);r[d-1]=1;let root=1;for(let i=0;i<d;i++){for(let j=0;j<d;j++){r[j]=mul(r[j],root);if(j+1<d)r[j]^=r[j+1]}root=mul(root,2)}return r};
  const rem=(data,dv)=>{const r=Array(dv.length).fill(0);for(const b of data){const f=b^r.shift();r.push(0);dv.forEach((c,i)=>{r[i]^=mul(c,f)})}return r};
  function make(text){const bytes=[...new TextEncoder().encode(text)];let v=1;while(v<=6&&TOT[v]-ECB[v]*NB[v]<bytes.length+2)v++;if(v>6)return null;
    const cap=TOT[v]-ECB[v]*NB[v],bits=[];const put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>>i)&1)};put(4,4);put(bytes.length,8);bytes.forEach(b=>put(b,8));
    put(0,Math.min(4,cap*8-bits.length));while(bits.length%8)bits.push(0);const data=[];for(let i=0;i<bits.length;i+=8)data.push(parseInt(bits.slice(i,i+8).join(''),2));for(let p=0xEC;data.length<cap;p^=0xEC^0x11)data.push(p);
    const nb=NB[v],ec=ECB[v],per=cap/nb,dv=div(ec),blocks=[];for(let k=0;k<nb;k++){const d=data.slice(k*per,(k+1)*per);blocks.push([d,rem(d,dv)])}
    const cw=[];for(let i=0;i<per;i++)blocks.forEach(b=>cw.push(b[0][i]));for(let i=0;i<ec;i++)blocks.forEach(b=>cw.push(b[1][i]));
    const n=v*4+17,M=[...Array(n)].map(()=>Array(n).fill(0)),F=[...Array(n)].map(()=>Array(n).fill(false));const set=(x,y,d)=>{M[y][x]=d?1:0;F[y][x]=true};
    for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
    const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=n||y>=n)continue;const d=Math.max(Math.abs(dx),Math.abs(dy));set(x,y,d!==2&&d!==4)}};
    finder(3,3);finder(n-4,3);finder(3,n-4);if(v>=2){const p=AL[v];for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(p+dx,p+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}
    const fmt=mask=>{const dat=(1<<3)|mask;let r=dat;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);return((dat<<10)|r)^0x5412};
    const drawFmt=mask=>{const b=fmt(mask),g=i=>((b>>>i)&1)===1;for(let i=0;i<=5;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(let i=9;i<15;i++)set(14-i,8,g(i));
      for(let i=0;i<8;i++)set(n-1-i,8,g(i));for(let i=8;i<15;i++)set(8,n-15+i,g(i));set(8,n-8,true)};
    drawFmt(0);let i=0;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<n;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?n-1-vert:vert;if(!F[y][x]&&i<cw.length*8){M[y][x]=(cw[i>>>3]>>>(7-(i&7)))&1;i++}}}
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!F[y][x]&&(x+y)%2===0)M[y][x]^=1;drawFmt(0);return M}
  function draw(cv,text,px){const M=make(text);if(!M)return false;const n=M.length,q=3,s=Math.max(2,Math.floor(px/(n+2*q)));cv.width=cv.height=s*(n+2*q);const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.fillStyle='#000';
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(M[y][x])g.fillRect((x+q)*s,(y+q)*s,s,s);return true}
  return{make,draw}})();

/* ---- connection ---- */
const NET={ws:null,host:false,peers:0,first:'h',on:null,onPeers:null,score:[0,0],scoreKey:'',hostInfo:null,id:Math.random().toString(36).slice(2,10),roster:new Map(),pl:[],seed:1,playing:'',
  get name(){let n=store('pname');if(!n){n='Player '+this.id.slice(0,3).toUpperCase();store('pname',n)}return n},
  connect(url,host){this.close();this.host=host;this.peers=0;let ws;try{ws=new WebSocket(url)}catch(e){this.lost();return}this.ws=ws;
    ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}this.recv(m)};ws.onerror=()=>{};
    ws.onclose=()=>{if(this.ws===ws){this.ws=null;this.peers=0;this.roster=new Map();this.lost()}};ws.onopen=()=>{this.hello();if(this.onPeers)this.onPeers()}},
  close(){if(this.ws){const w=this.ws;this.ws=null;try{w.close()}catch(e){}}this.peers=0;this.roster=new Map()},
  send(m){if(this.ws&&this.ws.readyState===1)this.ws.send(JSON.stringify(m))},
  hello(){this.roster.set(this.id,{id:this.id,name:this.name,host:this.host});this.send({t:'hello',id:this.id,name:this.name,host:this.host})},
  get open(){return!!(this.ws&&this.ws.readyState===1)},get ready(){return this.open&&this.peers>=2&&this.roster.size>=2},
  players(){return[...this.roster.values()].sort((a,b)=>(b.host-a.host)||(a.id<b.id?-1:1))},
  nameOf(id){return(this.roster.get(id)||{name:'?'}).name},
  recv(m){if(m.t==='peer'){this.peers=m.n;this.roster=new Map();this.hello();this.send({t:'who'});clearTimeout(this._chk);
      this._chk=setTimeout(()=>{if(curG&&(curG.duel||curG.party)&&this.pl.some(id=>!this.roster.has(id)))friendLeft();if(this.onPeers)this.onPeers()},1200);if(this.onPeers)this.onPeers()}
    else if(m.t==='who'){this.hello()}
    else if(m.t==='hello'){this.roster.set(m.id,{id:m.id,name:String(m.name||'Player').slice(0,16),host:!!m.host});if(this.onPeers)this.onPeers()}
    else if(m.t==='start'){if(m.pl&&!m.pl.includes(this.id)){this.playing=`${this.nameOf(m.pl[0])} and ${this.nameOf(m.pl[1])} are playing ${(DUELS.find(d=>d.id===m.g)||{}).name||'a game'}`;if(curG===LOBBY&&this.onPeers)this.onPeers();return}openDuel(m.g,m.first,m.pl)}
    else if(m.t==='pstart'){if(m.pl.includes(this.id))openParty(m.g,m.pl,m.seed)}
    else if(m.t==='mv'){if(this.on)this.on(m.m,m.from)}
    else if(m.t==='lobby'){this.playing='';if(curG&&(curG.duel||curG.party))start(LOBBY,0);else if(curG===LOBBY&&this.onPeers)this.onPeers()}},
  lost(){if(curG&&(curG.duel||curG.party||curG===LOBBY)){if(curG===LOBBY&&this.onPeers)this.onPeers();else friendLeft(true)}}};
function friendLeft(conn){ovBox.innerHTML=`<div style="font-size:46px">📴</div><h3>${conn?'Connection lost':'A player left'}</h3><p>Make sure both phones are still on the same Wi-Fi.</p><div class="btns"></div>`;
  const b=ovBox.querySelector('.btns');$('button','pri',b,'Back to lobby').onclick=()=>start(LOBBY,0);$('button','',b,'Menu').onclick=goMenu;ov.classList.add('on')}
function openDuel(id,first,pl){const g=DUELS.find(d=>d.id===id);if(!g)return;NET.first=first;if(pl)NET.pl=pl;const k=NET.pl.slice().sort().join();if(k!==NET.scoreKey){NET.scoreKey=k;NET.score=[0,0]}NET.playing='';start(g,0)}
function startDuel(gid,opp){const f=Math.random()<.5?'h':'g',pl=[NET.id,opp];NET.send({t:'start',g:gid,first:f,pl});openDuel(gid,f,pl)}
function openParty(id,pl,seed){const g=PARTY.find(d=>d.id===id);if(!g)return;NET.pl=pl;NET.seed=seed;NET.playing='';start(g,0)}
function startParty(gid){const pl=NET.players().map(p=>p.id),seed=1+Math.floor(Math.random()*2e9);NET.send({t:'pstart',g:gid,pl,seed});openParty(gid,pl,seed)}
function backToLobby(){if(NET.host)NET.send({t:'lobby'});start(LOBBY,0)}
function endButtons(b,rematch){if(rematch)$('button','pri',b,'🔁 Rematch').onclick=rematch;$('button','',b,NET.host?'Choose another game':'Back to lobby').onclick=backToLobby;$('button','',b,'Leave').onclick=()=>{NET.close();goMenu()};ov.classList.add('on')}
function duelEnd(gid,seat,winner,msg){const win=winner===seat,draw=winner<0;if(!draw)NET.score[win?0:1]++;beep(win?880:draw?440:180,250);const opp=NET.nameOf(NET.pl[1-NET.pl.indexOf(NET.id)]);
  setTimeout(()=>{ovBox.innerHTML=`<div style="font-size:46px">${draw?'🤝':win?'🏆':'😵'}</div><h3>${draw?'Draw!':win?'You win!':opp+' wins'}</h3><p>${msg||''}<br>Score: you <b>${NET.score[0]}</b> – ${opp} <b>${NET.score[1]}</b></p><div class="btns"></div>`;
    endButtons(ovBox.querySelector('.btns'),()=>{const nf=NET.first==='h'?'g':'h';NET.send({t:'start',g:gid,first:nf,pl:NET.pl});openDuel(gid,nf,NET.pl)})},900)}
function partyEnd(gid,me,winner,msg,names){const win=winner===me,draw=winner<0;beep(win?880:draw?440:180,250);
  setTimeout(()=>{ovBox.innerHTML=`<div style="font-size:46px">${draw?'🤝':win?'🏆':'🎉'}</div><h3>${draw?'It’s a tie!':win?'You win!':names[winner]+' wins!'}</h3><p>${msg||''}</p><div class="btns"></div>`;
    endButtons(ovBox.querySelector('.btns'),NET.host?()=>startParty(gid):null)},900)}
const DUELS=[];
function duel(def){def.duel=true;def.levels=[];def.tag='b';def.init=function(st,lv,api,ctx){const role=NET.pl.indexOf(NET.id);if(role<0){start(LOBBY,0);return}const seat=(['h','g'][role]===NET.first)?0:1;NET.on=null;const opp=NET.nameOf(NET.pl[1-role]);
  const D={seat,send:m=>NET.send({t:'mv',m,from:NET.id}),onMove:f=>{NET.on=(m,from)=>{if(from===undefined||from===NET.pl[1-role])f(m)}},end:(w,msg)=>duelEnd(def.id,seat,w,msg),info:t=>api.info(`${t} · vs ${opp} <b>${NET.score[0]}</b>–<b>${NET.score[1]}</b>`)};
  if(!NET.ready){friendLeft(true);return}def.play(st,api,ctx,D)};DUELS.push(def)}
const myTurn=(t,D)=>t===D.seat?'Your turn':'Their turn…';

/* ---- LOBBY ---- */
const LOBBY={id:'lobby',name:'Play with a friend',icon:'👥',levels:[],
init(st,lv,api,ctx){
  const box=$('div','lob',st);const isApp=!!(window.AndroidHost&&AndroidHost.isApp&&AndroidHost.isApp());const served=location.protocol==='http:',secure=location.protocol==='https:';
  NET.on=null;api.info('Two phones · Wi-Fi · no internet needed');
  const pickIp=ips=>{const L=(ips||[]).filter(x=>x.ip&&!x.ip.startsWith('127.'));const score=x=>(/^(ap|swlan|softap|wlan1|wigig)/.test(x.n)?4:0)+(x.ip.startsWith('192.168.')?2:0)+(/^wlan/.test(x.n)?1:0);L.sort((a,b)=>score(b)-score(a));return L.length?L[0].ip:''};
  const esc=x=>String(x||'').replace(/([\\;,":])/g,'\\$1');
  function nameRow(){const r=$('div','row2',box);const inp=$('input','',r);inp.value=NET.name;inp.maxLength=16;inp.placeholder='Your name';const b=$('button','bigb alt',r,'Save name');b.style.flex='0 0 110px';b.style.padding='10px';
    b.onclick=()=>{store('pname',inp.value.trim().slice(0,16)||NET.name);NET.hello();b.textContent='Saved ✓'}}
  function playersBox(){const ps=NET.players();$('div','stepc',box,`<span class="ok">✅ ${ps.length} players connected</span><br>`+ps.map(p=>`${p.host?'👑':'📱'} ${p.name}${p.id===NET.id?' (you)':''}`).join('<br>'))}
  function games(){const ps=NET.players(),n=ps.length;const pg=PARTY.filter(g=>n>=g.min&&n<=g.max);
    if(pg.length){$('div','stepc',box,`<b>Everyone plays together</b> (${n} players)`);const dg=$('div','dg',box);pg.forEach(g=>{$('button','',dg,`${g.icon}<br>${g.name}<br><small style="color:#9a9ab5">${g.min}–${g.max} players</small>`).onclick=()=>startParty(g.id)})}
    $('div','stepc',box,n>2?'<b>2-player games</b> – you choose who to play':'<b>2-player games</b>');const dg2=$('div','dg',box);
    DUELS.forEach(d=>{$('button','',dg2,`${d.icon}<br>${d.name}`).onclick=()=>{const others=ps.filter(p=>p.id!==NET.id);if(others.length===1)return startDuel(d.id,others[0].id);pickOpp(d)}})}
  function pickOpp(d){NET.onPeers=null;box.innerHTML='';$('div','stepc',box,`Play <b>${d.icon} ${d.name}</b> against:`);NET.players().filter(p=>p.id!==NET.id).forEach(p=>{$('button','bigb',box,`📱 ${p.name}`).onclick=()=>{NET.onPeers=onP;startDuel(d.id,p.id)}});
    $('button','bigb alt',box,'Back').onclick=()=>{NET.onPeers=onP;render()}}
  function render(){box.innerHTML='';
    if(NET.ready){playersBox();if(NET.host)games();else $('div','stepc',box,NET.playing?`🎮 ${NET.playing}.<br>You’ll be in the next group game.`:'Waiting for the host to pick a game…');
      nameRow();$('button','bigb alt',box,'Disconnect').onclick=()=>{NET.close();if(isApp&&NET.host)AndroidHost.stopHost();render()};return}
    if(NET.open&&NET.host&&NET.hostInfo)return hostPanel(NET.hostInfo);
    nameRow();
    if(NET.open){$('div','stepc',box,'Connected – waiting for another phone…');return}
    if(served){$('div','stepc',box,'Connecting to the host phone…');NET.connect(`ws://${location.host}/ws`,false);return}
    if(isApp){$('div','stepc',box,'<b>All phones:</b> turn on <b>airplane mode</b>, then turn <b>Wi-Fi</b> back on (no internet needed).<br><br>One <b>Android</b> phone hosts. Everyone else (Android or iPhone, up to 8 phones) joins.');
      $('button','bigb',box,'📡 Host a game').onclick=()=>{box.innerHTML='';$('div','stepc',box,'Creating a private Wi-Fi network…<br>Allow the permission if asked.');window.onHostInfo=hostPanel;AndroidHost.startHost(true)};
      $('button','bigb alt',box,'📲 Join a friend').onclick=joinPanel;return}
    if(secure){$('div','stepc',box,'<b>To join a game:</b><br>1. The host opens the <b>Offline Arcade Android app</b> and taps <b>Host a game</b>.<br>2. Scan their <b>first QR code</b> with your <b>Camera</b> to join their Wi-Fi.<br>3. Scan their <b>second QR code</b> – the game opens in Safari, connected to them.<br><br><small>Hosting needs the Android app; iPhone, iPad and Mac can join.</small>');return}
    $('div','stepc',box,'To <b>host</b>, open this in the <b>Offline Arcade Android app</b>.<br><br>To <b>join</b>, connect to the host’s Wi-Fi and scan the second QR code on their screen – or type their address:');manual(box)}
  function manual(par){const r=$('div','row2',par);const inp=$('input','',r);inp.placeholder='e.g. 192.168.49.1';inp.inputMode='decimal';const b=$('button','bigb',r,'Join');b.style.flex='0 0 90px';b.style.padding='12px';
    b.onclick=()=>{const v=inp.value.trim();if(!v)return;const hp=v.includes(':')?v:v+':8080';msg.innerHTML='Connecting…';NET.connect(`ws://${hp}/ws`,false);ctx.after(()=>{if(!NET.open)msg.innerHTML='<span class="err">Couldn’t connect. Check both phones are on the same Wi-Fi.</span>'},4000)};const msg=$('div','',par)}
  function hostPanel(info){NET.hostInfo=info;window.onHostInfo=null;box.innerHTML='';if(info.mode==='error'){$('div','stepc',box,`<span class="err">${info.error}</span>`);return}
    const ip=pickIp(info.ips),port=info.port||8080,url=`http://${ip}:${port}/#join`;if(!NET.open)NET.connect(`ws://127.0.0.1:${port}/ws`,true);
    if(info.error)$('div','stepc',box,`<span class="err">${info.error}</span>`);
    if(info.ssid){const c=$('div','stepc',box,`<b>Step 1 – friend joins your Wi-Fi</b><br>Scan with the phone camera, or join network <b>${info.ssid}</b> (password <b>${info.pass||''}</b>)`);const q=$('canvas','',c);QR.draw(q,`WIFI:T:WPA;S:${esc(info.ssid)};P:${esc(info.pass)};;`,200)}
    else $('div','stepc',box,'<b>Step 1</b> – connect your friend’s phone to the <b>same Wi-Fi</b> as you (or to your phone’s hotspot).');
    const c2=$('div','stepc',box,`<b>Step 2 – open the game</b><br><b>iPhone:</b> scan this with the camera to play in Safari.<br><b>Android with the app:</b> tap “Join a friend”.`);const q2=$('canvas','',c2);
    if(ip)QR.draw(q2,url,200);else{q2.style.display='none';let tries=0;const re=()=>{if(curG!==LOBBY||NET.ready||NET.hostInfo!==info)return;let ips=[];try{ips=JSON.parse(AndroidHost.localIps())}catch(e){}if(pickIp(ips))hostPanel({...info,ips});else if(++tries<20)ctx.after(re,1000)};ctx.after(re,1000)}
    $('div','',c2,`<small>${ip?url.replace('/#join',''):'Finding this phone’s Wi-Fi address…'}</small>`);
    $('div','stepc',box,'⏳ Waiting for players… (up to 8 phones can join)');if(info.mode==='hotspot')$('button','bigb alt',box,'Use my current Wi-Fi / hotspot instead').onclick=()=>{AndroidHost.stopHost();NET.close();NET.hostInfo=null;window.onHostInfo=hostPanel;box.innerHTML='';AndroidHost.startHost(false)};
    $('button','bigb alt',box,'Cancel').onclick=()=>{NET.close();NET.hostInfo=null;AndroidHost.stopHost();render()}}
  function joinPanel(){box.innerHTML='';$('div','stepc',box,'<b>1.</b> Connect this phone to your friend’s Wi-Fi (scan their first QR code with the camera, or pick the network in Settings).<br><b>2.</b> Come back here and tap Connect.');
    const st2=$('div','',box);$('button','bigb',box,'🔗 Connect').onclick=()=>{const gw=AndroidHost.gateway();if(!gw){st2.innerHTML='<span class="err">Not connected to Wi-Fi yet.</span>';return}st2.textContent='Connecting to '+gw+'…';NET.connect(`ws://${gw}:8080/ws`,false);
      ctx.after(()=>{if(!NET.open)st2.innerHTML='<span class="err">No game found. Make sure your friend tapped “Host a game”, or type their address below.</span>'},4000)};
    $('div','stepc',box,'Or type the address shown under their QR code:');manual(box);$('button','bigb alt',box,'Back').onclick=render}
  const onP=()=>{if(curG===LOBBY)render()};NET.onPeers=onP;render();
}};
(function(){const m=document.getElementById('menu'),f=document.getElementById('filters');const b=document.createElement('button');b.id='duelBanner';
  b.innerHTML='<span style="font-size:30px">👥</span><span>Play with a friend<small>Two phones over Wi-Fi – works on a plane, no internet</small></span>';b.onclick=()=>start(LOBBY,0);m.insertBefore(b,f);
  if(location.protocol==='http:'&&/join/.test(location.hash))setTimeout(()=>start(LOBBY,0),0)})();

/* ---- DUEL GAMES ---- */
const LINES3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
duel({id:'d_ttt',name:'Tic-Tac-Toe',icon:'❌',play(st,api,ctx,D){const{w,h}=avail();const S=Math.min(w,h-60,420);const bd=$('div','ttt',st);bd.style.width=bd.style.height=S+'px';const stat=$('div','status',st);
  const B=Array(9).fill(-1),M=['❌','⭕'];let turn=0,done=false;const cells=[...Array(9)].map((_,i)=>{const c=$('div','',bd);c.style.fontSize=S/3*.55+'px';c.onclick=()=>{if(turn===D.seat&&mv(i,D.seat))D.send(i)};return c});
  function mv(i,p){if(done||p!==turn||B[i]>=0)return false;B[i]=p;turn=1-p;beep(450,40);const l=LINES3.find(l=>l.every(k=>B[k]===p));if(l){done=true;l.forEach(k=>cells[k].classList.add('w'))}else if(B.every(v=>v>=0))done=true;upd();if(done)D.end(l?p:-1);return true}
  function upd(){cells.forEach((c,i)=>c.textContent=B[i]<0?'':M[B[i]]);stat.textContent=done?'':myTurn(turn,D);D.info(`You are ${M[D.seat]}`)}D.onMove(i=>mv(i,1-D.seat));upd()}});

duel({id:'d_c4',name:'Four in a Row',icon:'🔴',play(st,api,ctx,D){const RW=6,CL=7,{w,h}=avail();const cs=Math.floor(Math.min((w-12)/CL,(h-60)/RW));const bd=$('div','c4',st);bd.style.gridTemplateColumns=`repeat(${CL},${cs}px)`;bd.style.gridAutoRows=cs+'px';
  const stat=$('div','status',st);const B=[...Array(RW)].map(()=>Array(CL).fill(-1)),H=Array(CL).fill(0);let turn=0,done=false;const dk=[];
  for(let r=0;r<RW;r++){dk.push([]);for(let c=0;c<CL;c++){const cl=$('div','cl',bd);cl.onclick=()=>{if(turn===D.seat&&mv(c,D.seat))D.send(c)};dk[r].push($('div','dk',cl))}}
  const line=(r,c,p)=>{for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){const cells=[[r,c]];for(const s of[1,-1]){let a=r+dr*s,b=c+dc*s;while(a>=0&&a<RW&&b>=0&&b<CL&&B[a][b]===p){cells.push([a,b]);a+=dr*s;b+=dc*s}}if(cells.length>=4)return cells}return null};
  function mv(c,p){if(done||p!==turn||H[c]>=RW)return false;const r=RW-1-H[c];B[r][c]=p;H[c]++;turn=1-p;beep(400,40);upd();dk[r][c].classList.add('dr');const l=line(r,c,p);if(l){done=true;l.forEach(([a,b])=>dk[a][b].classList.add('w'));D.end(p)}else if(H.every(v=>v>=RW)){done=true;D.end(-1)}stat.textContent=done?'':myTurn(turn,D);return true}
  function upd(){for(let r=0;r<RW;r++)for(let c=0;c<CL;c++)dk[r][c].className='dk'+(B[r][c]>=0?' p'+(B[r][c]+1):'');stat.textContent=myTurn(turn,D);D.info(`You are ${D.seat?'🟡':'🔴'}`)}D.onMove(c=>mv(c,1-D.seat));upd()}});

duel({id:'d_gomoku',name:'Five in a Row',icon:'⭕',play(st,api,ctx,D){const n=13,{w,h}=avail();const S=Math.min(w,h-50,480),u=S/n;const cv=$('canvas','',st);cv.width=cv.height=S;const g=cv.getContext('2d');const stat=$('div','status',st);
  const B=Array(n*n).fill(-1);let turn=0,done=false,last=-1,win=null;
  const line=(i,p)=>{const r=i/n|0,c=i%n;for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){const cells=[i];for(const s of[1,-1]){let a=r+dr*s,b=c+dc*s;while(a>=0&&a<n&&b>=0&&b<n&&B[a*n+b]===p){cells.push(a*n+b);a+=dr*s;b+=dc*s}}if(cells.length>=5)return cells}return null};
  function mv(i,p){if(done||p!==turn||B[i]>=0)return false;B[i]=p;last=i;turn=1-p;beep(400,40);win=line(i,p);if(win){done=true;D.end(p)}else if(B.every(v=>v>=0)){done=true;D.end(-1)}draw();return true}
  ctx.on(cv,'pointerdown',e=>{if(turn!==D.seat)return;const R=cv.getBoundingClientRect();const c=Math.floor((e.clientX-R.left)*(S/R.width)/u),r=Math.floor((e.clientY-R.top)*(S/R.height)/u);if(r>=0&&c>=0&&r<n&&c<n&&mv(r*n+c,D.seat))D.send(r*n+c)});
  function draw(){g.fillStyle='#d6a756';g.fillRect(0,0,S,S);g.strokeStyle='#7a5520';for(let k=0;k<n;k++){g.beginPath();g.moveTo(u/2,u/2+k*u);g.lineTo(S-u/2,u/2+k*u);g.stroke();g.beginPath();g.moveTo(u/2+k*u,u/2);g.lineTo(u/2+k*u,S-u/2);g.stroke()}
    B.forEach((v,i)=>{if(v<0)return;const x=(i%n)*u+u/2,y=(i/n|0)*u+u/2;g.fillStyle=v?'#f5f5f5':'#111';circ(g,x,y,u*.42);if(i===last){g.fillStyle='#ef4444';circ(g,x,y,u*.1)}});
    if(win){g.strokeStyle='#22c55e';g.lineWidth=4;win.forEach(i=>{g.beginPath();g.arc((i%n)*u+u/2,(i/n|0)*u+u/2,u*.45,0,7);g.stroke()});g.lineWidth=1}stat.textContent=done?'':myTurn(turn,D);D.info(`You are ${D.seat?'⚪':'⚫'}`)}
  D.onMove(i=>mv(i,1-D.seat));draw()}});

duel({id:'d_dots',name:'Dots & Boxes',icon:'🔳',play(st,api,ctx,D){const n=4,{w,h}=avail();const S=Math.min(w,h-60,440),pad=24,u=(S-pad*2)/n;const cv=$('canvas','',st);cv.width=cv.height=S;const g=cv.getContext('2d');const stat=$('div','status',st);
  const H=Array((n+1)*n).fill(-1),V=Array(n*(n+1)).fill(-1),own=Array(n*n).fill(-1);let turn=0,done=false;const CL=['#22d3ee','#f87171'];
  const sides=b=>{const r=b/n|0,c=b%n;return(H[r*n+c]>=0)+(H[(r+1)*n+c]>=0)+(V[r*(n+1)+c]>=0)+(V[r*(n+1)+c+1]>=0)};
  const boxesOf=(t,i)=>{if(t==='h'){const r=i/n|0,c=i%n;return[r>0?(r-1)*n+c:-1,r<n?r*n+c:-1].filter(x=>x>=0)}const r=i/(n+1)|0,c=i%(n+1);return[c>0?r*n+c-1:-1,c<n?r*n+c:-1].filter(x=>x>=0)};
  function mv(t,i,p){const A=t==='h'?H:V;if(done||p!==turn||A[i]>=0)return false;A[i]=p;let got=0;boxesOf(t,i).forEach(b=>{if(own[b]<0&&sides(b)===4){own[b]=p;got++}});if(!got)turn=1-p;beep(got?700:450,50);
    if(own.every(v=>v>=0)){done=true;const a=own.filter(v=>v===0).length,b=own.length-a;D.end(a===b?-1:a>b?0:1,`Boxes ${a} – ${b}`)}draw();return true}
  const P=(r,c)=>[pad+c*u,pad+r*u];
  ctx.on(cv,'pointerdown',e=>{if(turn!==D.seat||done)return;const R=cv.getBoundingClientRect();const x=(e.clientX-R.left)*(S/R.width),y=(e.clientY-R.top)*(S/R.height);let bm=null,bd=u*.35;
    H.forEach((v,i)=>{if(v>=0)return;const r=i/n|0,c=i%n;const[mx,my]=P(r,c+.5);const d=Math.hypot(x-mx,y-my);if(d<bd){bd=d;bm=['h',i]}});V.forEach((v,i)=>{if(v>=0)return;const r=i/(n+1)|0,c=i%(n+1);const[mx,my]=P(r+.5,c);const d=Math.hypot(x-mx,y-my);if(d<bd){bd=d;bm=['v',i]}});
    if(bm&&mv(bm[0],bm[1],D.seat))D.send(bm)});
  function draw(){g.fillStyle='#0b0b14';g.fillRect(0,0,S,S);own.forEach((o,b)=>{if(o<0)return;const r=b/n|0,c=b%n;g.fillStyle=CL[o]+'44';g.fillRect(pad+c*u+3,pad+r*u+3,u-6,u-6);g.fillStyle=CL[o];g.font=`800 ${u*.3}px system-ui`;g.textAlign='center';g.textBaseline='middle';g.fillText(o===D.seat?'You':'Friend',pad+c*u+u/2,pad+r*u+u/2)});
    g.lineCap='round';g.lineWidth=6;const ln=(v,a,b,x2,y2)=>{g.strokeStyle=v>=0?CL[v]:'#ffffff12';g.beginPath();g.moveTo(a,b);g.lineTo(x2,y2);g.stroke()};
    H.forEach((v,i)=>{const r=i/n|0,c=i%n;ln(v,...P(r,c),...P(r,c+1))});V.forEach((v,i)=>{const r=i/(n+1)|0,c=i%(n+1);ln(v,...P(r,c),...P(r+1,c))});g.fillStyle='#eef';for(let r=0;r<=n;r++)for(let c=0;c<=n;c++){const[a,b]=P(r,c);circ(g,a,b,5)}
    stat.textContent=done?'':myTurn(turn,D);D.info(`You <b style="color:${CL[D.seat]}">${own.filter(v=>v===D.seat).length}</b> Friend <b>${own.filter(v=>v===1-D.seat).length}</b>`)}
  D.onMove(m=>mv(m[0],m[1],1-D.seat));draw()}});

duel({id:'d_reversi',name:'Reversi',icon:'⚪',play(st,api,ctx,D){const{w,h}=avail();const S=Math.min(w,h-50,480);const bd=$('div','bd8 rv',st);bd.style.width=bd.style.height=S+'px';const stat=$('div','status',st);
  let B=Array(64).fill(0);B[27]=B[36]=-1;B[28]=B[35]=1;const val=s=>s===0?1:-1;let turn=0,done=false;const DR=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  const flips=(i,p)=>{if(B[i])return[];const r=i>>3,c=i&7,o=[];for(const[dr,dc]of DR){const L=[];let R=r+dr,C=c+dc;while(R>=0&&R<8&&C>=0&&C<8&&B[R*8+C]===-p){L.push(R*8+C);R+=dr;C+=dc}if(L.length&&R>=0&&R<8&&C>=0&&C<8&&B[R*8+C]===p)o.push(...L)}return o};
  const valid=p=>{const m=[];for(let i=0;i<64;i++)if(!B[i]&&flips(i,p).length)m.push(i);return m};
  const cells=[...Array(64)].map((_,i)=>{const d=$('div','',bd);d.onclick=()=>{if(turn===D.seat&&mv(i,D.seat))D.send(i)};return d});
  function mv(i,s){if(done||s!==turn)return false;const p=val(s),f=flips(i,p);if(!f.length)return false;f.forEach(j=>B[j]=p);B[i]=p;beep(400,40);
    if(valid(val(1-s)).length)turn=1-s;else if(!valid(p).length){done=true;const a=B.filter(v=>v===1).length,b=B.filter(v=>v===-1).length;D.end(a===b?-1:a>b?0:1,`Final ${a} – ${b}`)}else stat.dataset.pass='1';render();return true}
  function render(){const vm=done||turn!==D.seat?[]:valid(val(D.seat));cells.forEach((d,i)=>{d.innerHTML='';d.classList.toggle('dot',vm.includes(i));if(B[i])$('div','pc '+(B[i]>0?'bk':'wt'),d)});
    stat.textContent=done?'':(stat.dataset.pass?'(other player had to pass) ':'')+myTurn(turn,D);stat.dataset.pass='';const me=val(D.seat);D.info(`You ${me>0?'⚫':'⚪'} <b>${B.filter(v=>v===me).length}</b> Friend <b>${B.filter(v=>v===-me).length}</b>`)}
  D.onMove(i=>mv(i,1-D.seat));render()}});

duel({id:'d_checkers',name:'Checkers',icon:'⚫',play(st,api,ctx,D){const{w,h}=avail();const S=Math.min(w,h-50,480);const bd=$('div','bd8 ck',st);bd.style.width=bd.style.height=S+'px';const stat=$('div','status',st);
  let B=Array(64).fill(0);for(let i=0;i<64;i++){const r=i>>3,c=i&7;if((r+c)%2===1){if(r<3)B[i]=-1;else if(r>4)B[i]=1}}const sv=s=>s===0?1:-1;let turn=0,done=false,sel=-1;
  const at=(r,c)=>r>=0&&r<8&&c>=0&&c<8?r*8+c:-1;
  function gen(side){const out=[],simple=[];for(let i=0;i<64;i++){const p=B[i];if(Math.sign(p)!==side)continue;const r=i>>3,c=i&7,king=Math.abs(p)===2,drs=king?[-1,1]:[side===1?-1:1];
      for(const dr of drs)for(const dc of[-1,1]){const t=at(r+dr,c+dc);if(t>=0&&B[t]===0)simple.push({path:[i,t],caps:[]})}
      const dfs=(pos,path,caps)=>{let ext=false;const pr=pos>>3,pc=pos&7;for(const dr of drs)for(const dc of[-1,1]){const m=at(pr+dr,pc+dc),l=at(pr+2*dr,pc+2*dc);if(m<0||l<0)continue;
          if(Math.sign(B[m])===-side&&!caps.includes(m)&&(B[l]===0||l===i)){ext=true;const lr=l>>3;if(!king&&(side===1?lr===0:lr===7))out.push({path:[...path,l],caps:[...caps,m]});else dfs(l,[...path,l],[...caps,m])}}
        if(!ext&&caps.length)out.push({path,caps})};dfs(i,[i],[])}return out.length?out:simple}
  const disp=i=>D.seat===1?63-i:i;const cells=[];for(let d=0;d<64;d++){const el=$('div',((d>>3)+(d&7))%2?'dk2':'lt',bd);el.onclick=()=>tap(disp(d));cells.push(el)}
  function apply(m){const f=m.path[0],t=m.path[m.path.length-1];let p=B[f];B[f]=0;m.caps.forEach(c=>B[c]=0);if(p===1&&t>>3===0)p=2;if(p===-1&&t>>3===7)p=-2;B[t]=p}
  function mv(f,t,s){if(done||s!==turn)return false;const m=gen(sv(s)).find(m=>m.path[0]===f&&m.path[m.path.length-1]===t);if(!m)return false;apply(m);turn=1-s;sel=-1;beep(m.caps.length?300:450,50);
    if(!gen(sv(turn)).length){done=true;D.end(s,'No moves left for the other side')}render();return true}
  function tap(i){if(done||turn!==D.seat)return;const me=sv(D.seat);if(sel>=0){const f=sel;if(mv(f,i,D.seat)){D.send([f,i]);return}}
    const my=gen(me);if(Math.sign(B[i])===me&&my.some(m=>m.path[0]===i)){sel=i;render()}else if(Math.sign(B[i])===me)stat.textContent=my.length&&my[0].caps.length?'You must jump!':'That piece can’t move'}
  function render(){const me=sv(D.seat);const my=done||turn!==D.seat?[]:gen(me);const dests=sel>=0?my.filter(m=>m.path[0]===sel).map(m=>m.path[m.path.length-1]):[];
    cells.forEach((el,d)=>{const i=disp(d);el.innerHTML='';el.classList.toggle('dot',dests.includes(i));el.classList.toggle('sel',i===sel);const p=B[i];if(p){const pc=$('div','pc '+(p>0?'r':'k'),el,Math.abs(p)===2?'👑':'');pc.style.fontSize=S/8*.38+'px'}});
    stat.textContent=done?'':myTurn(turn,D);D.info(`You ${D.seat?'⚫':'🔴'} <b>${B.filter(v=>Math.sign(v)===me).length}</b> Friend <b>${B.filter(v=>Math.sign(v)===-me).length}</b>`)}
  D.onMove(m=>mv(m[0],m[1],1-D.seat));render()}});

duel({id:'d_chess',name:'Chess',icon:'♟️',play(st,api,ctx,D){const C=CHESS;let S={B:'rnbqkbnrpppppppp'.split('').concat(Array(32).fill('.'),'PPPPPPPPRNBQKBNR'.split('')),cast:{K:1,Q:1,k:1,q:1},ep:-1};
  const side=s=>s===0?'w':'b';let turn=0,done=false,sel=-1,last=null;const{w,h}=avail();const S0=Math.min(w,h-50,480);const bd=$('div','ch',st);bd.style.width=bd.style.height=S0+'px';const stat=$('div','status',st);
  const disp=d=>D.seat===1?63-d:d;const cells=[];for(let d=0;d<64;d++){const el=$('div',((d>>3)+(d&7))%2?'d':'l',bd);el.style.fontSize=S0/8*.78+'px';el.onclick=()=>tap(disp(d));cells.push(el)}
  function mv(f,t,s){if(done||s!==turn)return false;const m=C.legal(S,side(s)).find(x=>x.f===f&&x.t===t);if(!m)return false;const cap=S.B[t]!=='.'||m.ep;S=C.make(S,m);last=m;turn=1-s;sel=-1;beep(cap?300:450,60);
    const ms=C.legal(S,side(turn)),chk=C.attacked(S.B,C.kingSq(S.B,side(turn)),side(s));if(!ms.length){done=true;D.end(chk?s:-1,chk?'Checkmate!':'Stalemate')}render();return true}
  function tap(i){if(done||turn!==D.seat)return;const p=S.B[i];if(sel>=0&&mv(sel,i,D.seat)){D.send([last.f,last.t]);return}sel=p!=='.'&&C.col(p)===side(D.seat)?i:-1;render()}
  function render(){const lm=sel>=0?C.legal(S,side(D.seat)).filter(m=>m.f===sel):[];const tb=side(turn),chk=C.attacked(S.B,C.kingSq(S.B,tb),tb==='w'?'b':'w');
    cells.forEach((el,d)=>{const i=disp(d),p=S.B[i];el.innerHTML=p==='.'?'':`<span class="${C.isW(p)?'w':'b'}">${C.GL[p.toLowerCase()]}︎</span>`;el.className=((d>>3)+(d&7))%2?'d':'l';
      if(last&&(i===last.f||i===last.t))el.classList.add('lm');if(i===sel)el.classList.add('sl');if(chk&&p===(tb==='w'?'K':'k'))el.classList.add('ck');const m=lm.find(x=>x.t===i);if(m)el.classList.add(p!=='.'||m.ep?'cap':'mv')});
    stat.textContent=done?'':(chk?'Check! ':'')+myTurn(turn,D);D.info(`You are ${D.seat?'black':'white'}`)}
  D.onMove(m=>mv(m[0],m[1],1-D.seat));render()}});

duel({id:'d_mancala',name:'Mancala',icon:'🥜',play(st,api,ctx,D){let B=Array(14).fill(4);B[6]=B[13]=0;let turn=0,done=false,lastPit=-1;const box=$('div','mc',st);const stat=$('div','status',st);
  const P=s=>s===0?1:2,pits=s=>s===0?[0,1,2,3,4,5]:[7,8,9,10,11,12],store=s=>s===0?6:13;
  function sow(i,p){let s=B[i];B[i]=0;let k=i;while(s){k=(k+1)%14;if(k===(p===1?13:6))continue;B[k]++;s--}let again=k===(p===1?6:13);const mine=p===1?k<=5:(k>=7&&k<=12);
    if(mine&&B[k]===1&&B[12-k]>0){B[p===1?6:13]+=B[k]+B[12-k];B[k]=B[12-k]=0}const e1=B.slice(0,6).every(v=>!v),e2=B.slice(7,13).every(v=>!v);let over=false;
    if(e1||e2){for(let j=0;j<6;j++){B[6]+=B[j];B[j]=0;B[13]+=B[j+7];B[j+7]=0}over=true}return{again,over,last:k}}
  function mv(i,s){if(done||s!==turn||!pits(s).includes(i)||!B[i])return false;const r=sow(i,P(s));lastPit=r.last;beep(440,60);if(r.over){done=true;const a=B[store(D.seat)],b=B[store(1-D.seat)];render();D.end(B[6]===B[13]?-1:B[6]>B[13]?0:1,`Final ${a} – ${b}`);return true}
    if(!r.again)turn=1-s;render();return true}
  function render(){box.innerHTML='';const me=D.seat,op=1-me;const mid=$('div','mcr',box);$('div','store',mid,B[store(op)]);const inner=$('div','',mid);inner.style.cssText='display:flex;flex-direction:column;gap:10px';
    const tr=$('div','mcr',inner),br=$('div','mcr',inner);pits(op).slice().reverse().forEach(i=>$('div','pit'+(i===lastPit?' last':''),tr,B[i]));
    pits(me).forEach(i=>{const p=$('div','pit'+(!done&&turn===me&&B[i]?' my':' dim')+(i===lastPit?' last':''),br,B[i]);p.onclick=()=>{if(mv(i,me))D.send(i)}});$('div','store',mid,B[store(me)]);
    stat.textContent=done?'':myTurn(turn,D)+(turn===me?' – tap one of your pits (bottom row)':'');D.info(`You <b>${B[store(me)]}</b> – Friend <b>${B[store(op)]}</b>`)}
  D.onMove(i=>mv(i,1-D.seat));render()}});

duel({id:'d_uttt',name:'Ultimate Tic-Tac-Toe',icon:'#️⃣',play(st,api,ctx,D){const B=[...Array(9)].map(()=>Array(9).fill(0)),W=Array(9).fill(0);let act=-1,turn=0,done=false;
  const win=a=>{for(const l of LINES3)if(a[l[0]]>0&&a[l[0]]<3&&l.every(i=>a[i]===a[l[0]]))return a[l[0]];return a.every(v=>v)?3:0};
  const{w,h}=avail();const S=Math.min(w,h-50,460);const bd=$('div','utt',st);bd.style.width=bd.style.height=S+'px';const stat=$('div','status',st);
  const okMove=(b,c)=>!W[b]&&!B[b][c]&&(act<0||b===act||W[act]);
  const cells=[],boards=[];for(let b=0;b<9;b++){const bb=$('div','',bd);boards.push(bb);cells.push([]);for(let c=0;c<9;c++){const d=$('div','c',bb);d.style.fontSize=S/9*.55+'px';d.onclick=()=>{if(turn===D.seat&&mv(b,c,D.seat))D.send([b,c])};cells[b].push(d)}}
  function mv(b,c,s){if(done||s!==turn||!okMove(b,c))return false;B[b][c]=s+1;W[b]=win(B[b]);act=W[c]?-1:c;turn=1-s;beep(450,40);const r=win(W);const any=[...Array(81).keys()].some(k=>okMove(k/9|0,k%9));
    if(r||!any){done=true;render();D.end(r===1?0:r===2?1:-1,'');return true}render();return true}
  function render(){const M=['','❌','⭕'];for(let b=0;b<9;b++){boards[b].className=!done&&turn===D.seat&&[...Array(9).keys()].some(c=>okMove(b,c))?'act':'';cells[b].forEach((d,c)=>d.textContent=M[B[b][c]]);
      const ex=boards[b].querySelector('.big');if(ex)ex.remove();if(W[b]){const o=$('div','big',boards[b],W[b]===3?'➖':M[W[b]]);o.style.fontSize=S/3*.6+'px'}}
    stat.textContent=done?'':myTurn(turn,D)+(turn===D.seat?(act<0||W[act]?' – any open board':' – highlighted board'):'');D.info(`You are ${D.seat?'⭕':'❌'}`)}
  D.onMove(m=>mv(m[0],m[1],1-D.seat));render()}});

duel({id:'d_battle',name:'Battleships',icon:'🚢',play(st,api,ctx,D){const n=8,FLEET=[4,3,3,2,2];const{w,h}=avail();const big=Math.floor(Math.min(w,(h-60)*.62)/n),sm=Math.floor(big*.5);
  const Bm=Array(n*n).fill(0),ships=[];for(const L of FLEET)for(;;){const hz=rnd(2),r=rnd(hz?n:n-L+1),c=rnd(hz?n-L+1:n);const cs=[...Array(L).keys()].map(k=>hz?r*n+c+k:(r+k)*n+c);if(cs.every(i=>!Bm[i])){cs.forEach(i=>Bm[i]=ships.length+1);ships.push({cs,hits:0});break}}
  const myShot=Array(n*n).fill(0),enemy=Array(n*n).fill(0),theirShot=Array(n*n).fill(0);let turn=0,done=false,waiting=false,sunkE=0;
  const lbl=$('div','status',st);lbl.style.marginTop='0';const eb=$('div','bs',st);eb.style.gridTemplateColumns=`repeat(${n},${big}px)`;eb.style.gridAutoRows=big+'px';
  $('div','status',st,'Your fleet').style.marginTop='8px';const mb=$('div','bs',st);mb.style.gridTemplateColumns=`repeat(${n},${sm}px)`;mb.style.gridAutoRows=sm+'px';
  const ee=[],me=[];for(let i=0;i<n*n;i++){const d=$('div','',eb);d.style.fontSize=big*.5+'px';d.onclick=()=>fire(i);ee.push(d);me.push($('div','',mb))}
  const left=()=>ships.filter(s=>s.hits<s.cs.length).length;
  function render(){ee.forEach((d,i)=>{d.className=enemy[i]===1?'mis':enemy[i]===2?'hit':enemy[i]===3?'sunk':'';d.textContent=enemy[i]>=2?'🔥':''});me.forEach((d,i)=>d.className=theirShot[i]?(Bm[i]?'hit':'mis'):(Bm[i]?'sh':''));
    if(!done)lbl.textContent=turn===D.seat?(waiting?'Firing…':'Your turn – tap enemy waters to fire'):'Friend is aiming…';D.info(`Enemy ships <b>${5-sunkE}</b> · Yours <b>${left()}</b>`)}
  function fire(i){if(done||turn!==D.seat||waiting||enemy[i])return;waiting=true;D.send({k:'s',i});render()}
  D.onMove(m=>{if(m.k==='s'){if(turn===D.seat||done)return;const i=m.i;theirShot[i]=1;let r=0,cells=null;if(Bm[i]){const sh=ships[Bm[i]-1];sh.hits++;r=1;if(sh.hits===sh.cs.length){r=2;cells=sh.cs}}
      beep(r?200:500,r?250:80,r?'square':'triangle');const all=!left();D.send({k:'r',i,r,cells,all});turn=D.seat;if(all){done=true;render();D.end(1-D.seat,'They sank your whole fleet')}else render()}
    else if(m.k==='r'){waiting=false;enemy[m.i]=m.r?2:1;if(m.r===2){m.cells.forEach(c=>enemy[c]=3);sunkE++;lbl.textContent='💥 You sank a ship!'}beep(m.r?220:500,m.r?200:80,m.r?'square':'triangle');turn=1-D.seat;
      if(m.all){done=true;render();D.end(D.seat,'You sank their whole fleet')}else render()}});
  render()}});
