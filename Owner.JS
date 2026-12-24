// Owner view: logging in with an admin account adds edit controls to the normal shop
(()=>{const {url,key}=window.SHOP||{};if(!url||!key)return;
const get=()=>{try{return sessionStorage.getItem('owner')}catch(e){return null}};
document.head.insertAdjacentHTML('beforeend',`<style>#ownerbar{position:fixed;left:50%;translate:-50%;bottom:90px;z-index:9;display:flex;gap:6px;padding:8px;border-radius:99px;background:#0c1330;box-shadow:0 8px 24px #0006;white-space:nowrap}#ownerbar button{padding:9px 13px;font-size:13px}.editbtn{width:100%;margin-top:8px;background:#0c1330;color:#fff}#ownerpage{width:100%;max-width:100%;height:100dvh;max-height:100dvh;margin:0;padding:0;border:0;border-radius:0}#ownerpage[open]{display:flex;flex-direction:column}#ownerpage iframe{flex:1;border:0;width:100%}#ownerpage>button{margin:8px}</style>`);
document.body.insertAdjacentHTML('beforeend','<div id="ownerbar" hidden><button data-o="new">+ Add laptop</button><button data-o="">All items</button><button data-o="out">Log out</button></div><dialog id="ownerpage"><button type="button">← Back to shop</button><iframe title="Manage laptops"></iframe></dialog>');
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
bar.onclick=e=>{const o=e.target.dataset.o;if(o=='out'){logout();document.getElementById('userBtn').click()}else if(o!=null)show(o)};
document.getElementById('userBtn').addEventListener('click',()=>{if(get()&&!document.getElementById('login').open)logout()});
document.getElementById('form').addEventListener('submit',async()=>{const email=document.querySelector('#form [type=email]').value,password=document.querySelector('#form [type=password]').value;
 try{const r=await fetch(url+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({email,password})});if(!r.ok)return;const {access_token:t}=await r.json();
 const a=await fetch(url+'/rest/v1/admins?select=user_id',{headers:{apikey:key,Authorization:'Bearer '+t}});if(!a.ok||!(await a.json()).length)return;
 sessionStorage.setItem('owner',t);document.getElementById('form').reset();buttons();toast('Owner view is on')}catch(e){console.warn(e)}});
buttons()})();
