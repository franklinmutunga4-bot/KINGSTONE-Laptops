// ===== filters =====
try{
// Extra shop filters, in order of importance
(()=>{const box=document.getElementById('filters'),E=id=>document.getElementById(id);
const sel=(id,label,opts,wide)=>`<label class="${wide?'wide':''}">${label}<select id="${id}">${opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label>`;
const any=['','Any'],gb=a=>[any,...a.map(n=>[n,n>=1024?n/1024+'TB':n+'GB'])];
box.insertAdjacentHTML('afterbegin',sel('ftype','Shop for',[['','Everything'],['laptop','All laptops'],['gaming','Gaming laptops'],['business','Business laptops'],['notebook','Notebooks'],['desktop','Desktops'],['monitor','Screen monitors'],['accessory','All accessories'],['charger','Laptop chargers'],['battery','Laptop batteries'],['screen','Laptop screens']],1));
const price=E('max').closest('label'),screen=E('screen').closest('label');price.classList.add('wide');
E('ftype').closest('label').after(price);screen.classList.add('wide');
price.insertAdjacentHTML('afterend',sel('fcond','Condition',[any,['new','Brand new'],['refurb','Refurbished only']],1)+sel('fram','RAM (at least)',gb([4,8,16,32,64]))+sel('fssd','Storage (at least)',gb([128,256,512,1024,2048])));
box.append(screen);box.insertAdjacentHTML('beforeend','<fieldset class="wide"><legend>Year</legend><div>'+sel('yfrom','From',[any])+sel('yto','To',[any])+'</div></fieldset>');
const meta=id=>window.META?.[id]||{},type=m=>m.type||'notebook',pc=t=>['gaming','business','notebook','desktop'].includes(t);
window.match=id=>{const m=meta(id),t=type(m),v=k=>E(k).value,w=v('ftype');
 if(w&&!(w=='laptop'?['gaming','business','notebook'].includes(t):w=='accessory'?['charger','battery','screen'].includes(t):t==w))return false;
 if(v('fcond')&&(m.cond||'new')!=v('fcond'))return false;
 if(+v('fram')&&!(+m.ram>=+v('fram')))return false;if(+v('fssd')&&!(+m.storage>=+v('fssd')))return false;
 if(+v('yfrom')&&!(+m.year>=+v('yfrom')))return false;if(+v('yto')&&!(m.year&&+m.year<=+v('yto')))return false;return true};
window.spec=(x,end='',start='')=>{const p=P.find(p=>p[1]==x.n);return p&&!pc(type(meta(p[2])))?'':start+x.r+' RAM, '+x.s+end};
const fill=()=>{const m=E('max');m.style.setProperty('--p',(m.value-m.min)/(m.max-m.min||1)*100+'%')};
box.addEventListener('input',()=>{fill();grid()});box.addEventListener('change',grid);
window.setupFilters=()=>{const c=P.map((p,i)=>cost(i)),m=E('max'),hi=c.length?Math.max(...c):0,lo=c.length?Math.min(...c):0;
 m.step=1000;m.min=hi-Math.ceil((hi-lo)/1000)*1000;m.max=m.value=hi;fill();
 const years=[...new Set(Object.values(window.META||{}).map(x=>+x.year).filter(Boolean))].sort((a,b)=>b-a);
 for(const id of ['yfrom','yto']){E(id).innerHTML='<option value="">Any</option>'+years.map(y=>`<option>${y}</option>`).join('');if(window.label&&E(id).dataset.own)label(E(id))}};
new MutationObserver(()=>document.querySelectorAll('#grid .card').forEach(c=>c.classList.toggle('nopc',!pc(type(meta(P[c.dataset.i]?.[2])))))).observe(E('grid'),{childList:true});
// the filters open as their own bottom sheet
document.head.insertAdjacentHTML('beforeend',`<style>#fsheet{margin:auto auto 0;width:min(520px,100%);max-width:100%;max-height:88dvh;padding:0;border:0;border-radius:26px 26px 0 0;background:#f4f5f8}
#fsheet[open]{display:flex;flex-direction:column}#fsheet header,#fsheet footer{all:unset;display:flex;gap:10px;align-items:center;padding:14px 16px;background:#fff}#fsheet header b{margin-right:auto;font:800 22px 'Bricolage Grotesque'}#fsheet header::before{content:none}
#fsheet #filters{display:grid!important;grid-template-columns:1fr 1fr;gap:10px;margin:0;padding:14px;overflow:auto;font-size:14px}#fsheet footer button{flex:1;padding:14px}#freset{background:#eef0f4;color:#101828}</style>`);
document.body.insertAdjacentHTML('beforeend','<dialog id="fsheet"><header><b>Filters</b><button type="button" id="freset">Reset</button></header><footer><button type="button" id="fdone"></button></footer></dialog>');
const d=E('fsheet'),count=()=>{const n=document.querySelectorAll('#grid .card').length;E('fdone').textContent='Show '+n+(n==1?' item':' items')};
d.querySelector('footer').before(box);new MutationObserver(count).observe(E('grid'),{childList:true});
E('filterBtn').onclick=()=>{count();d.showModal()};E('fdone').onclick=()=>d.close();
E('freset').onclick=()=>{box.querySelectorAll('select').forEach(s=>{s.selectedIndex=0;if(s.dataset.own)label(s)});E('max').value=E('max').max;fill();grid()};
enhance();setupFilters()})();

}catch(e){console.error("filters",e)};

