{
const CFG={u:'https://tjkpbtlzepduuoamycqs.supabase.co',k:'sb_publishable_9bDBod20inkiu5NocAr91Q_uzZ0__Ui'};
const $=i=>document.getElementById(i),esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('pisti.'+k));localStorage.setItem('pisti.'+k,JSON.stringify(v))}catch{return null}};
const R=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],S=['♠\uFE0E','♥\uFE0E','♣\uFE0E','♦\uFE0E'];
const lab=c=>R[rk(c)]+S[c/13|0],SN=['maça','kupa','sinek','karo'];
const face=(c,x='',tag='div',at='')=>`<${tag} class="card ${(c/13|0)%2?'r':''} ${x}" ${at} aria-label="${SN[c/13|0]} ${R[rk(c)]}"><i>${R[rk(c)]}<s>${S[c/13|0]}</s></i><em>${S[c/13|0]}</em></${tag}>`;
const back=(x='',at='')=>`<div class="card back ${x}" ${at}></div>`;
const glass=on=>`<svg viewBox="-8 0 76 106" style="opacity:${on?1:.4}" aria-hidden="true"><use href="#glass"/></svg>`;
const SAY=['Öptüm 😘','Hadi ama 😴','Şansa bak! 😱','Blöfçü 😏','Ağlama 😂','Seni yerim ❤️','Rövanş isterim 😤','Çayları koy ☕'];
const STK=['Çayı demler','Bulaşıkları yıkar','10 dakika masaj yapar','Filmi kazanan seçer','Kahvaltıyı hazırlar','Tatlı ısmarlar'];

let me=0,mode=null,cur=null,shown=null,busy=false,queue=[],bl=false,seen=-1,mute=!!ls('mute');
let name=ls('name')||'',opt=ls('opt')||{target:101,bluff:true,stake:''};
let sb,user=null,mine=null,scr='wait',msg='',up=true,G=null,gid=null,P=[null,null],list=[],games=[],ch=null,online=false,lobby=false,chain=Promise.resolve(),off=false,wantAdd='';

/* ses */
let ac;const tone=(f,t=0,d=.12,v=.12,ty='triangle')=>{if(mute||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d)};
const snd={card:()=>tone(190,0,.07,.2),take:()=>[330,440].forEach((f,i)=>tone(f,i*.08)),pisti:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.09,.25,.16)),bad:()=>[300,230,170].forEach((f,i)=>tone(f,i*.14,.2,.14,'sawtooth')),turn:()=>tone(880,0,.12,.06)};
addEventListener('pointerdown',()=>{try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume()}catch{}},true);

/* durum */
const nm=p=>mode==='solo'?(p===me?name||'Sen':'Bilgisayar'):P[p]?.name||'Rakip';
function push(s){cur=s;queue.push(s);run()}
async function run(){
  if(busy)return;busy=true;
  while(queue.length){const s=queue.shift();
    try{await play(s)}catch(e){console.error(e)}
    shown=s;draw()}
  busy=false;botGo()}
async function play(s){
  const o=shown,e=s.ev;
  if(!o||$('table').hidden||s.rev!==o.rev+1||e.k==='deal')return;
  const mine=e.by===me;
  if(e.k==='bluff'){snd.card();return}
  if(e.k==='play'){snd.card();drawPile([...o.pile,e.c],o.closed,e.p);if(!s.pile.length||s.phase!=='play')await wait(700);return}
  if(!('by' in e))return;
  const c=e.c??null;
  drawHands(s,true);
  drawPile([...o.pile,c===null?-1:c],o.closed,e.k==='take'?e.p:-1);snd.card();await wait(e.k==='take'?480:300);
  const w=e.p===me?'':esc(nm(e.p));
  if(e.k==='take'&&e.pts)await boom(e.pts===20?'Çift pişti!':'Pişti!',`${mine?'Sana':esc(nm(e.by))} +${e.pts}`,mine);
  if(e.k==='trust')await boom('Yedi!',`${mine?'Sana':esc(nm(e.by))} +10, kart kapalı kaldı`,mine);
  if(e.k==='truth')await boom('Doğruymuş!',`${mine?'Sana':esc(nm(e.by))} +20`,mine);
  if(e.k==='lie')await boom('Blöf patladı!',`${mine?'Sana':esc(nm(e.by))} +20`,mine);
  if(e.k==='take'&&!e.pts)snd.take();
  $('pile').className=mine?'s0':'s1';await wait(390);$('pile').className='';$('pile').innerHTML='';
  if(mine&&e.hid?.length)bubble('Kapalı kartlar: '+e.hid.map(lab).join('  '),2600)}
