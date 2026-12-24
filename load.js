// Replaces the built-in list with the laptops saved in the database
(async()=>{const {url,key}=window.SHOP||{};if(!url||!key)return;
try{const res=await fetch(url+'/rest/v1/laptops?select=*&sold_out=is.false&order=id',{headers:{apikey:key}});if(!res.ok)return;const rows=await res.json();if(!rows.length)return;
[P,PHOTOS,SPEC,INFO,DISC,POP].forEach(a=>a.length=0);
window.STOCK={};for(const x of rows){window.STOCK[x.name]=x.info?.stock;const i=x.info||{},ph=x.photos?.length?x.photos:[''];
P.push([x.brand,x.name,String(x.id),x.price,x.blurb]);PHOTOS.push(ph);SPEC.push([+x.screen_in,x.chip,x.gpu_short,x.weight]);
INFO.push([i.cpu,i.speed,i.level||2,i.graphics,i.display,i.speakers,i.ports||'',i.wireless,i.body,i.ramUp,i.ssdUp,i.ssd||'g4',i.bestFor,i.touch360]);DISC.push(x.discount);POP.push(x.popularity)}
Object.keys(picks).forEach(k=>delete picks[k]);
const top=Math.ceil(Math.max(250000,...P.map(p=>p[3]))/5000)*5000,m=$('#max');m.max=m.value=top;
cats();grid();enhance()}catch(e){console.warn('Using built-in laptops',e)}})();
