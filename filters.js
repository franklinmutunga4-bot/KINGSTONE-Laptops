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