async function boom(t,sub,good){
  good?snd.pisti():snd.bad();try{navigator.vibrate?.(good?[60,40,120]:200)}catch{}
  let d='';for(let i=0;i<32;i++){const a=i*Math.PI/16,r=i%2?37:49;d+=(i?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1)}
  $('boom').innerHTML=`<div><svg viewBox="0 0 100 100"><path d="${d}Z" fill="${good?'#1fc0b8':'#ff8fa3'}" stroke="#fff4ea" stroke-width="2"/></svg><span class="big">${t}<small>${sub}</small></span></div>`;
  $('boom').hidden=false;await wait(1500);$('boom').hidden=true}
let bt;function bubble(t,ms=2400){const b=$('bub');b.hidden=true;b.textContent=t;void b.offsetWidth;b.hidden=false;clearTimeout(bt);bt=setTimeout(()=>b.hidden=true,ms)}

/* çizim */
function drawPile(p,closed,who=-1){
  $('pile').innerHTML=p.map((c,i)=>{if(i<p.length-6)return'';
    const h=(c+1)*37%23-11,st=`style="--r:${h}deg;--x:${(c+1)*17%19-9}px;--y:${(c+1)*29%15-7}px"`,n=i===p.length-1&&who>=0?(who===me?'new0':'new1'):'';
    return i<closed||c<0?back(n,st):face(c,n,'div',st)}).join('')}
function drawHands(s,lock){
  const my=s.phase==='play'&&s.turn===me&&!lock;
  if(!my||s.pile.length!==1||!s.bl[me])bl=false;
  $('hand').className=bl?'bl':'';
  $('hand').innerHTML=s.h[me].map(c=>face(c,'','button',`data-a="card" data-c="${c}" ${my?'':'disabled'}`)).join('');
  $('opp').innerHTML=s.h[1-me].map(()=>back()).join('')}
function draw(){
  const s=shown;
  const T=mode&&s&&!lobby&&(mode==='solo'||gid);
  $('table').hidden=!T;$('home').hidden=!!T;
  if(!T){home();sheet();return}
  const you=1-me,bar=(p,x)=>`${glass(mode==='solo'||p===me||online)}<div class="nm"><b>${esc(nm(p))}</b><small>${s.won[p].length} kart, ${s.pn[p]} pişti</small></div><span class="big" aria-label="puan">${s.score[p]}</span>${x}`;
  $('b1').innerHTML=bar(you,'<button data-a="menu">Menü</button>');$('b0').innerHTML=bar(me,'');
  $('b1').classList.toggle('on',s.turn===you&&/play|bluff/.test(s.phase));$('b0').classList.toggle('on',s.turn===me&&/play|bluff/.test(s.phase));
  drawPile(s.b?[...s.pile,-1]:s.pile,s.closed,s.b?s.b.p:-1);
  drawHands(s);
  $('deck').innerHTML=s.deck.length?back()+s.deck.length:'Son kartlar';
  $('cnt').textContent=s.pile.length?`Yerde ${s.pile.length+(s.b?1:0)} kart`:'Yer boş';
  $('stake').textContent=`${s.target} puana, ${s.hand}. el`+(s.stake?`. Kaybeden: ${s.stake}`:'');
  const mine=s.turn===me;
  $('say').textContent=s.phase==='bluff'?(mine?`${nm(you)} kapalı attı, “pişti” diyor. İnanıyor musun?`:`${nm(you)} karar veriyor…`):s.phase==='play'?(mine?(bl?'Kapalı atacağın kartı seç':'Sıra sende'):`Sıra: ${nm(you)}`):'El bitti';
  const canB=s.bluff&&mine&&s.phase==='play'&&s.pile.length===1&&s.bl[me]>0;
  $('acts').innerHTML=s.phase==='bluff'&&mine?'<button class="go" data-a="yes">İnandım (ona 10)</button><button class="go" data-a="no" style="background:#ff8fa3">Yalan! (20 puanlık)</button>':
    (s.bluff?`<button data-a="bl" aria-pressed="${bl}" ${canB?'':'disabled'}>Kapalı at, blöf (${s.bl[me]})</button>`:'')+(mode==='net'?'<button data-a="talk">Laf at</button>':'')||'<span></span>';
  if(mine&&s.phase==='play'&&draw.r!==s.rev){draw.r=s.rev;snd.turn()}
  sheet()}
