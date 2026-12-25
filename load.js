// Shows the laptops saved in the database. The built-in samples are never shown on a configured shop.
(async()=>{const {url,key}=window.SHOP||{};if(!url||!key)return;
const clear=msg=>{[P,PHOTOS,SPEC,INFO,DISC,POP].forEach(a=>a.length=0);Object.keys(picks).forEach(k=>delete picks[k]);window.SHOPMSG=msg;cats();grid()};
clear('Loading laptops…');
try{const res=await fetch(url+'/rest/v1/laptops?select=*&sold_out=is.false&order=id',{headers:{apikey:key}});if(!res.ok)throw new Error(res.status);const rows=await res.json();
window.STOCK={};for(const x of rows){window.STOCK[x.name]=x.info?.stock;const i=x.info||{},ph=x.photos?.length?x.photos:[''];
P.push([x.brand,x.name,String(x.id),x.price,x.blurb]);PHOTOS.push(ph);SPEC.push([+x.screen_in,x.chip,x.gpu_short,x.weight]);
INFO.push([i.cpu,i.speed,i.level||2,i.graphics,i.display,i.speakers,i.ports||'',i.wireless,i.body,i.ramUp,i.ssdUp,i.ssd||'g4',i.bestFor,i.touch360]);DISC.push(x.discount);POP.push(x.popularity)}
window.SHOPMSG=rows.length?'':'No laptops in stock right now. Please check back soon.';window.CATALOG_OK=true;
// bring the saved cart up to date: current prices, no removed or out-of-stock laptops
const used={};let changed=false;
cart=cart.filter(c=>{const i=P.findIndex(p=>p[1]==c.n);if(i<0){changed=true;return false}
 const s=window.STOCK[c.n];if(s!=null){const q=Math.min(c.q,Math.max(0,s-(used[c.n]||0)));if(q!=c.q){c.q=q;changed=true}used[c.n]=(used[c.n]||0)+q}
 const now=cost(i)+RAM[c.r]+SSD[c.s];if(now!=c.price){c.price=now;changed=true}return c.q>0});
const top=Math.ceil(Math.max(250000,...P.map(p=>p[3]))/5000)*5000,m=$('#max');m.max=m.value=top;
cats();grid();draw();enhance();if(changed)toast('Your cart was updated to current prices and stock')}
catch(e){console.warn('Could not load laptops',e);window.SHOPMSG='Could not load laptops. Check your connection and reload.';grid()}})();
