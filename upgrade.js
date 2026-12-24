(()=>{const q=$('#q'),more=$('#more'),B=document.body,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ease='cubic-bezier(.32,.72,0,1)';
document.head.insertAdjacentHTML('beforeend',`<style>#searchbox{position:relative}#qx{position:absolute;right:7px;bottom:9px;width:32px;height:32px;padding:0;border-radius:50%;background:#e9edf2;color:#101828;font-size:20px;line-height:1}#qx:hover{transform:none}#searchbox #q{padding-right:48px}#more[open]{animation:none}.thumbs{flex-wrap:wrap}.row{cursor:pointer}.left{display:block;font-size:13px;font-weight:600;color:#b54708}.no-3d #stage,.no-3d #fname,.no-3d #see,.no-3d .hero>p,.no-snow .snow,.no-snow .offers i,.no-lights .lights,.no-lights .flake,.no-offers #offers,.no-alerts .alert{display:none!important}</style>`);
// random photo transitions (transform, opacity and clip only, so several can run at once)
const FX=[{opacity:0},{transform:'translateX(100%)'},{transform:'translateY(100%)'},{transform:'scale(1.25)',opacity:0},{clipPath:'circle(0% at 50% 50%)'},{clipPath:'inset(0 100% 0 0)'},{transform:'rotate(8deg) scale(1.3)',opacity:0}];
showPhoto=(img,k)=>{const url=PHOTOS[img.dataset.productIndex][k],n=new Image();img.dataset.photoIndex=k;dots(img);n.onload=()=>{if(+img.dataset.photoIndex!=k)return;const box=img.parentNode;box.querySelectorAll('.ghostpic').forEach(x=>x.remove());const old=img.cloneNode();old.removeAttribute('id');old.removeAttribute('data-product-index');old.className='ghostpic';box.insertBefore(old,img);img.src=url;img.style.display='';img.style.position='relative';
const f=FX[Math.random()*FX.length|0];if(!calm)img.animate([f,{transform:'none',opacity:1,clipPath:f.clipPath?.startsWith('circle')?'circle(150% at 50% 50%)':f.clipPath?'inset(0 0 0 0)':'none'}],{duration:750,easing:ease});setTimeout(()=>old.remove(),760)};n.src=url};
// search: clear button, and bring results into view
q.insertAdjacentHTML('afterend','<button type="button" id="qx" aria-label="Clear search" hidden>×</button>');const x=$('#qx'),sync=()=>x.hidden=q.hidden||!q.value;
x.onclick=()=>{q.value='';grid();sync();q.focus()};new MutationObserver(sync).observe(q,{attributes:true});let t;
q.addEventListener('input',()=>{sync();clearTimeout(t);t=setTimeout(()=>{if(q.value)scrollTo({top:shopY(),behavior:'smooth'})},250)});
// login closes on a tap or swipe outside
const log=$('#login');let out=false;const outside=e=>{const r=log.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
log.addEventListener('pointerdown',e=>out=e.target==log&&outside(e));['pointerup','pointercancel'].forEach(n=>log.addEventListener(n,()=>{if(out)log.close();out=false}));
// specs grow out of what you tapped, and shrink back into it
let from,anim;addEventListener('pointerdown',e=>{if(!more.open)from=(e.target.closest('.card,.row')||e.target).getBoundingClientRect()},true);
const clip=()=>from?`inset(${Math.max(0,from.top)}px ${Math.max(0,innerWidth-from.right)}px ${Math.max(0,innerHeight-from.bottom)}px ${Math.max(0,from.left)}px round 22px)`:'inset(20% 10% round 22px)';
const frames=()=>[{clipPath:clip(),opacity:.3},{clipPath:'inset(0px 0px 0px 0px round 0px)',opacity:1}],shut=more.close.bind(more),show=details;
details=(...a)=>{const was=more.open&&!more.classList.contains('closing');anim?.cancel();more.classList.remove('closing');show(...a);if(!was&&!calm)anim=more.animate(frames(),{duration:520,easing:ease})};
more.close=()=>{if(!more.open||more.classList.contains('closing'))return;if(calm)return shut();more.classList.add('closing');anim=more.animate(frames().reverse(),{duration:380,easing:ease,fill:'forwards'});anim.onfinish=()=>{shut();anim.cancel();more.classList.remove('closing')}};
more.addEventListener('cancel',e=>{e.preventDefault();more.close()});
// tap a laptop in the cart to see its specs
$('#items').addEventListener('click',e=>{if(e.target.closest('button'))return;const row=e.target.closest('.row'),c=row&&cart[[...$('#items').children].indexOf(row)],i=c?P.findIndex(p=>p[1]==c.n):-1;if(i>=0){$('#cart').classList.remove('open');details(i,c.r,c.s)}});
// remaining stock
const left=n=>window.STOCK?.[n],tags=()=>document.querySelectorAll('#grid .card,#info').forEach(c=>{const i=c.id=='info'?$('#big')?.dataset.productIndex:c.dataset.i,n=P[i]?.[1],s=left(n),p=c.querySelector('.price');if(s==null||!p||c.querySelector('.left'))return;p.insertAdjacentHTML('afterend',`<small class="left">${+s?+s+' left':'Out of stock'}</small>`)});
['#grid','#info'].forEach(s=>new MutationObserver(tags).observe($(s),{childList:true}));tags();
addEventListener('click',e=>{const b=e.target.closest('.add,[data-add],#addInfo,[data-d="1"]');if(!b)return;const n=b.dataset.d?cart[b.dataset.i]?.n:P[b.dataset.add??(b.id=='addInfo'?$('#big').dataset.productIndex:b.closest('.card').dataset.i)]?.[1],s=left(n);
if(s!=null&&cart.filter(c=>c.n==n).reduce((a,c)=>a+c.q,0)>=s){e.stopImmediatePropagation();toast(+s?'Only '+s+' left':'Out of stock')}},true);
// owner's display settings
const apply=c=>{if(!c)return;Object.entries({'no-3d':'hero3d','no-xmas':'xmas','no-snow':'snow','no-lights':'lights','no-alerts':'alerts','no-offers':'offers'}).forEach(([k,v])=>B.classList.toggle(k,c[v]===false));
const o=$('#offers');if(c.head!=null)o.querySelector('h2').textContent=c.head;if(c.sub!=null)o.querySelector('h2+p').textContent=c.sub;
if(c.deals)o.querySelector('.deals').replaceChildren(...c.deals.map(d=>{const a=document.createElement('article');[['span',d.i],['h3',d.t],['p',d.d]].forEach(([g,v])=>{const el=document.createElement(g);el.textContent=v;a.append(el)});return a}))};
apply(load('look',null));const {url,key}=window.SHOP||{};
if(url)fetch(url+'/rest/v1/settings?select=data&id=eq.1',{headers:{apikey:key}}).then(r=>r.ok?r.json():null).then(r=>{if(r?.[0]){apply(r[0].data);save('look',r[0].data)}}).catch(()=>{})})();
