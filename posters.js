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
