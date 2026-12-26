const $=s=>document.querySelector(s), $app=$('#app');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('mehmon2-'+k))??d}catch{return d}};
const store=(k,v)=>localStorage.setItem('mehmon2-'+k,JSON.stringify(v));
const img=(l,i=0,lazy=true)=>`<img src="${esc(l.photos[i])}" alt="${esc(l.title)}, ${i+1}-rasm"${lazy?' loading="lazy"':''}>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const money=n=>'$'+n.toLocaleString('en-US');
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const plus=(s,n)=>{const[y,m,d]=s.split('-').map(Number);return iso(new Date(y,m-1,d+n))};
const nights=(a,b)=>a&&b?Math.round((Date.parse(b)-Date.parse(a))/864e5):0;
const show=s=>s.split('-').reverse().join('.');
const today=()=>iso(new Date());
let favs=load('favs',[]), trips=load('trips',[]), own=load('own',[]);
const q={city:'',from:'',to:'',guests:1,type:'',sort:'rate'};
const all=()=>[...own,...SEED], get=id=>all().find(l=>l.id===+id);
// Chiqish kuni yangi mehmon kirishi mumkin
const busy=(id,a,b)=>trips.some(t=>t.id===id&&a<t.to&&t.from<b);
const opt=(a,v)=>a.map(([k,t])=>`<option value="${esc(k)}"${String(k)===String(v)?' selected':''}>${esc(t)}</option>`).join('');
const heart=id=>`<button class="fav" data-fav="${id}" aria-pressed="${favs.includes(id)}" aria-label="Sevimlilarga qo'shish"><svg viewBox="0 0 24 24"><path d="M12 20S3 14.5 3 8.5A4.7 4.7 0 0 1 12 6.6 4.7 4.7 0 0 1 21 8.5C21 14.5 12 20 12 20Z"/></svg></button>`;
const rate=l=>l.reviews?`★ ${l.rate}`:'Yangi';
const card=l=>`<article class="item" data-card="${l.id}" data-i="0"><a href="#/uy/${l.id}"><div class="pic">${img(l)}</div><h3><span>${esc(l.title)}</span><span>${rate(l)}</span></h3><p class="mute">${esc(l.city)}</p><p class="mute">${l.guests} mehmon, ${l.beds} yotoq</p><p><b>${money(l.price)}</b> / kecha</p></a>${heart(l.id)}${l.reviews&&l.rate>=4.93?'<span class="tag">Mehmonlar tanlovi</span>':''}${l.photos.length>1?`<button class="ar l" data-step="-1" aria-label="Oldingi rasm">‹</button><button class="ar r" data-step="1" aria-label="Keyingi rasm">›</button><span class="dots" aria-hidden="true">${l.photos.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</span>`:''}</article>`;

function results(){
  const r=all().filter(l=>(!q.city||(l.city+' '+l.title).toLowerCase().includes(q.city.toLowerCase()))&&(!q.type||l.type===q.type)&&l.guests>=q.guests&&!(q.from&&q.to&&busy(l.id,q.from,q.to)));
  return r.sort({rate:(a,b)=>b.rate-a.rate,cheap:(a,b)=>a.price-b.price,dear:(a,b)=>b.price-a.price}[q.sort]);
}
const pages={
  home(){const r=results();return `<div class="wrap page"><h1 style="text-align:center">Dunyo bo'ylab uy toping</h1>
  <form class="search" data-form="search"><label>Qayerga<input name="city" list="places" placeholder="Shahar yoki davlat" value="${esc(q.city)}" autocomplete="off"></label><datalist id="places">${[...new Set(all().map(l=>l.city))].sort().map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
  <label>Kelish<input type="date" name="from" min="${today()}" value="${q.from}"></label><label>Ketish<input type="date" name="to" min="${plus(q.from||today(),1)}" value="${q.to}"></label>
  <label>Mehmonlar<input type="number" name="guests" min="1" max="16" value="${q.guests}"></label><button class="btn">Qidirish</button></form>
  <div class="filters"><div class="chips">${[['','Hammasi'],...Object.entries(TYPES)].map(([k,t])=>`<button data-type="${k}" aria-pressed="${q.type===k}">${t}</button>`).join('')}</div>
  <select data-sort aria-label="Saralash">${opt([['rate','Bahosi yuqori'],['cheap','Avval arzon'],['dear','Avval qimmat']],q.sort)}</select></div>
  ${r.length?`<div class="grid">${r.map(card).join('')}</div>`:`<div class="empty"><h2>Mos uy topilmadi</h2><p>Boshqa shahar, sana yoki mehmonlar sonini sinab ko'ring.</p><button class="btn o" data-clear>Filtrlarni tozalash</button></div>`}</div>`},
  uy(id){const l=get(id);if(!l)return `<div class="wrap page empty"><h1>Bu uy topilmadi</h1><a class="btn" href="#/">Bosh sahifa</a></div>`;
  const mine=own.some(o=>o.id===l.id);
  return `<div class="wrap page"><div class="head"><div><h1>${esc(l.title)}</h1><p class="mute">${esc(l.city)}, ${rate(l)}${l.reviews?`, ${l.reviews} ta sharh`:''}</p></div>${heart(l.id)}</div>
  <div class="gal n${Math.min(l.photos.length,5)}">${l.photos.slice(0,5).map((_,i)=>`<button data-zoom="${i}" aria-label="${i+1}-rasmni kattalashtirish">${img(l,i,false)}</button>`).join('')}</div><dialog id="zoom" data-id="${l.id}" aria-label="Rasmlar"><button class="btn o" data-close>Yopish</button><div class="big"></div><div class="zn"><button class="btn o" data-turn="-1">Oldingi</button><span></span><button class="btn o" data-turn="1">Keyingi</button></div></dialog><div class="two"><div>
  <section class="sec"><h2>Mezbon: ${esc(l.host)}</h2><p class="mute">${l.guests} mehmon, ${l.rooms} xona, ${l.beds} yotoq</p></section>
  <section class="sec"><p>${esc(l.text)}</p></section>
  <section class="sec"><h2>Qulayliklar</h2>${l.am.length?`<ul class="am">${l.am.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>`:'<p class="mute">Ko\'rsatilmagan</p>'}</section>
  ${mine?`<section class="sec"><button class="btn o" data-remove="${l.id}">E'lonni o'chirish</button></section>`:''}</div>
  <form class="book" data-form="book" data-id="${l.id}"><p><b class="big">${money(l.price)}</b> / kecha</p><div class="pair"><label class="f">Kelish<input type="date" name="from" required min="${today()}" value="${q.from}"></label><label class="f">Ketish<input type="date" name="to" required min="${plus(q.from||today(),1)}" value="${q.to}"></label></div>
  <label class="f">Mehmonlar<select name="guests">${opt(Array.from({length:l.guests},(_,i)=>[i+1,i+1]),Math.min(q.guests,l.guests))}</select></label><button class="btn">Bron qilish</button><div class="sum" aria-live="polite"></div></form></div></div>`},
  sevimlilar(){const r=favs.map(get).filter(Boolean);return `<div class="wrap page"><h1>Sevimlilar</h1><br>${r.length?`<div class="grid">${r.map(card).join('')}</div>`:`<div class="empty"><p>Yoqqan uyni saqlash uchun yurakchani bosing.</p><a class="btn" href="#/">Uylarni ko'rish</a></div>`}</div>`},
  safarlar(){return `<div class="wrap page"><h1>Safarlarim</h1><br>${trips.map(t=>{const l=get(t.id);return l?`<article class="trip"><div class="pic">${img(l)}</div><div><h2>${esc(l.title)}</h2><p class="mute">${esc(l.city)}, ${show(t.from)} – ${show(t.to)}, ${t.guests} mehmon</p><p><b>${money(t.total)}</b></p></div><button class="btn o" data-cancel="${t.key}">Bekor qilish</button></article>`:''}).join('')||`<div class="empty"><p>Hali bron qilingan uy yo'q.</p><a class="btn" href="#/">Uy tanlash</a></div>`}</div>`},
  mezbon(){return `<div class="wrap page"><h1>Uyingizni joylang</h1><form class="host" data-form="host"><label class="f">Sarlavha<input name="title" required maxlength="60" placeholder="Masalan: Bog'li sokin hovli"></label>
  <div class="pair"><label class="f">Shahar, davlat<input name="city" required maxlength="60"></label><label class="f">Turi<select name="type">${opt(Object.entries(TYPES))}</select></label></div>
  <div class="pair"><label class="f">Mehmonlar<input type="number" name="guests" min="1" max="16" value="2" required></label><label class="f">Xonalar<input type="number" name="rooms" min="1" max="20" value="1" required></label></div>
  <div class="pair"><label class="f">Yotoqlar<input type="number" name="beds" min="1" max="30" value="1" required></label><label class="f">Bir kecha narxi, $<input type="number" name="price" min="1" max="100000" required></label></div>
  <label class="f">Fotolar (5 tagacha)<input type="file" name="files" accept="image/*" multiple required></label><label class="f">Mezbon ismi<input name="host" required maxlength="40"></label><label class="f">Tavsif<textarea name="text" rows="4" required maxlength="600"></textarea></label>
  <fieldset class="checks"><legend>Qulayliklar</legend>${AMEN.map(a=>`<label><input type="checkbox" name="am" value="${a}"> ${a}</label>`).join('')}</fieldset><button class="btn" style="justify-self:start">E'lonni joylash</button></form></div>`}
};
function render(){
  const[,p,id]=location.hash.split('/'), k=Object.hasOwn(pages,p||'home')?(p||'home'):'home';
  $app.innerHTML=pages[k](id);
  $('#nav').innerHTML=[['sevimlilar','Sevimlilar'],['safarlar','Safarlarim'],['mezbon','Uy joylash']].map(([a,t])=>`<a href="#/${a}"${a===k?' aria-current="page"':''}>${t}</a>`).join('');
  if(k==='uy')total();
}
function total(){
  const f=$('[data-form=book]');if(!f)return false;
  const l=get(f.dataset.id),a=f.from.value,b=f.to.value,n=nights(a,b),s=f.querySelector('.sum');
  if(!a||!b){s.innerHTML='<p class="mute">Narxni ko\'rish uchun sanalarni tanlang.</p>';return false}
  const e=a<today()?"Kelish sanasi o'tib ketgan.":n<1?"Ketish sanasi kelishdan keyin bo'lishi kerak.":busy(l.id,a,b)?'Bu sanalar band. Boshqa kunlarni tanlang.':'';
  if(e){s.innerHTML=`<p class="err">${e}</p>`;return false}
  const sub=l.price*n,fee=Math.round(sub*.1);
  s.innerHTML=`<div><span>${money(l.price)} × ${n} kecha</span><span>${money(sub)}</span></div><div><span>Xizmat haqi (10%)</span><span>${money(fee)}</span></div><div class="tot"><span>Jami</span><span>${money(sub+fee)}</span></div>`;
  return sub+fee;
}
let zi=0;function zoom(i){const z=$('#zoom'),l=get(z.dataset.id),n=l.photos.length;zi=(i+n)%n;z.querySelector('.big').innerHTML=img(l,zi,false);z.querySelector('.zn span').textContent=`${zi+1} / ${n}`}
// Fotoni kichraytiramiz: brauzer xotirasi cheklangan
async function shrink(file){const b=await createImageBitmap(file),k=Math.min(1,1000/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.72)}
document.addEventListener('keydown',e=>{if($('#zoom')?.open&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))zoom(zi+(e.key==='ArrowLeft'?-1:1))});
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(tt);tt=setTimeout(()=>t.className='',2500)};
addEventListener('hashchange',()=>{render();scrollTo(0,0)});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.step){const c=b.closest('.item'),l=get(c.dataset.card),n=l.photos.length,i=(+c.dataset.i+ +d.step+n)%n;c.dataset.i=i;c.querySelector('.pic').innerHTML=img(l,i,false);c.querySelectorAll('.dots i').forEach((x,k)=>x.className=k===i?'on':'');return}
  if(d.zoom){zoom(+d.zoom);$('#zoom').showModal();return}
  if(d.turn){zoom(zi+ +d.turn);return}
  if('close' in d){$('#zoom').close();return}
  if(d.fav){const id=+d.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];store('favs',favs);
    if(location.hash==='#/sevimlilar')render();else b.setAttribute('aria-pressed',favs.includes(id));return}
  if('type' in d)q.type=d.type;
  else if('clear' in d)Object.assign(q,{city:'',from:'',to:'',guests:1,type:''});
  else if(d.cancel){trips=trips.filter(t=>t.key!==+d.cancel);store('trips',trips);toast('Bron bekor qilindi')}
  else if(d.remove){const id=+d.remove;own=own.filter(l=>l.id!==id);trips=trips.filter(t=>t.id!==id);favs=favs.filter(x=>x!==id);store('own',own);store('trips',trips);store('favs',favs);toast("E'lon o'chirildi");location.hash='#/';return}
  else return;
  render();
});
document.addEventListener('change',e=>{
  const t=e.target;if('sort' in t.dataset){q.sort=t.value;render();return}
  if(t.name==='from'&&t.value){const to=t.form.to;to.min=plus(t.value,1);if(to.value&&to.value<=t.value)to.value=to.min}
  if(t.form?.dataset.form==='book')total();
});
document.addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,fd=new FormData(f),v=Object.fromEntries(fd);
  if(f.dataset.form==='search'){Object.assign(q,{city:v.city.trim(),from:v.from,to:v.to,guests:+v.guests||1});render()}
  else if(f.dataset.form==='book'){const sum=total();if(!sum)return;trips.unshift({key:Date.now(),id:+f.dataset.id,from:v.from,to:v.to,guests:+v.guests,total:sum});store('trips',trips);toast('Bron qilindi');location.hash='#/safarlar'}
  else{const title=v.title.trim(),host=v.host.trim(),text=v.text.trim();if(!title||!host||!text){toast("Bo'sh maydonlarni to'ldiring");return}
    const btn=f.querySelector('.btn');btn.disabled=true;let photos;
    try{photos=await Promise.all(fd.getAll('files').slice(0,5).map(shrink))}catch{toast("Rasmni o'qib bo'lmadi. JPG yoki PNG tanlang.");btn.disabled=false;return}
    const id=Date.now(),old=own;own=[{id,title,host,text,photos,city:v.city.trim(),type:v.type,guests:+v.guests,rooms:+v.rooms,beds:+v.beds,price:Math.round(+v.price),rate:0,reviews:0,am:fd.getAll('am')},...own];try{store('own',own)}catch{own=old;toast("Brauzer xotirasi to'ldi. Kamroq foto tanlang.");btn.disabled=false;return}toast("E'lon joylandi");location.hash='#/uy/'+id}
});
render();
