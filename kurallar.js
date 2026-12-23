/*ENGINE*/
// Kart: 0..51, sayı = c%13 (0=As, 9=10, 10=Vale), renk = c/13 (0 maça, 1 kupa, 2 sinek, 3 karo)
const rk=c=>c%13,JK=10,C2=27,D10=48;
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function give(s){for(let i=0;i<4;i++)for(const p of[s.start,1-s.start])s.h[p].push(s.deck.pop())}
function deal(s){
  const r=rng(s.seed),d=[...Array(52).keys()];
  for(let i=51;i>0;i--){const j=Math.floor(r()*(i+1));[d[i],d[j]]=[d[j],d[i]]}
  s.seed=Math.floor(r()*2**31);
  s.pile=d.splice(0,4);
  if(rk(s.pile[3])===JK){const i=d.findIndex(c=>rk(c)!==JK);[s.pile[3],d[i]]=[d[i],s.pile[3]]}
  Object.assign(s,{deck:d,h:[[],[]],won:[[],[]],pp:[0,0],pn:[0,0],bl:[2,2],b:null,closed:3,cap:s.start,turn:s.start,phase:'play'});
  give(s);
}
function match(o,seed,rev,wins,start){
  const s={rev,seed,target:o.target,bluff:o.bluff,stake:o.stake||'',wins:wins||[0,0],score:[0,0],hand:1,start:start||0,last:null,ev:{k:'deal'}};
  deal(s);return s}
function take(s,p,pts){
  s.ev.hid=s.closed?s.pile.slice(0,3):[];s.ev.by=p;s.ev.pts=pts;
  s.won[p].push(...s.pile);s.pile=[];s.closed=0;s.cap=p;
  if(pts){s.pp[p]+=pts;s.pn[p]++}}
function after(s,next){
  s.turn=next;s.phase='play';
  if(s.h[0].length||s.h[1].length)return s;
  if(s.deck.length){give(s);return s}
  s.won[s.cap].push(...s.pile);s.pile=[];s.closed=0;
  const L={no:s.hand,rows:[],tot:[0,0]},add=(n,v)=>{L.rows.push([n,...v]);L.tot[0]+=v[0];L.tot[1]+=v[1]},
    w=f=>s.won.map(x=>x.filter(f).length),n=s.won.map(x=>x.length);
  L.n=n;
  add('Çok kart',[n[0]>26?3:0,n[1]>26?3:0]);add('Aslar',w(c=>rk(c)===0));add('Valeler',w(c=>rk(c)===JK));
  add('Sinek 2',w(c=>c===C2).map(x=>x*2));add('Karo 10',w(c=>c===D10).map(x=>x*3));add('Pişti ve blöf',s.pp);
  s.score=s.score.map((x,i)=>x+L.tot[i]);s.last=L;
  const[a,b]=s.score;
  if(Math.max(a,b)>=s.target&&a!==b){s.phase='won';s.win=a>b?0:1;s.wins[s.win]++}else s.phase='end';
  return s}
function act(o,p,a){
  const s=JSON.parse(JSON.stringify(o));s.rev++;
  if(a.k==='play'){
    const i=s.h[p].indexOf(a.c);if(s.phase!=='play'||s.turn!==p||i<0)return null;
    if(a.b){if(!s.bluff||s.pile.length!==1||!s.bl[p])return null;
      s.h[p].splice(i,1);s.bl[p]--;s.b={p,c:a.c};s.turn=1-p;s.phase='bluff';s.ev={k:'bluff',p};return s}
    s.h[p].splice(i,1);const top=s.pile.at(-1);s.pile.push(a.c);s.ev={k:'play',p,c:a.c};
    if(top!==undefined&&(rk(top)===rk(a.c)||rk(a.c)===JK)){
      s.ev.k='take';take(s,p,s.pile.length===2&&rk(top)===rk(a.c)?(rk(top)===JK?20:10):0)}
    return after(s,1-p)}
  if(a.k==='ans'){
    if(s.phase!=='bluff'||s.turn!==p)return null;
    const q=s.b.p,c=s.b.c,ok=rk(c)===rk(s.pile[0]);s.pile.push(c);s.b=null;
    s.ev={k:a.v?'trust':ok?'truth':'lie',p:q,c:a.v?null:c};
    take(s,a.v||ok?q:p,a.v?10:20);return after(s,p)}
  if(a.k==='next'){if(s.phase!=='end')return null;s.hand++;s.start=1-s.start;s.ev={k:'deal'};deal(s);return s}
  if(a.k==='again'){if(s.phase!=='won')return null;return match(s,s.seed,s.rev,s.wins,1-s.start)}
  return null}
function bot(s,p){
  if(s.phase==='bluff'){const t=rk(s.pile[0]),k=s.h[p].concat(...s.won).filter(c=>rk(c)===t).length;return{k:'ans',v:k>=3?false:Math.random()<.55}}
  const h=s.h[p],t=s.pile.at(-1),m=h.find(c=>t!==undefined&&rk(c)===rk(t));
  if(m!==undefined)return{k:'play',c:m,b:s.bluff&&s.pile.length===1&&s.bl[p]>0&&Math.random()<.3};
  const j=h.find(c=>rk(c)===JK);if(j!==undefined&&s.pile.length>3)return{k:'play',c:j};
  const seen=s.won.flat().concat(s.pile.slice(s.closed),h),v=c=>(rk(c)===JK?-9:0)+seen.filter(x=>rk(x)===rk(c)).length-(rk(c)===0||c===C2||c===D10?1.5:0);
  const c=[...h].sort((a,b)=>v(b)-v(a))[0];
  return{k:'play',c,b:s.bluff&&s.pile.length===1&&s.bl[p]>0&&Math.random()<.16}}
/*END*/
