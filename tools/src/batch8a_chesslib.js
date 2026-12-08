/* shared chess rules for 2-player mode (copied from Chess) */
const CHESS=(()=>{const V={p:100,n:320,b:330,r:500,q:900,k:0};const GL={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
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
  return{V,GL,isW,col,attacked,legal,make,kingSq}})();
