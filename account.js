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
window.showOrders=async()=>{q('#atitle').textContent=me.admin?'All orders':'My orders';q('#orders').textContent='Loading…';q('#acct').showModal();
 try{const t=await fresh();if(!t)return q('#acct').close();const list=await api('/rest/v1/orders?select=*&order=id.desc&limit=100',null,null,t);
 setTimeout(()=>window.enhance?.());q('#orders').innerHTML=list.map(o=>`<div style="border-bottom:1px solid #0002;padding:10px 0"><b>Order #${o.id}</b> · ${new Date(o.created_at).toLocaleDateString()}<br>${o.items.map(x=>`${+x.q} × ${esc(x.n)} (${esc(x.r)}, ${esc(x.s)})`).join('<br>')}<br><b>${money(o.total)}</b> · ${esc(o.area)}${o.address?', '+esc(o.address):''}${me.admin?`<br>${esc(o.name)} · ${esc(o.phone)}<br><select data-id="${o.id}">${['Pending','Confirmed','Delivered','Cancelled'].map(s=>`<option ${s==o.status?'selected':''}>${s}</option>`).join('')}</select>`:` · ${esc(o.status)}`}</div>`).join('')||'<p>No orders yet.</p>'}
 catch(x){q('#orders').textContent=x.message}};
q('#orders').onchange=async e=>{try{await api('/rest/v1/orders?id=eq.'+e.target.dataset.id,{status:e.target.value},'PATCH',await fresh());toast('Status updated')}catch(x){toast(x.message)}};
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