let panel=null;
function sheet(){
  const s=shown,el=$('sheet');let h='';
  if(panel==='rules')h=`<h2>Nasıl oynanır</h2><ul><li>Sıra sende olunca bir kart at. Yerdeki en üst kartla aynı sayıysa yeri alırsın. Vale (J) her şeyi alır.</li><li>Yerde tek kart varken aynısını atarsan pişti: 10 puan. Vale üstüne vale: 20 puan.</li><li>As 1, vale 1, sinek 2 iki puan, karo 10 üç puan, çok kart toplayana 3 puan.</li><li>Blöf: yerde tek kart varken kartı kapalı atıp “pişti” diyebilirsin (elde 2 hak). Rakip inanırsa 10 puan ve kartlar senin. “Yalan!” derse kart açılır: doğruysa sen, blöfse o 20 puan alır.</li><li>Yerde kalanlar son alana gider. Hedef puana ilk varan maçı kazanır.</li></ul><button class="go" data-a="close">Tamam</button>`;
  else if(panel==='menu')h=`<h2>Menü</h2><p>Kazanılan maçlar: ${esc(nm(0))} ${s.wins[0]}, ${esc(nm(1))} ${s.wins[1]}</p><button data-a="rules">Kurallar</button><button data-a="mute">Ses: ${mute?'kapalı':'açık'}</button><button data-a="new">Yeni maç kur</button><button data-a="exit">Ana ekrana dön</button><button class="go" data-a="close">Oyuna dön</button>`;
  else if(panel==='talk')h=`<h2>Laf at</h2><div class="row wrap">${SAY.map((t,i)=>`<button data-a="say" data-i="${i}">${t}</button>`).join('')}</div><button data-a="close">Vazgeç</button>`;
  else if(!$('table').hidden&&s?.last&&(/end|won/.test(s.phase)||seen===s.last.no)){
    const L=s.last,won=s.phase==='won',a=me,b=1-me;seen=L.no;
    h=`<h2>${won?(s.win===me?'Kazandın!':esc(nm(b))+' kazandı'):`${L.no}. el bitti`}</h2>`+
    (won&&s.stake?`<p class="note">${s.win===me?esc(nm(b)):'Sen'}, söz sözdür: <b>${esc(s.stake)}</b></p>`:'')+
    `<table><tr><th></th><th>${esc(nm(a))}</th><th>${esc(nm(b))}</th></tr>${L.rows.map(r=>`<tr><td>${r[0]}${r[0]==='Çok kart'?` (${L.n[a]}-${L.n[b]})`:''}</td><td>${r[1+a]}</td><td>${r[1+b]}</td></tr>`).join('')}<tr><td>Bu el</td><td>${L.tot[a]}</td><td>${L.tot[b]}</td></tr><tr class="t"><td>Toplam</td><td>${s.score[a]}</td><td>${s.score[b]}</td></tr></table>`+
    (won?`<p>Maçlar: ${s.wins[a]}-${s.wins[b]}</p><button class="go" data-a="again">Rövanş</button><button data-a="exit">Ana ekrana dön</button>`:`<button class="go" data-a="${s.phase==='end'?'next':'ack'}">Sonraki el</button>`)}
  el.hidden=!h;if(el._h!==h){el._h=h;el.innerHTML=h?`<div role="dialog">${h}</div>`:''}}
