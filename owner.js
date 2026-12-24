// Owner view: logging in with an admin account adds edit controls to the normal shop
(()=>{const {url,key}=window.SHOP||{};if(!url||!key)return;
const get=()=>{try{return sessionStorage.getItem('owner')}catch(e){return null}};
document.head.insertAdjacentHTML('beforeend',`<style>#ownerbar{margin:0 0 22px;padding:16px;border-radius:24px;background:linear-gradient(135deg,#0f766e,#134e4a);color:#fff;box-shadow:0 14px 30px #0f766e55}#ownerbar[hidden]{display:none}#ownerbar h3{margin:0 0 12px}#ownerbar div{display:grid;grid-template-columns:1fr 1fr;gap:10px}#ownerbar button{display:grid;justify-items:start;gap:4px;padding:14px;border-radius:18px;background:#ffffff1f;color:#fff;text-align:left;box-shadow:inset 0 0 0 1px #fff3}#ownerbar svg{width:24px;height:24px;fill:none;stroke:#ffc83d;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}#ownerbar small{opacity:.75;font-weight:400}#ownerbar *:not(button){pointer-events:none}#ownerbar div{pointer-events:auto}
#grid .card{position:relative}.editbtn{position:absolute;top:10px;right:10px;z-index:5;padding:8px 13px;font-size:13px;background:#0f766e;color:#fff;box-shadow:0 4px 12px #0005}
#ownerpage{width:100%;max-width:100%;height:100dvh;max-height:100dvh;margin:0;padding:0;border:0;border-radius:0;background:#0f1a1a}#ownerpage[open]{display:flex;flex-direction:column}#ownerpage iframe{flex:1;border:0;width:100%}#ownerpage>button{margin:8px;align-self:flex-start;background:#ffffff1a;color:#fff}</style>`);
document.querySelector('#shop h2').insertAdjacentHTML('beforebegin','<section id="ownerbar" hidden><h3>Shop manager</h3><div><button data-o="new"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><b>Add laptop</b><small>New item with photos</small></button><button data-o=""><svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg><b>All items</b><small>Edit, hide or delete</small></button><button data-o="orders"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0"/></svg><b>Orders</b><small>See and update</small></button><button data-o="out"><svg viewBox="0 0 24 24"><path d="M10 5H5v14h5M14 8l4 4-4 4M18 12H9"/></svg><b>Log out</b><small>Leave owner view</small></button></div></section>');
document.body.insertAdjacentHTML('beforeend','<dialog id="ownerpage"><button type="button">← Back to shop</button><iframe title="Manage laptops"></iframe></dialog>');
const bar=document.getElementById('ownerbar'),page=document.getElementById('ownerpage'),frame=page.querySelector('iframe'),grid=document.getElementById('grid');let changed=false;
function buttons(){grid.querySelectorAll('.editbtn').forEach(b=>b.remove());bar.hidden=!get();if(!get())return;
 grid.querySelectorAll('.card').forEach(c=>{const id=P[c.dataset.i]?.[2];if(/^\d+$/.test(id))c.insertAdjacentHTML('beforeend',`<button type="button" class="editbtn" data-id="${id}">✎ Edit</button>`)})}
new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.matches?.('.card'))))buttons()}).observe(grid,{childList:true});
const show=hash=>{frame.src='admin.html?t='+Date.now()+'#'+hash;page.showModal()};
const close=()=>{page.close();if(changed)location.reload()};
const logout=()=>{try{sessionStorage.removeItem('owner')}catch(e){}buttons()};
page.querySelector('button').onclick=close;page.oncancel=e=>{e.preventDefault();close()};
addEventListener('message',e=>{if(e.source!==frame.contentWindow)return;if(e.data=='changed')changed=true;if(e.data=='done'){changed=true;close()}});
addEventListener('click',e=>{const b=e.target.closest('.editbtn');if(b){e.stopPropagation();show('edit='+b.dataset.id)}},true);
bar.onclick=e=>{const o=e.target.closest('button')?.dataset.o;if(o=='out'){logout();signOut()}else if(o=='orders')showOrders();else if(o!=null)show(o)};
addEventListener('auth',buttons);
buttons()})();
