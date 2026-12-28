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
const apply=c=>{if(!c)return;Object.entries({'no-3d':'hero3d','no-xmas':'xmas','no-snow':'snow','no-lights':'lights','no-alerts':'alerts','no-offers':'offers'}).forEach(([k,v])=>B.classList.toggle(k,v=='hero3d'?c[v]!==true:c[v]===false));
const o=$('#offers');if(c.head!=null)o.querySelector('h2').textContent=c.head;if(c.sub!=null)o.querySelector('h2+p').textContent=c.sub;
if(c.deals)o.querySelector('.deals').replaceChildren(...c.deals.map(d=>{const a=document.createElement('article');[['span',d.i],['h3',d.t],['p',d.d]].forEach(([g,v])=>{const el=document.createElement(g);el.textContent=v;a.append(el)});return a}))};
apply(load('look',null));const {url,key}=window.SHOP||{};
if(url)fetch(url+'/rest/v1/settings?select=data&id=eq.1',{headers:{apikey:key}}).then(r=>r.ok?r.json():null).then(r=>{if(r?.[0]){apply(r[0].data);save('look',r[0].data)}}).catch(()=>{})})();