function opts(){return`<div><b>Kaç puana?</b><div class="row wrap" style="margin-top:6px">${[51,101,151].map(t=>`<button class="chip" data-a="tg" data-t="${t}" aria-pressed="${opt.target===t}">${t}</button>`).join('')}<button class="chip" data-a="obl" aria-pressed="${opt.bluff}">Blöflü</button></div></div>
<div><label for="stk">Kaybeden ne yapacak?</label><input id="stk" maxlength="60" placeholder="İstersen bir iddia yaz" value="${esc(opt.stake)}" style="margin:6px 0 8px"><div class="row wrap">${STK.map((t,i)=>`<button class="chip" data-a="stk" data-i="${i}">${t}</button>`).join('')}</div></div>`}
function home(){
  let h;const el=$('hbody'),er=msg?`<p class="err" role="alert">${esc(msg)}</p>`:'',solo='<button data-a="solo0">Tek başına alıştırma</button><button data-a="rules">Kurallar</button>';
  if(lobby==='solo')h=`<p class="lead">Bilgisayara karşı alıştırma</p>${opts()}<button class="go" data-a="solo">Başla</button><button data-a="exit">Geri</button>`;
  else if(mode==='net')h=`<div class="seats">${[me,1-me].map(p=>`<div class="seat">${glass(p===me||online)}<b>${esc(nm(p))}</b><small>${p===me?'Sen':online?'Masada':'Şu an masada değil'}</small></div>`).join('')}</div>${er}${opts()}<button class="go" data-a="start">Kartları dağıt</button><button data-a="exit">Geri</button>`;
  else if(scr==='auth')h=`<p class="lead">İki telefon, bir masa. Pişti yap, blöf at, kaybeden çayı demlesin.</p><form id="af" style="display:grid;gap:12px">${up?`<label for="nm">Adın<input id="nm" maxlength="16" autocomplete="nickname" required value="${esc(name)}"></label>`:''}<label for="em">E-posta<input id="em" type="email" autocomplete="email" required></label><label for="pw">Şifre (en az 6 karakter)<input id="pw" type="password" minlength="6" required autocomplete="${up?'new':'current'}-password"></label>${er}<button class="go">${up?'Kaydol':'Giriş yap'}</button></form><button data-a="flip">${up?'Hesabım var, giriş yap':'Hesabım yok, kaydol'}</button>${solo}`;
  else if(scr==='main'){
    const row=(f,b,s)=>`<div class="row fr"><div><b>${esc(f.name)}</b><small>${s}</small></div>${b}</div>`,
      st=f=>{const g=games.find(g=>g.p0===f.id||g.p1===f.id),s=g?.state;if(!s)return'Henüz maç yok';const m=g.p0===user.id?0:1;return/play|bluff/.test(s.phase)?(s.turn===m?'Sıra sende':'Sıra onda')+`, ${s.score[m]}-${s.score[1-m]}`:`Maçlar: ${s.wins[m]}-${s.wins[1-m]}`};
    const inn=list.filter(f=>!f.ok&&!f.out),ok=list.filter(f=>f.ok),out=list.filter(f=>f.out&&!f.ok);
    h=`<div class="seat"><small>${esc(mine.name)}, senin ID'n</small><div class="big code">${esc(mine.code)}</div><button data-a="inv" style="margin-top:8px">Davet linkimi kopyala</button></div>
    <div><label for="fc">Arkadaşının ID'si</label><div class="row" style="margin-top:6px"><input id="fc" maxlength="8" autocapitalize="characters" autocomplete="off" placeholder="Örnek: K7MPQ2" value="${esc(wantAdd)}"><button class="go" data-a="add">Ekle</button></div></div>${er}
    ${inn.map(f=>row(f,`<button class="go" style="min-height:46px" data-a="acc" data-f="${esc(f.id)}">Kabul et</button><button data-a="rej" data-f="${esc(f.id)}">Sil</button>`,'Seni eklemek istiyor')).join('')}
    ${ok.map(f=>row(f,`<button class="go" data-a="play" data-f="${esc(f.id)}">Oyna</button>`,st(f))).join('')}
    ${out.length?`<p class="note">${out.length} isteğin onay bekliyor.</p>`:''}${list.length?'':'<p class="note">Henüz arkadaşın yok. ID\'ni gönder ya da onun ID\'sini yukarı yaz.</p>'}
    ${solo}<button data-a="out">Çıkış yap</button>`}
  else h=`<p class="lead">Bağlanıyor…</p>${er}${er?'<button class="go" data-a="retry">Tekrar dene</button>':''}${solo}`;
  if(el._h===h)return;
  const keep={};el.querySelectorAll('input').forEach(i=>keep[i.id]=i.value);
  const f=document.activeElement,id=f?.id;el._h=h;el.innerHTML=h;
  for(const k in keep)if($(k)&&el.contains($(k))&&!(k==='fc'&&wantAdd==='')&&k!=='stk')$(k).value=keep[k];
  if(id&&$(id)&&el.contains($(id)))$(id).focus()}
