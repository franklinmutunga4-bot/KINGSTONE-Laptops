// Shared behaviour for floating windows: smooth in and out, close on a tap or swipe outside
(()=>{const ease='cubic-bezier(.32,.72,0,1)',D='dialog:not(#more)';
document.head.insertAdjacentHTML('beforeend',`<style>
html:has(dialog[open]){overflow:hidden}dialog{overscroll-behavior:contain}
${D}{animation:none!important;opacity:0;translate:0 60px;transition:opacity .3s,translate .35s ${ease},overlay .35s allow-discrete,display .35s allow-discrete}
${D}[open]{opacity:1;translate:0 0}
@starting-style{${D}[open]{opacity:0;translate:0 60px}}
dialog::backdrop{opacity:0;transition:opacity .3s,overlay .35s allow-discrete,display .35s allow-discrete}
dialog[open]::backdrop{opacity:1}@starting-style{dialog[open]::backdrop{opacity:0}}
</style>`);
const outside=e=>{const d=e.target;if(d.tagName!='DIALOG'||d.id=='ownerpage'||d.id=='more')return null;const r=d.getBoundingClientRect(),p=e.touches?.[0]||e;
 return p.clientX<r.left||p.clientX>r.right||p.clientY<r.top||p.clientY>r.bottom?d:null};
let from=null,y=0;const cart=()=>document.querySelector('#cart.open');
const offCart=e=>cart()&&!document.querySelector('dialog[open]')&&!e.target.closest('#cart,#cartBtn');
addEventListener('pointerdown',e=>from=outside(e),true);
addEventListener('click',e=>{const d=outside(e);if(d&&d==from){e.stopPropagation();d.close()}else if(offCart(e)){e.stopPropagation();e.preventDefault();cart().classList.remove('open')}},true);
addEventListener('touchstart',e=>y=e.touches[0].clientY,{passive:true,capture:true});
const swipe=e=>{if(e.touches&&Math.abs(e.touches[0].clientY-y)<12)return;const d=outside(e);if(d){e.preventDefault();d.close()}else if(offCart(e)){e.preventDefault();cart().classList.remove('open')}};
addEventListener('touchmove',swipe,{passive:false,capture:true});addEventListener('wheel',swipe,{passive:false,capture:true});
// on a phone the cart fills the screen, so a swipe to the right closes it
let x=0;addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-x;if(cart()&&dx>80&&dx>Math.abs(t.clientY-y)*1.5)cart().classList.remove('open')},{passive:true});
})();

// iPhone-style grab bar on bottom sheets: drag it down to close
(()=>{document.head.insertAdjacentHTML('beforeend','<style>.grab{position:sticky;top:0;z-index:9;flex:none;grid-column:1/-1;width:100%;height:52px;margin-bottom:-24px;touch-action:none;cursor:grab}.grab::after{content:"";display:block;width:72px;height:5px;margin:9px auto;border-radius:9px;background:#000}</style>');
const add=d=>{if(!d.open||d.querySelector(':scope>.grab'))return;const g=document.createElement('div');g.className='grab';d.prepend(g);let y=null,dy=0;
 g.onpointerdown=e=>{y=e.clientY;dy=0;g.setPointerCapture(e.pointerId);d.style.transition='none'};
 g.onpointermove=e=>{if(y==null)return;dy=Math.max(0,e.clientY-y);d.style.translate='0 '+dy+'px'};
 g.onpointerup=g.onpointercancel=()=>{y=null;d.style.transition='';d.style.translate='';if(dy>60)d.close()}};
const watch=()=>['fsheet','acct','sheet','order'].forEach(id=>{const d=document.getElementById(id);if(d&&!d.dataset.grab){d.dataset.grab=1;new MutationObserver(()=>add(d)).observe(d,{attributes:true,childList:true})}});
addEventListener('load',watch);setTimeout(watch,500)})();
