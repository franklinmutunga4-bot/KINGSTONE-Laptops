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