document.addEventListener('input',e=>{if(e.target.id==='nm'){name=e.target.value.trim();ls('name',name)}if(e.target.id==='fc')wantAdd=e.target.value;if(e.target.id==='stk'){opt.stake=e.target.value.trim();ls('opt',opt)}});

/* hamle */
function go(a){if(busy||queue.length)return;const n=cur&&act(cur,me,a);if(n)commit(n)}
function commit(n){
  if(mode==='solo'){push(n);ls('solo',n);return}
  const id=gid;G=n;push(n);chain=chain.then(()=>save(id,n))}
async function save(id,n){
  for(let t=0;;t++){
    const{data,error}=await sb.from('games').update({state:n,rev:n.rev}).eq('id',id).eq('rev',n.rev-1).select('rev');
    if(!error&&data.length)return;
    if(!error){const g=await sb.from('games').select('*').eq('id',id).single();
      if(g.data&&g.data.rev>=n.rev&&sig(g.data.state)===sig(n))return;
      if(g.data&&id===gid){G=g.data.state;queue=[];cur=G;shown=G;lobby=!G;draw();bubble('Masa yenilendi, tekrar dene.')}
      if(g.data)return}
    if(t>4){bubble('Bağlantı koptu, hamle gitmedi. İnternetini kontrol et.',5000);return}
    await wait(900*(t+1))}}
let btm;function botGo(){clearTimeout(btm);if(mode!=='solo'||!cur||cur.turn===me||!/play|bluff/.test(cur.phase))return;
  btm=setTimeout(()=>{if(mode==='solo'&&!busy&&cur.turn!==me){const n=act(cur,1-me,bot(cur,1-me));if(n)commit(n)}},cur.phase==='bluff'?1500:1000)}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;
  if(a==='card'){const c=+b.dataset.c,x=bl;bl=false;go({k:'play',c,b:x});return}
  if(a==='yes'||a==='no')return go({k:'ans',v:a==='yes'});
  if(a==='next'||a==='again'){seen=-1;return go({k:a})}
  if(a==='ack'){seen=-1;sheet();return}
  if(a==='bl'){bl=!bl;draw();return}
  if(a==='menu'||a==='rules'||a==='talk'){panel=a;sheet();return}
  if(a==='close'){panel=null;sheet();return}
  if(a==='mute'){mute=!mute;ls('mute',mute);sheet();return}
  if(a==='say'){const r={i:+b.dataset.i};ch?.send({type:'broadcast',event:'say',payload:{i:r.i}});panel=null;sheet();bubble('Sen: '+SAY[r.i],1500);return}
  if(a==='tg')opt.target=+b.dataset.t;if(a==='obl')opt.bluff=!opt.bluff;if(a==='stk')opt.stake=STK[b.dataset.i];
  if(/^(tg|obl|stk)$/.test(a)){ls('opt',opt);if($('stk'))$('stk').value=opt.stake;home();return}
  const seed=Math.floor(Math.random()*2**31);
  if(a==='solo0'){msg='';me=0;const o=ls('solo');if(o?.phase){mode='solo';lobby=false;cur=shown=o;draw();botGo()}else{lobby='solo';home()}return}
  if(a==='solo'){mode='solo';me=0;lobby=false;shown=null;const n=match(opt,seed,(cur?.rev||0)+1,ls('solo')?.wins);ls('solo',n);push(n);return}
  if(a==='start'){lobby=false;shown=null;commit(match(opt,seed,(G?.rev||0)+1,G?.wins,G?1-G.start:0));return}
  if(NET[a])return void NET[a](b);
  if(a==='new'){panel=null;lobby=mode==='solo'?'solo':true;draw();return}
  if(a==='exit'){leave();draw();if(user)load()}});

