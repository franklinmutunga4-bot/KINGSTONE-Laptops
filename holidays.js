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
#holflags{position:fixed;left:0;right:0;top:0;height:18px;z-index:20;pointer-events:none;display:flex}#holflags i{flex:1;background:var(--c);clip-path:polygon(0 0,100% 0,50% 100%);animation:sway 2s ease-in-out infinite alternate}@keyframes sway{to{transform:scaleY(.7)}}</style>`);
let now,raf,hide,cfg=window.load?.('look',null)||{};
// owner's switches from Admin > Shop display
const group={season:'xmas',boxing:'xmas',adha:'fitr',goodfriday:'easter'};
const allowed=k=>k&&((group[k]||k)=='xmas'||cfg.holidays!==false&&!(cfg.holOff||[]).includes(group[k]||k))?k:null;
function start(key){cancelAnimationFrame(raf);clearTimeout(hide);['hol','holmsg','holflags'].forEach(i=>document.getElementById(i)?.remove());
 document.documentElement.classList.toggle('offseason',!['xmas','boxing','season'].includes(key));if(!key)return;
 const [text,kind,col,bits=[]]=H[key];
 document.body.insertAdjacentHTML('beforeend',`<canvas id="hol" aria-hidden="true"></canvas><div id="holflags" aria-hidden="true">${Array.from({length:18},(_,i)=>`<i style="--c:${col[i%col.length]};animation-delay:${i*.1}s"></i>`).join('')}</div><div id="holmsg" role="status" style="--a:${col[1]||'#0c1330'};--b:${col[2]||'#2447f5'}">${text}</div>`);
 const msg=document.getElementById('holmsg');if(key=='goodfriday'){msg.style.background='#2b2140';document.getElementById('holflags').remove()}
 hide=setTimeout(()=>msg.style.opacity=0,9000);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const c=document.getElementById('hol'),x=c.getContext('2d'),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
 const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener('resize',size);
 const piece=(anywhere)=>({t:pick(bits),x:rnd(0,innerWidth),y:anywhere?rnd(0,innerHeight):kind=='rise'?innerHeight+30:-30,s:rnd(14,28),v:rnd(30,75),a:rnd(0,7)});
 const float=bits.length?Array.from({length:kind=='fire'?7:22},()=>piece(true)):[];let sparks=[],last=0,next=0;
 const art={},sprite=t=>art[t]||(art[t]=(()=>{const o=document.createElement('canvas');o.width=o.height=40;const g=o.getContext('2d');g.font='28px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,20,21);return o})());
 const loop=t=>{raf=requestAnimationFrame(loop);const dt=Math.min((t-last)/1000,.05);if(t-last<30||document.querySelector('dialog[open]'))return;last=t;
  // fade old frames to leave glowing trails
  x.globalCompositeOperation='destination-out';x.fillStyle=kind=='fire'?'#0000003a':'#000';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='source-over';
  if(kind=='fire'){if(t>next){next=t+rnd(450,1100);const px=rnd(.15,.85)*c.width,py=rnd(.12,.55)*c.height,k=pick(col),k2=pick(col);
     for(let i=0;i<64;i++){const a=i/64*6.283,v=i%2?rnd(150,190):rnd(60,110);sparks.push({x:px,y:py,dx:Math.cos(a)*v,dy:Math.sin(a)*v,l:1.4,k:i%2?k:k2})}}
   sparks=sparks.filter(p=>(p.l-=dt)>0);for(const p of sparks){p.dx*=.97;p.dy=p.dy*.97+90*dt;p.x+=p.dx*dt;p.y+=p.dy*dt;x.globalAlpha=Math.min(1,p.l);x.fillStyle=p.k;x.beginPath();x.arc(p.x,p.y,2.6,0,6.3);x.fill()}x.globalAlpha=1}
  float.forEach((p,i)=>{p.a+=dt;p.y+=(kind=='rise'?-1:1)*p.v*dt;if(p.y>c.height+40||p.y<-40)float[i]=piece();x.drawImage(sprite(p.t),p.x+Math.sin(p.a*1.3)*22,p.y,p.s*1.4,p.s*1.4)})};
 raf=requestAnimationFrame(loop)}
const check=()=>{const t=today(),k=new URLSearchParams(location.search).has('holiday')?t:allowed(t);if(k!==now)start(now=k)};now=undefined;check();setInterval(check,60000);const {url,key}=window.SHOP||{};if(url)fetch(url+'/rest/v1/settings?select=data&id=eq.1',{headers:{apikey:key}}).then(r=>r.ok?r.json():null).then(r=>{if(r?.[0]){cfg=r[0].data;check()}}).catch(()=>{})})();