// ===== holidays =====
try{
// Kenyan holiday decorations: switch on and off by the date in Nairobi. Preview with ?holiday=newyear
(()=>{
// Moon-based dates are estimates: change them here once officially announced
const MOVING={fitr:['2027-03-10','2028-02-27'],adha:['2027-05-17','2028-05-05'],diwali:['2027-10-29','2028-10-17']};
const FLAG=['#111111','#c8102e','#007a3d','#e9b949'],PARTY=['#ff2d75','#ffb400','#00c2ff','#7c4dff','#19d27c'];
// key:[greeting, effect, colours, pieces]
const H={newyear:['Happy New Year!','fire',PARTY],goodfriday:['A blessed Good Friday','fall',['#fff'],['🕊️','🤍']],easter:['Happy Easter!','fall',PARTY,['🌸','🥚','🐣','🦋']],
labour:['Happy Labour Day!','fall',PARTY,['🛠️','👷🏾','⭐','🎉']],madaraka:['Happy Madaraka Day!','fire',FLAG,['🇰🇪']],mazingira:['Happy Mazingira Day: plant a tree','fall',FLAG,['🍃','🌿','🌱','🌳']],
mashujaa:['Happy Mashujaa Day, to our heroes','fire',FLAG,['🇰🇪','⭐']],jamhuri:['Happy Jamhuri Day!','fire',FLAG,['🇰🇪']],fitr:['Eid Mubarak!','rise',PARTY,['🌙','⭐','🏮','✨']],adha:['Eid al-Adha Mubarak!','rise',PARTY,['🌙','🕌','🏮','✨']],
diwali:['Happy Diwali!','fire',PARTY,['🪔','✨']],xmas:['Merry Christmas!','fall',PARTY,['❄️','⭐','🎁','🎄']],boxing:['Happy Boxing Day!','fall',PARTY,['🎁','🎀','❄️','🎉']],valentine:['Happy Valentine’s Day!','rise',['#ff2d75','#c8102e','#ff8fab'],['❤️','💕','🌹','💝']],women:['Happy Women’s Day!','fall',['#7c4dff','#ff2d75'],['🌷','💜','🌸']],mother:['Happy Mother’s Day!','rise',['#ff2d75','#ffb400'],['💐','🌸','💖']],father:['Happy Father’s Day!','fall',['#2447f5','#0c1330'],['👔','⭐','🏆']],child:['Day of the African Child','rise',PARTY,['🎈','🪁','⭐']],halloween:['Happy Halloween!','fall',['#ff7a00','#5b2a86'],['🎃','🦇','👻']],blackfriday:['Black Friday deals are on!','fall',['#111111','#e9b949'],['🏷️','🛍️','✨']],season:['Happy holidays!','fall',PARTY,['❄️','✨']]};
const add=(d,n)=>new Date(+d+n*864e5),iso=d=>d.toISOString().slice(0,10);
function easter(y){const a=y%19,b=y/100|0,c=y%100,h=(19*a+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(c/4|0)-h-c%4)%7,n=h+l-7*((a+11*h+22*l)/451|0)+114;return new Date(Date.UTC(y,(n/31|0)-1,n%31+1))}
function today(){const p=new URLSearchParams(location.search).get('holiday');if(H[p])return p;
 const s=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Nairobi'}).format(new Date()),d=new Date(s),md=s.slice(5),e=easter(d.getUTCFullYear()),monday=d.getUTCDay()==1,prev=iso(add(d,-1)).slice(5);
 const dom=d.getUTCDate(),day=d.getUTCDay(),mo=d.getUTCMonth()+1;
 if(mo==5&&day==0&&dom>7&&dom<15)return'mother';if(mo==6&&day==0&&dom>14&&dom<22)return'father';if(mo==11&&day==5&&dom>22&&dom<30)return'blackfriday';
 const fixed={'02-14':'valentine','03-08':'women','06-16':'child','10-31':'halloween','01-01':'newyear','05-01':'labour','06-01':'madaraka','10-10':'mazingira','10-20':'mashujaa','12-12':'jamhuri','12-25':'xmas','12-26':'boxing'};
 if(fixed[md])return fixed[md];if(monday&&fixed[prev])return fixed[prev];
 for(const [k,off] of [['goodfriday',-2],['easter',0],['easter',1],['easter',-1]])if(s==iso(add(e,off)))return k;
 for(const k in MOVING)if(MOVING[k].includes(s))return k;
 return md>='12-13'?'season':null}
document.head.insertAdjacentHTML('beforeend',`<style>
html.offseason :is(.lights,.flake,.snow,.offers i){display:none!important}
#hol{position:fixed;inset:0;pointer-events:none;z-index:20}#holmsg{position:fixed;left:50%;bottom:22px;z-index:21;translate:-50% 0;max-width:70vw;padding:12px 22px;border-radius:99px;text-align:center;color:#fff;font:800 17px 'Bricolage Grotesque',sans-serif;background:linear-gradient(110deg,var(--a),var(--b),var(--a));background-size:200%;box-shadow:0 10px 30px #0006,inset 0 0 0 2px #fff6;animation:holin .8s cubic-bezier(.3,1.5,.5,1),holflow 3s linear infinite;pointer-events:none;transition:opacity .6s}
@keyframes holin{from{translate:-50% 120px;scale:.6}}@keyframes holflow{to{background-position:200%}}
</style>`);
let now,hide,cfg=window.load?.('look',null)||{};
// owner's switches from Admin > Shop display
const group={season:'xmas',boxing:'xmas',adha:'fitr',goodfriday:'easter'};
const allowed=k=>k&&(((group[k]||k)=='xmas'?cfg.christmas!==false:cfg.holidays!==false&&!(cfg.holOff||[]).includes(group[k]||k)))?k:null;
// decorations hang below the header: drawn once as a repeating picture, so nothing crosses the screen
document.head.insertAdjacentHTML('beforeend',`<style>.lights,.flake,.snow,.offers i{display:none!important}
#holdeco{position:absolute;left:0;right:0;top:100%;height:44px;pointer-events:none;background:repeat-x top center/120px 44px;filter:drop-shadow(0 4px 4px #0004)}#holdeco.glow::after{content:"";position:absolute;inset:0;background:var(--glow) repeat-x top center/120px 44px;animation:holglow 1.6s ease-in-out infinite alternate}@keyframes holglow{to{opacity:.2}}.sub.away>#holdeco{opacity:1!important}</style>`);
const svg=b=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="74" viewBox="0 0 200 74">${b}</svg>`)}")`;
const sag=x=>{const t=(x%100)/100;return 6+36*t*(1-t)};
function garland(){let n='';for(let x=0;x<=200;x+=2.5)for(let k=0;k<5;k++){const r=(x%200*7+k*53)%97,a=(r%2?1:-1)*(35+r%80)*Math.PI/180,l=8+r%7,y=sag(x);
  n+=`<path d="M${x} ${y}l${(Math.cos(a)*l).toFixed(1)} ${(Math.sin(a)*l).toFixed(1)}" stroke="${['#0f4d2a','#17663a','#22804a','#0b3b20'][r%4]}" stroke-width="1.4"/>`}
 const g=(id,a,b)=>`<radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
 const ball=(x,d,r,id)=>{const y=sag(x)+d;return`<path d="M${x} ${sag(x)}V${y-r}" stroke="#c9a54a"/><rect x="${x-3}" y="${y-r-3}" width="6" height="4" fill="#c9a54a"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`};
 const bow=x=>`<g transform="translate(${x} 9)" fill="#c1121f"><path d="M0 0C-16-12-18 10 0 2C18 10 16-12 0 0M-2 2L-10 24L-4 20L0 25L2 3M2 2L10 22L4 19Z"/><circle r="3.5" fill="#8d0b16"/></g>`;
 return`<defs>${g('r','#e5383b','#7a0912')}${g('o','#ffd166','#9a6b08')}</defs>${n}${ball(28,22,9,'r')}${ball(52,32,11,'o')}${ball(128,18,8,'o')}${ball(160,30,10,'r')}${bow(0)}${bow(100)}${bow(200)}`}
const bulbs=()=>[14,40,66,88,114,142,172,190].map((x,i)=>{const c=['#ffd166','#ff5a5f','#7fd1ff','#fff3b0'][i%4],y=sag(x)+6;return`<circle cx="${x}" cy="${y}" r="7" fill="${c}" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="2.5" ry="4" fill="${c}"/>`}).join('');
function bunting(col,bits){let p='';for(let i=0;i<8;i++){const x=i*25+4,y=sag(x+8);p+=`<path d="M${x} ${y}L${x+17} ${sag(x+17)}L${x+9} ${y+20}Z" fill="${col[i%col.length]}" stroke="#0002"/>`}
 [50,150].forEach((x,i)=>{if(!bits.length)return;p+=`<path d="M${x} ${sag(x)}V46" stroke="#999"/><text x="${x}" y="64" font-size="20" text-anchor="middle">${bits[i%bits.length]}</text>`});
 return`<path d="M0 6Q50 24 100 6T200 6" fill="none" stroke="#777" stroke-width="1.5"/>${p}`}
function start(key){clearTimeout(hide);['holdeco','holmsg'].forEach(i=>document.getElementById(i)?.remove());
 const xmas=['xmas','boxing','season'].includes(key);document.documentElement.classList.toggle('offseason',!xmas);if(!key)return;
 const [text,,col,bits=[]]=H[key];
 if(!xmas||cfg.lights!==false){const d=document.createElement('div');d.id='holdeco';d.setAttribute('aria-hidden','true');
  d.style.backgroundImage=svg(xmas?garland():bunting(key=='goodfriday'?['#4b3a70','#fff']:col,bits));
  if(xmas){d.className='glow';d.style.setProperty('--glow',svg(bulbs()))}document.querySelector('.sub')?.append(d)}
 document.body.insertAdjacentHTML('beforeend',`<div id="holmsg" role="status" style="--a:${col[1]||'#0c1330'};--b:${col[2]||'#2447f5'}">${text}</div>`);
 const msg=document.getElementById('holmsg');if(key=='goodfriday')msg.style.background='#2b2140';hide=setTimeout(()=>msg.style.opacity=0,9000)}
const check=()=>{const t=today(),k=new URLSearchParams(location.search).has('holiday')?t:allowed(t);if(k!==now)start(now=k)};now=undefined;check();setInterval(check,60000);const {url,key}=window.SHOP||{};if(url)fetch(url+'/rest/v1/settings?select=data&id=eq.1',{headers:{apikey:key}}).then(r=>r.ok?r.json():null).then(r=>{if(r?.[0]){cfg=r[0].data;check()}}).catch(()=>{})})();

}catch(e){console.error("holidays",e)};

// ===== posters =====
try{
// Offer posters made in Admin. When there are any, they take the 3D laptops' place.
(()=>{const {url,key}=window.SHOP||{},hero=document.querySelector('.hero');if(!hero)return;
document.head.insertAdjacentHTML('beforeend',`<style>
.hero.hasposters :is(#stage,#fname,#see,h1+p,.alert){display:none!important}
#posters{position:relative;z-index:2;display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 8vw 16px;scrollbar-width:none}
.poster{flex:0 0 min(340px,82vw);margin:0 auto;scroll-snap-align:center;aspect-ratio:4/5;border-radius:26px;overflow:hidden;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:6px;padding:20px;text-align:center;color:#fff;box-shadow:0 18px 40px #0007}
.poster h3{font:800 34px/1.02 'Bricolage Grotesque';margin:0;text-wrap:balance}.poster p{margin:0;font-size:13px}.poster img{flex:1;min-height:0;width:100%;object-fit:contain;filter:drop-shadow(0 16px 14px #0007);animation:bob 4s ease-in-out infinite alternate}
.poster b.off{position:absolute;right:12px;top:42%;width:76px;height:76px;border-radius:50%;display:grid;place-content:center;font:800 22px/1 'Bricolage Grotesque';rotate:12deg;background:var(--hi);color:#111}
.poster .name{font-weight:800;font-size:18px}.poster a{background:var(--hi);color:#111;font-weight:800;padding:10px 24px;border-radius:99px;text-decoration:none}.poster .code{border:2px dashed #fff9;border-radius:10px;padding:4px 14px;font-weight:700}
.poster.sale{--hi:#ffc400;background:radial-gradient(circle at 50% 15%,#f0313f,#8d0718 55%,#0d1b3d 56%)}
.poster.extra{--hi:#c8102e;background:linear-gradient(160deg,#fff 62%,#c8102e 62%);color:#1b1b24}.poster.extra a{color:#fff}.poster.extra .code{border-color:#1b1b2466}
.poster.thanks{--hi:#ffb627;background:linear-gradient(135deg,#1d2f6f,#5b2a86)}
.poster.loyalty{--hi:#fff;background:linear-gradient(135deg,#0090d4,#005b96)}
@keyframes bob{to{transform:translateY(-10px) scale(1.03)}}</style>`);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let timer;
function show(list){clearInterval(timer);document.getElementById('posters')?.remove();hero.classList.toggle('hasposters',!!list?.length);if(!list?.length)return;
 hero.querySelector('h1').insertAdjacentHTML('afterend',`<div id="posters">${list.map(o=>`<article class="poster ${esc(o.t)}"><h3>${esc(o.head)}</h3><p>${esc(o.text)}</p>${o.photo?`<img src="${esc(o.photo)}" alt="${esc(o.name)}" decoding="async">`:''}${+o.off?`<b class="off">${+o.off}%<br>OFF</b>`:''}<div class="name">${esc(o.name)}</div>${o.code?`<div class="code">CODE: ${esc(o.code)}</div>`:''}<a href="#shop">${esc(o.btn||'Shop now')}</a></article>`).join('')}</div>`);
 const r=document.getElementById('posters');let touched=0;r.onpointerdown=()=>touched=Date.now();
 timer=setInterval(()=>{if(document.hidden||Date.now()-touched<8000||r.getBoundingClientRect().bottom<0||document.querySelector('dialog[open]')||r.children.length<2)return;
  const w=r.children[0].offsetWidth+14,end=r.scrollLeft+r.clientWidth>=r.scrollWidth-10;r.scrollTo({left:end?0:r.scrollLeft+w,behavior:'smooth'})},5000)}
show(window.load?.('look',null)?.posters);
if(url)fetch(url+'/rest/v1/settings?select=data&id=eq.1',{headers:{apikey:key}}).then(r=>r.ok?r.json():null).then(r=>{if(r?.[0])show(r[0].data.posters)}).catch(()=>{})})();

}catch(e){console.error("posters",e)};

// ===== load =====
try{
// Shows the laptops saved in the database. The built-in samples are never shown on a configured shop.
(async()=>{const {url,key}=window.SHOP||{};if(!url||!key)return;
const clear=msg=>{[P,PHOTOS,SPEC,INFO,DISC,POP].forEach(a=>a.length=0);Object.keys(picks).forEach(k=>delete picks[k]);window.SHOPMSG=msg;cats();grid()};
clear('Loading laptops…');
try{const res=await fetch(url+'/rest/v1/laptops?select=*&sold_out=is.false&order=id',{headers:{apikey:key}});if(!res.ok)throw new Error(res.status);const rows=await res.json();
window.STOCK={};window.META={};for(const x of rows){window.STOCK[x.name]=x.info?.stock;const i=x.info||{};window.META[x.id]=i;const ph=x.photos?.length?x.photos:[''];
P.push([x.brand,x.name,String(x.id),x.price,x.blurb]);PHOTOS.push(ph);SPEC.push([+x.screen_in,x.chip,x.gpu_short,x.weight]);
INFO.push([i.cpu,i.speed,i.level||2,i.graphics,i.display,i.speakers,i.ports||'',i.wireless,i.body,i.ramUp,i.ssdUp,i.ssd||'g4',i.bestFor,i.touch360]);DISC.push(x.discount);POP.push(x.popularity)}
window.SHOPMSG=rows.length?'':'No laptops in stock right now. Please check back soon.';window.CATALOG_OK=true;
// bring the saved cart up to date: current prices, no removed or out-of-stock laptops
const used={};let changed=false;
cart=cart.filter(c=>{const i=P.findIndex(p=>p[1]==c.n);if(i<0){changed=true;return false}
 const s=window.STOCK[c.n];if(s!=null){const q=Math.min(c.q,Math.max(0,s-(used[c.n]||0)));if(q!=c.q){c.q=q;changed=true}used[c.n]=(used[c.n]||0)+q}
 if(gbs(c.r)<gbs(defR(i))){c.r=defR(i);changed=true}if(gbs(c.s)<gbs(defS(i))){c.s=defS(i);changed=true}
 const now=cost(i)+extra(i,c.r,c.s);if(now!=c.price){c.price=now;changed=true}return c.q>0});
setupFilters();cats();grid();draw();enhance();if(changed)toast('Your cart was updated to current prices and stock')}
catch(e){console.warn('Could not load laptops',e);window.SHOPMSG='Could not load laptops. Check your connection and reload.';grid()}})();

}catch(e){console.error("load",e)};

// ===== owner =====
try{
// Owner view: logging in with an admin account adds edit controls to the normal shop
(()=>{const {url,key}=window.SHOP||{};if(!url||!key)return;
const get=()=>{try{return sessionStorage.getItem('owner')}catch(e){return null}};
document.head.insertAdjacentHTML('beforeend',`<style>#ownerbar{margin:0 0 22px;padding:16px;border-radius:24px;background:linear-gradient(135deg,#0f766e,#134e4a);color:#fff;box-shadow:0 14px 30px #0f766e55}#ownerbar[hidden]{display:none}#ownerbar h3{margin:0 0 12px}#ownerbar div{display:grid;grid-template-columns:1fr 1fr;gap:10px}#ownerbar button{display:grid;justify-items:start;gap:4px;padding:14px;border-radius:18px;background:#ffffff1f;color:#fff;text-align:left;box-shadow:inset 0 0 0 1px #fff3}#ownerbar svg{width:24px;height:24px;fill:none;stroke:#ffc83d;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}#ownerbar small{opacity:.75;font-weight:400}#ownerbar *:not(button){pointer-events:none}#ownerbar div{pointer-events:auto}
#grid .card{position:relative}.editbtn{position:absolute;top:10px;right:10px;z-index:5;padding:8px 13px;font-size:13px;background:#0f766e;color:#fff;box-shadow:0 4px 12px #0005}
#ownerbar{background:#fff;color:#101828;border:1px solid #e3e7ee;box-shadow:0 8px 30px #10182814;padding:20px}#ownerbar div{grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px}#ownerbar button{grid-template-columns:44px 1fr;column-gap:12px;align-items:center;background:#f6f7f9;color:#101828;box-shadow:none;border-radius:14px;padding:12px}#ownerbar svg{grid-row:span 2;box-sizing:content-box;width:22px;height:22px;padding:11px;border-radius:12px;background:#101828;stroke:#fff;stroke-width:1.8}#ownerbar small{color:#5b6577;opacity:1}body.owner .wa{display:none}#ownerpage[open]{animation:pop .4s cubic-bezier(.32,.72,0,1)}\n#ownerpage{width:100%;max-width:100%;height:100dvh;max-height:100dvh;margin:0;padding:0;border:0;border-radius:0;background:#0f1a1a}#ownerpage[open]{display:flex;flex-direction:column}#ownerpage iframe{flex:1;border:0;width:100%}#ownerpage>button{margin:8px;align-self:flex-start;background:#ffffff1a;color:#fff}</style>`);
document.querySelector('#shop h2').insertAdjacentHTML('beforebegin','<section id="ownerbar" hidden><h3>Shop manager</h3><div><button data-o="new"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><b>Add laptop</b><small>New item with photos</small></button><button data-o=""><svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg><b>All items</b><small>Edit, hide or delete</small></button><button data-o="orders"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0"/></svg><b>Orders</b><small>See and update</small></button><button data-o="look"><svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M16 4v6M8 14v6"/></svg><b>Shop display</b><small>Offers, decorations, 3D laptops</small></button><button data-o="out"><svg viewBox="0 0 24 24"><path d="M10 5H5v14h5M14 8l4 4-4 4M18 12H9"/></svg><b>Log out</b><small>Leave owner view</small></button></div></section>');
document.body.insertAdjacentHTML('beforeend','<dialog id="ownerpage"><button type="button">← Back to shop</button><iframe title="Manage laptops"></iframe></dialog>');
const bar=document.getElementById('ownerbar'),page=document.getElementById('ownerpage'),frame=page.querySelector('iframe'),grid=document.getElementById('grid');let changed=false;
function buttons(){grid.querySelectorAll('.editbtn').forEach(b=>b.remove());bar.hidden=!get();document.body.classList.toggle('owner',!!get());if(!get())return;
 grid.querySelectorAll('.card').forEach(c=>{const id=P[c.dataset.i]?.[2];if(/^\d+$/.test(id))c.insertAdjacentHTML('beforeend',`<button type="button" class="editbtn" data-id="${id}">✎ Edit</button>`)})}
new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.matches?.('.card'))))buttons()}).observe(grid,{childList:true});
let opened=0;page.addEventListener('close',()=>frame.src='about:blank');page.querySelector('button').insertAdjacentHTML('afterend','<button type="button" id="reframe">↻ Reload</button>');document.getElementById('reframe').onclick=()=>frame.src=frame.src.replace(/n=\d+/,'n='+(++opened));
const show=hash=>{frame.src='admin.html?v=5&n='+(++opened)+'#'+hash;page.showModal()};
const close=()=>{page.close();if(changed)location.reload()};
const logout=()=>{try{sessionStorage.removeItem('owner')}catch(e){}buttons()};
page.querySelector('button').onclick=close;page.oncancel=e=>{e.preventDefault();close()};
addEventListener('message',e=>{if(e.source!==frame.contentWindow)return;if(e.data=='changed')changed=true;if(e.data=='done'){changed=true;close()}});
addEventListener('click',e=>{const b=e.target.closest('.editbtn');if(b){e.stopPropagation();show('edit='+b.dataset.id)}},true);
bar.onclick=e=>{const o=e.target.closest('button')?.dataset.o;if(o=='out'){logout();signOut()}else if(o=='orders')showOrders();else if(o!=null)show(o)};
addEventListener('auth',buttons);
buttons()})();

}catch(e){console.error("owner",e)};

// ===== account =====
try{
// Customer accounts and order history
(()=>{const {url,key}=window.SHOP||{};if(!url||!key)return;
const q=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let me=load('session',null),signup=false;
const keep=v=>{me=v;save('session',v);try{v?.admin?sessionStorage.setItem('owner',v.token):sessionStorage.removeItem('owner')}catch(e){}user=v?v.name:'';save('user',user);draw();dispatchEvent(new Event('auth'))};
async function api(path,body,method,token){const r=await fetch(url+path,{method:method||(body?'POST':'GET'),headers:{apikey:key,'Content-Type':'application/json',...(token&&{Authorization:'Bearer '+token})},body:body&&JSON.stringify(body),keepalive:path=='/rest/v1/orders'});
 const t=await r.text(),d=t?JSON.parse(t):null;if(!r.ok)throw Object.assign(new Error(d?.msg||d?.message||d?.error_description||'Something went wrong'),{status:r.status});return d}
const session=d=>({token:d.access_token,refresh:d.refresh_token,until:Date.now()+(d.expires_in||3600)*1000,name:d.user?.user_metadata?.name||d.user?.email?.split('@')[0]||me?.name||'friend'});
async function fresh(){if(!me)return null;if(Date.now()>me.until-60000){try{keep({...session(await api('/auth/v1/token?grant_type=refresh_token',{refresh_token:me.refresh})),name:me.name,admin:me.admin})}catch(e){if(e.status<500){keep(null);return null}throw e}}return me.token}
window.signOut=()=>{keep(null);q('#acct').close();toast('Logged out')};
// log in / sign up form
q('#form').innerHTML='<h2 id="ftitle"></h2><input id="name" placeholder="Your name" aria-label="Your name"><input id="email" type="email" required placeholder="Email" aria-label="Email"><input id="pw" type="password" required minlength="6" placeholder="Password (6+ characters)" aria-label="Password"><p id="ferr" role="alert"></p><button id="fgo"></button> <button type="button" class="ghost" onclick="login.close()">Cancel</button><p><button type="button" class="ghost" id="swap"></button></p>';
const mode=()=>{q('#ftitle').textContent=q('#fgo').textContent=signup?'Create account':'Log in';q('#swap').textContent=signup?'I already have an account':'New here? Create an account';q('#name').hidden=!signup;q('#name').required=signup;q('#ferr').textContent=''};mode();
q('#swap').onclick=()=>{signup=!signup;mode()};
q('#form').onsubmit=async e=>{e.preventDefault();q('#fgo').disabled=true;q('#ferr').textContent='';
 try{const email=q('#email').value,password=q('#pw').value,d=await api(signup?'/auth/v1/signup':'/auth/v1/token?grant_type=password',signup?{email,password,data:{name:q('#name').value.trim()}}:{email,password});
  if(!d.access_token){q('#ferr').textContent='Check your email to confirm your account, then log in.';return}
  const s=session(d);s.admin=(await api('/rest/v1/admins?select=user_id',null,null,s.token)).length>0;keep(s);q('#form').reset();q('#login').close();toast(s.admin?'Owner view is on':'Welcome, '+s.name)}
 catch(x){q('#ferr').textContent=x.message}finally{q('#fgo').disabled=false}};
// account and order history
document.body.insertAdjacentHTML('beforeend','<dialog id="acct" style="width:min(560px,96vw);max-height:90vh;overflow:auto"><h2 id="atitle"></h2><div id="orders"></div><button class="ghost" onclick="acct.close()">Close</button> <button id="bye">Log out</button></dialog>');
q('#bye').onclick=()=>signOut();
window.showOrders=async(tab='Pending')=>{const box=q('#orders');q('#atitle').textContent=me.admin?'Orders':'My orders';box.textContent='Loading…';if(!q('#acct').open)q('#acct').showModal();
 try{const t=await fresh();if(!t)return q('#acct').close();const list=await api('/rest/v1/orders?select=*&order=id.desc&limit=100',null,null,t);
 const when=o=>new Date(o.created_at).toLocaleString([],{dateStyle:'medium',timeStyle:'short'}),items=o=>o.items.map(x=>`<div class="oline">${+x.q} × ${esc(x.n)}<small>${esc(x.r)}, ${esc(x.s)}</small></div>`).join(''),slide=()=>box.animate([{opacity:0,transform:'translateX(30px)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.32,.72,0,1)'});
 if(!me.admin){box.innerHTML=list.map(o=>`<div class="ocard"><b>Order #${o.id}</b> · ${esc(o.status)}<br><small>${when(o)}</small>${items(o)}<b>${money(o.total)}</b></div>`).join('')||'<p>No orders yet.</p>';return}
 const names={Pending:'New',Confirmed:'To deliver',Delivered:'Delivered',Cancelled:'Cancelled'},draw=()=>{const l=list.filter(o=>o.status==tab);
  box.innerHTML=`<div class="otabs">${Object.entries(names).map(([k,v])=>`<button data-tab="${k}" class="${k==tab?'on':''}">${v} (${list.filter(o=>o.status==k).length})</button>`).join('')}</div>`+(l.map(o=>`<button class="ocard" data-open="${o.id}"><b>${esc(o.name)}</b><small>${esc(o.area)} · ${when(o)}</small><b>${money(o.total)} ›</b></button>`).join('')||'<p>Nothing here.</p>');slide()};
 const open=o=>{const ph=String(o.phone).replace(/\D/g,'').replace(/^0/,'254'),to=(s,l)=>`<button data-set="${s}" data-id="${o.id}">${l}</button>`;
  box.innerHTML=`<button data-back>‹ All orders</button><div class="ocard"><b>${esc(o.name)}</b><small>Order #${o.id} · ${when(o)}</small><p>📍 ${esc(o.area)}${o.address?', '+esc(o.address):''}</p>${items(o)}<p><b>Total ${money(o.total)}</b> · ${esc(o.payment)}</p></div><div class="oact"><a href="tel:${esc(o.phone)}">Call</a><a target="_blank" href="https://wa.me/${ph}">WhatsApp</a><a target="_blank" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((o.address||'')+' '+o.area+' Kenya')}">Map</a></div><div class="oact">${o.status=='Pending'?to('Confirmed','Confirm order')+to('Cancelled','Cancel order'):o.status=='Confirmed'?to('Delivered','Mark delivered')+to('Cancelled','Cancel order'):to('Pending','Move back to New')}</div>`;slide()};
 box.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.tab){tab=d.tab;draw()}else if(d.open)open(list.find(o=>o.id==d.open));else if('back'in d)draw();else if(d.set){b.disabled=true;try{await api('/rest/v1/orders?id=eq.'+d.id,{status:d.set},'PATCH',await fresh());list.find(o=>o.id==d.id).status=d.set;toast('Order updated');draw();badge()}catch(x){b.disabled=false;toast(x.message)}}};
 draw()}catch(x){box.textContent=x.message}};
// red number: orders waiting to be confirmed
async function badge(){let n=0;if(me?.admin)try{n=(await api('/rest/v1/orders?select=id&status=eq.Pending',null,null,await fresh())).length}catch(e){return}
 for(const el of [q('#userBtn'),q('#ownerbar [data-o=orders]')]){if(!el)continue;el.querySelector('.badge')?.remove();if(n){el.style.position='relative';el.insertAdjacentHTML('beforeend',`<i class="badge">${n>99?'99+':n}</i>`)}}}
setInterval(()=>document.hidden||badge(),30000);addEventListener('auth',badge);setTimeout(badge,1500);
q('#userBtn').onclick=()=>me?showOrders():q('#login').showModal();
// record the order once the WhatsApp message has been opened
q('#oform').addEventListener('submit',async()=>{if(q('#order').open)return;const area=q('#area').value,row={name:q('#oname').value.trim(),phone:q('#phone').value.trim(),area,payment:q('#pay').value,address:q('#addr').value.trim(),items:cart.map(({n,r,s,q,price})=>({n,r,s,q,price})),total:sum()+FEES[area]};
 try{await api('/rest/v1/orders',row,'POST',await fresh())}catch(e){toast('Order not saved online. Please still send the WhatsApp message.')}});
// sign in with Google (PKCE: the returned code only works in the browser that asked for it)
q('#ftitle').insertAdjacentHTML('afterend','<button type="button" id="google" class="ghost" style="width:100%;margin-bottom:10px">Continue with Google</button>');
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
q('#google').onclick=async()=>{try{const v=b64(crypto.getRandomValues(new Uint8Array(32)));sessionStorage.setItem('pkce',v);
 const c=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
 location.href=url+'/auth/v1/authorize?provider=google&code_challenge='+c+'&code_challenge_method=s256&redirect_to='+encodeURIComponent(location.origin+location.pathname)}catch(e){q('#ferr').textContent='Google sign-in needs the live https site.'}};
(async()=>{const p=new URLSearchParams(location.search),code=p.get('code'),v=sessionStorage.getItem('pkce');
 if(p.get('error_description'))toast(p.get('error_description'));
 if(!code||!v)return;sessionStorage.removeItem('pkce');history.replaceState(history.state,'',location.pathname);
 try{const s=session(await api('/auth/v1/token?grant_type=pkce',{auth_code:code,code_verifier:v}));s.admin=(await api('/rest/v1/admins?select=user_id',null,null,s.token)).length>0;keep(s);toast(s.admin?'Owner view is on':'Welcome, '+s.name)}catch(e){toast('Google sign-in failed: '+e.message)}})();
if(me){keep(me);fresh().catch(()=>{})}else if(user)keep(null)
// forgot password: email a reset link, then ask for the new password when the link opens the shop
q('#swap').parentNode.insertAdjacentHTML('beforeend',' <button type="button" class="ghost" id="forgot">Forgot password?</button>');
q('#swap').addEventListener('click',()=>q('#forgot').hidden=signup);
q('#forgot').onclick=async()=>{const email=q('#email');if(!email.value||!email.checkValidity())return q('#ferr').textContent='Type your email above, then tap Forgot password.';
 q('#forgot').disabled=true;try{await api('/auth/v1/recover?redirect_to='+encodeURIComponent(location.origin+location.pathname),{email:email.value});q('#ferr').textContent='If that email has an account, a reset link is on its way.'}catch(x){q('#ferr').textContent=x.message}finally{q('#forgot').disabled=false}};
document.body.insertAdjacentHTML('beforeend','<dialog id="reset"><form id="rform"><h2>New password</h2><input id="npw" type="password" required minlength="6" autocomplete="new-password" placeholder="New password (6+ characters)" aria-label="New password"><p id="rerr" role="alert"></p><button>Save password</button> <button type="button" class="ghost" onclick="reset.close()">Cancel</button></form></dialog>');
const h=new URLSearchParams(location.hash.slice(1));
if(h.get('error_description')){toast(h.get('error_description'));history.replaceState(history.state,'',location.pathname)}
if(h.get('type')=='recovery'&&h.get('access_token')){const token=h.get('access_token');history.replaceState(history.state,'',location.pathname);q('#reset').showModal();
 q('#rform').onsubmit=async e=>{e.preventDefault();try{await api('/auth/v1/user',{password:q('#npw').value},'PUT',token);q('#reset').close();toast('Password changed. Log in with it now.');keep(null)}catch(x){q('#rerr').textContent=x.message}}}
})();

}catch(e){console.error("account",e)};

// ===== upgrade =====
try{
(()=>{const q=$('#q'),more=$('#more'),B=document.body,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ease='cubic-bezier(.32,.72,0,1)';
document.head.insertAdjacentHTML('beforeend',`<style>#searchbox{position:relative}#qx{position:absolute;right:7px;bottom:9px;width:32px;height:32px;padding:0;border-radius:50%;background:#e9edf2;color:#101828;font-size:20px;line-height:1}#qx:hover{transform:none}#searchbox #q{padding-right:48px}#more[open]{animation:none;will-change:transform}#more::backdrop{background:none;-webkit-backdrop-filter:none;backdrop-filter:none}#more .pagebar{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none}.thumbs{flex-wrap:wrap}.row{cursor:pointer}.left{display:block;font-size:13px;font-weight:600;color:#b54708}.no-3d #stage,.no-3d #fname,.no-3d #see,.no-3d .hero>p,.no-snow .snow,.no-snow .offers i,.no-lights .lights,.no-lights .flake,.no-offers #offers,.no-alerts .alert{display:none!important}</style>`);
// search: clear button, and bring results into view
q.insertAdjacentHTML('afterend','<button type="button" id="qx" aria-label="Clear search" hidden>×</button>');const x=$('#qx'),sync=()=>x.hidden=q.hidden||!q.value;
x.onclick=()=>{q.value='';grid();sync();q.focus()};new MutationObserver(sync).observe(q,{attributes:true});let t;
q.addEventListener('input',()=>{sync();clearTimeout(t);t=setTimeout(()=>{if(q.value)scrollTo({top:shopY(),behavior:'smooth'})},250)});
// login closes on a tap or swipe outside
const log=$('#login');let out=false;const outside=e=>{const r=log.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
log.addEventListener('pointerdown',e=>out=e.target==log&&outside(e));['pointerup','pointercancel'].forEach(n=>log.addEventListener(n,()=>{if(out)log.close();out=false}));
// specs slide up like a sheet and drop back down (transform only)
let anim;const down={transform:'translate3d(0,100%,0)'},up={transform:'translate3d(0,0,0)'},shut=more.close.bind(more),show=details;
details=(...a)=>{const was=more.open&&!more.classList.contains('closing');anim?.cancel();more.classList.remove('closing');show(...a);if(!was&&!calm)anim=more.animate([down,up],{duration:380,easing:ease,fill:'backwards'})};
more.close=()=>{if(!more.open||more.classList.contains('closing'))return;if(calm)return shut();more.classList.add('closing');anim=more.animate([up,down],{duration:260,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});anim.onfinish=()=>{shut();anim.cancel();more.classList.remove('closing')}};
more.addEventListener('cancel',e=>{e.preventDefault();more.close()});
// tap a laptop in the cart to see its specs
$('#items').addEventListener('click',e=>{if(e.target.closest('button'))return;const row=e.target.closest('.row'),c=row&&cart[[...$('#items').children].indexOf(row)],i=c?P.findIndex(p=>p[1]==c.n):-1;if(i>=0){$('#cart').classList.remove('open');details(i,c.r,c.s)}});
// remaining stock
const left=n=>window.STOCK?.[n],tags=()=>document.querySelectorAll('#grid .card,#info').forEach(c=>{const i=c.id=='info'?$('#big')?.dataset.productIndex:c.dataset.i,n=P[i]?.[1],s=left(n),p=c.querySelector('.price');if(s==null||!p||c.querySelector('.left'))return;p.insertAdjacentHTML('afterend',`<small class="left">${+s?+s+' left':'Out of stock'}</small>`)});
['#grid','#info'].forEach(s=>new MutationObserver(tags).observe($(s),{childList:true}));tags();
addEventListener('click',e=>{const b=e.target.closest('.add,[data-add],#addInfo,[data-d="1"]');if(!b)return;const n=b.dataset.d?cart[b.dataset.i]?.n:P[b.dataset.add??(b.id=='addInfo'?$('#big').dataset.productIndex:b.closest('.card').dataset.i)]?.[1],s=left(n);
if(s!=null&&cart.filter(c=>c.n==n).reduce((a,c)=>a+c.q,0)>=s){e.stopImmediatePropagation();toast(+s?'Only '+s+' left':'Out of stock')}},true);
// owner's display settings
const apply=c=>{if(!c)return;Object.entries({'no-3d':'hero3d','no-xmas':'xmas','no-snow':'snow','no-lights':'lights','no-alerts':'alerts','no-offers':'offers'}).forEach(([k,v])=>B.classList.toggle(k,v=='hero3d'?c[v]!==true:c[v]===false||(c.christmas===false&&['xmas','snow','lights'].includes(v))));
const o=$('#offers');if(c.head!=null)o.querySelector('h2').textContent=c.head;if(c.sub!=null)o.querySelector('h2+p').textContent=c.sub;
if(c.deals)o.querySelector('.deals').replaceChildren(...c.deals.map(d=>{const a=document.createElement('article');[['span',d.i],['h3',d.t],['p',d.d]].forEach(([g,v])=>{const el=document.createElement(g);el.textContent=v;a.append(el)});return a}))};
apply(load('look',null));const {url,key}=window.SHOP||{};
if(url)fetch(url+'/rest/v1/settings?select=data&id=eq.1',{headers:{apikey:key}}).then(r=>r.ok?r.json():null).then(r=>{if(r?.[0]){apply(r[0].data);save('look',r[0].data)}}).catch(()=>{})})();

}catch(e){console.error("upgrade",e)};


// owner theme, order screens, small touches
try{document.head.insertAdjacentHTML('beforeend',`<style>
body.owner{background:#f4f1ea!important}body.owner .sub::before{background:#12372af2}body.owner header{background:#12372a}body.owner header .brand-name{filter:brightness(0) invert(1)}
body.owner :is(#cartBtn,.add,#addInfo,[data-add],.wa,#cart){display:none!important}
body.owner #ownerbar{background:#12372a;color:#fff;border:0}body.owner #ownerbar button{background:#fffdf8;color:#12372a}body.owner #ownerbar svg{background:#12372a;stroke:#e3bc4b}
#ownerbar button{transition:scale .25s cubic-bezier(.32,.72,0,1)}#ownerbar button:active{scale:.95}
.badge{position:absolute;top:-4px;right:-4px;min-width:22px;height:22px;padding:0 6px;box-sizing:border-box;border-radius:99px;background:#e5202e;color:#fff;font:800 12px/22px system-ui;font-style:normal;pointer-events:none}
.ocard{display:grid;gap:4px;width:100%;text-align:left;margin:8px 0;padding:14px;border-radius:16px;background:#f6f7f9;color:#101828}.oline{padding:6px 0;border-top:1px solid #0001}.oline small{display:block}
.otabs,.oact{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.otabs button{padding:8px 11px;font-size:13px;background:#eef0f4;color:#101828}.otabs .on{background:#12372a;color:#fff}.oact>*{flex:1;text-align:center;padding:12px;border-radius:99px;background:#12372a;color:#fff;text-decoration:none;font-weight:700}
#info .like .card{transition:scale .25s,translate .25s;animation:likein .5s cubic-bezier(.32,.72,0,1) both!important}#info .like .card:active{scale:.94}@keyframes likein{from{opacity:0;translate:0 24px}}
#fsheet #freset{box-shadow:0 4px 14px #10182840}</style>`);
document.getElementById('info').addEventListener('click',e=>{if(e.target.closest('[data-like]')&&!e.target.closest('[data-add]'))document.getElementById('info').animate([{opacity:0,transform:'translateX(40px)'},{opacity:1,transform:'none'}],{duration:350,easing:'cubic-bezier(.32,.72,0,1)'})});
// search button while the lower header is hidden: one tap shows the row and opens the box
let hid=false;const onSearch=e=>e.target.closest?.('#searchBtn');
addEventListener('pointerdown',e=>{if(onSearch(e))hid=document.querySelector('.sub').classList.contains('away')},true);
addEventListener('click',e=>{if(!onSearch(e))return;const sub=document.querySelector('.sub');if(!hid&&!sub.classList.contains('away'))return;
 hid=false;e.stopImmediatePropagation();e.preventDefault();sub.classList.remove('away');const i=document.getElementById('q');i.getAnimations().forEach(a=>a.cancel());i.dataset.closing='';i.hidden=false;i.focus({preventScroll:true})},true);
}catch(e){console.error(e)}