/* online */
const sig=s=>s&&[s.rev,s.turn,s.phase,s.pile,s.h,s.score]+'';
const say=t=>{msg=t;home()};
function leave(){panel=null;clearTimeout(btm);mode=null;lobby=false;gid=null;G=null;queue=[];cur=shown=null;online=false;msg='';if(ch){sb.removeChannel(ch);ch=null}}
function incoming(row){
  const s=row?.state;if(!s||row.id!==gid||G&&(s.rev<G.rev||s.rev===G.rev&&sig(s)===sig(G)))return;
  const old=G;G=s;if(lobby&&old&&s.ev.k!=='deal'){cur=shown=s;return}
  if(lobby||s.ev.k==='deal'&&s.hand===1){lobby=false;shown=null}push(s)}
async function pull(){if(!gid)return;const id=gid,{data}=await sb.from('games').select('*').eq('id',id).gt('rev',G?.rev||0).maybeSingle();if(data)incoming(data)}
async function load(){
  if(!user)return;
  const[f,p,g]=await Promise.all([sb.from('friends').select('*'),sb.from('players').select('*'),sb.from('games').select('*')]);
  if(f.error||p.error||g.error){if(scr!=='main'){scr='wait';say(/relation|schema cache|find the table/i.test(f.error?.message||p.error?.message||'')?'Veritabanı kurulmamış: kurulum.sql metnini SQL Editor içinde çalıştır.':'Bağlanılamadı. İnternetini kontrol et.')}return}
  mine=p.data.find(x=>x.id===user.id);
  if(!mine){const m=await sb.rpc('save_me',{n:user.user_metadata?.name||name||'Oyuncu'});if(m.error){scr='wait';say('Profil açılamadı, tekrar dene.');return}mine=m.data}
  name=mine.name;ls('name',name);games=g.data;
  list=f.data.map(x=>{const id=x.a===user.id?x.b:x.a;return{id,ok:x.ok,out:x.a===user.id,name:p.data.find(q=>q.id===id)?.name||'?'}});
  scr='main';if(!mode)home()}
function live(){
  sb.channel('me-'+user.id).on('postgres_changes',{event:'*',schema:'public',table:'friends'},()=>load())
    .on('postgres_changes',{event:'*',schema:'public',table:'games'},e=>{const n=e.new;if(!n?.id)return;const i=games.findIndex(g=>g.id===n.id);i<0?games.push(n):games[i]=n;n.id===gid?incoming(n):!mode&&home()}).subscribe()}
async function enter(u){user=u;msg='';scr='wait';home();await load();live()}
const trErr=e=>{const m=(e.code||'')+' '+e.message;return/already|user_already/i.test(m)?'Bu e-posta kayıtlı. “Hesabım var” ile giriş yap.':/invalid login|invalid_cred/i.test(m)?'E-posta ya da şifre yanlış.':/not.confirmed/i.test(m)?'Supabase içinde “Confirm email” kapatılmamış.':/weak|password/i.test(m)?'Şifre çok zayıf, daha uzun bir şifre dene.':/invalid.*email|email.*invalid/i.test(m)?'E-posta adresi geçersiz.':/not.authorized|sending/i.test(m)?'Supabase içinde “Confirm email” kapatılmamış.':/rate/i.test(m)?'Çok denendi, biraz bekleyip tekrar dene.':/api key|jwt/i.test(m)?'Anahtar hatalı görünüyor.':'Olmadı: '+e.message};
document.addEventListener('submit',async e=>{
  e.preventDefault();if(e.target.id!=='af')return;const b=e.target.querySelector('button'),email=$('em').value.trim(),password=$('pw').value,n=$('nm')?.value.trim();
  if(up&&!n)return say('Adını yaz.');b.disabled=true;b.textContent='Bekle…';
  const{data,error}=up?await sb.auth.signUp({email,password,options:{data:{name:n}}}):await sb.auth.signInWithPassword({email,password});
  b.disabled=false;b.textContent=up?'Kaydol':'Giriş yap';
  if(error)return say(trErr(error));
  if(!data.session)return say('Kayıt alındı ama giriş açılmadı. Supabase içinde “Confirm email” kapalı olmalı.');
  enter(data.user)});
const NET={
  flip(){up=!up;say('')},
  retry(){msg='';user?load():boot()},
  async add(){const c=$('fc').value.trim();if(!c)return;const{data,error}=await sb.rpc('add_friend',{c});
    if(!error&&/istek|arkadas/.test(data)){wantAdd='';$('fc').value=''}
    bubble(error?'Eklenemedi, tekrar dene.':{yok:'Bu ID bulunamadı.',kendin:'Bu senin kendi ID\'n.',zaten:'Zaten arkadaşsınız.',arkadas:'Artık arkadaşsınız!',istek:'İstek gitti, onaylaması lazım.'}[data]);load()},
  async acc(b){await sb.rpc('answer_friend',{f:b.dataset.f,yes:true});load()},
  async rej(b){await sb.rpc('answer_friend',{f:b.dataset.f,yes:false});load()},
  async inv(){const l=location.origin+location.pathname+'#'+mine.code;
    try{await navigator.clipboard.writeText(l);bubble('Link kopyalandı, arkadaşına gönder.')}catch{prompt('Linki kopyala:',l)}},
  async out(){await sb.auth.signOut();sb.removeAllChannels();user=mine=null;list=[];games=[];scr='auth';up=false;say('')},
  async play(b){
    b.disabled=true;const f=list.find(x=>x.id===b.dataset.f),{data,error}=await sb.rpc('open_game',{f:f.id});b.disabled=false;
    if(error)return say('Masa açılamadı, tekrar dene.');
    mode='net';msg='';seen=-1;gid=data.id;me=data.p0===user.id?0:1;P=[];P[me]={name:mine.name};P[1-me]={name:f.name};
    G=data.state;cur=shown=G;lobby=!G;draw();
    ch=sb.channel('g-'+gid,{config:{presence:{key:user.id}}});
    const c=ch;c.on('broadcast',{event:'say'},e=>{const x=SAY[e.payload?.i];if(x)bubble(`${nm(1-me)}: ${x}`)})
      .on('presence',{event:'sync'},()=>{if(c!==ch)return;const o=Object.keys(c.presenceState()).some(k=>k!==user.id);if(o!==online){online=o;if(!busy)draw()}})
      .subscribe(s=>{if(s==='SUBSCRIBED'){c.track({in:1});pull()}})}
};
setInterval(()=>{if(!document.hidden)gid?pull():user&&!mode&&scr==='main'&&load()},5000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){pull();if(user&&!mode)load()}});
async function boot(){
  scr='wait';home();
  sb=supabase.createClient(CFG.u,CFG.k);
  const{data}=await sb.auth.getSession();
  if(data.session)return enter(data.session.user);
  scr='auth';home()}
if(/^#[A-Z0-9]{6}$/i.test(location.hash))wantAdd=location.hash.slice(1).toUpperCase();
if(location.hash)history.replaceState(null,'',location.pathname);
draw();boot();
}
