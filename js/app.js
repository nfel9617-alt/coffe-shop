const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sv=b=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100">'+b+'</svg>');
const IM={p1:'assets/p1.webp',p2:'assets/p2.webp',p3:'assets/p3.webp',p4:'assets/p4.webp',p5:'assets/p5.webp',p6:'assets/p6.webp',
cake:sv('<path fill="#6b4423" d="M8 70h104v12a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5z"/><path fill="#f3e2c0" d="M8 70V40l104 12v18z"/><path fill="#c2362f" d="M8 40l104 12v6c-20 8-30-2-50 0S28 56 8 48z"/><circle cx="64" cy="38" r="9" fill="#e03a3a"/><ellipse cx="61" cy="35" rx="3" ry="2" fill="#fff" opacity=".6"/>'),
smo:sv('<path fill="#f48fb1" d="M30 30h60l-7 62H37z"/><path fill="#fce4ec" d="M30 30h60l-1.5 14h-57z"/><path fill="#fff" opacity=".35" d="M36 34h6l-3 54h-3z"/><rect x="66" y="4" width="6" height="52" rx="3" fill="#291C0E" transform="rotate(14 69 30)"/>'),
cof:sv('<ellipse cx="60" cy="88" rx="46" ry="9" fill="#A78D78"/><path fill="#fff7ee" d="M26 44h60v22a24 24 0 0 1-24 24H50a24 24 0 0 1-24-24z"/><path fill="none" stroke="#fff7ee" stroke-width="7" d="M86 50h4a10 10 0 0 1 0 20h-6"/><ellipse cx="56" cy="44" rx="30" ry="6" fill="#5a3818"/><path fill="none" stroke="#A78D78" stroke-width="3" stroke-linecap="round" d="M44 30q-6-8 0-14M62 30q-6-8 0-14"/>'),
don:sv('<path fill="#e0a96d" fill-rule="evenodd" d="M18 54a42 42 0 1 0 84 0a42 42 0 1 0-84 0zM48 54a12 12 0 1 0 24 0a12 12 0 1 0-24 0z"/><path fill="#f06292" fill-rule="evenodd" d="M26 54a34 34 0 1 0 68 0a34 34 0 1 0-68 0zM48 54a12 12 0 1 0 24 0a12 12 0 1 0-24 0z"/><path stroke="#fff" stroke-width="4" stroke-linecap="round" d="M34 40l5 3M80 34l-4 5M84 66l-5-2M44 74l4-4M70 24l-3 5"/>')};
IM.s1=IM.p1;IM.s2=IM.p2;IM.s3=IM.p3;IM.s4=IM.p4;
const src=v=>v&&v[0]=='@'?IM[v.slice(1)]:v;
/* DATABASE: paste your Apps Script Web App URL between the quotes. Empty = local demo mode. */
const CFG=window.CFG||{};const API=CFG.API||'';
let PW='',AR=[],AO=[];
const call=async(a,d={})=>{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:a,pw:PW,...d})}),j=await r.json();if(j.error)throw new Error(j.error);return j};
const pt={};const push=k=>{if(!API||!PW)return;clearTimeout(pt[k]);pt[k]=setTimeout(()=>call(k=='menu'?'saveMenu':'saveInfo',k=='menu'?{menu:D.menu}:{info:D.info}).then(()=>toast('Saved to database')).catch(e=>toast('Save failed: '+e.message)),1200)};
const refAO=()=>call('ordersAdmin').then(j=>{AO=j.orders;panel()}).catch(e=>toast(e.message));
const refAR=()=>call('reviewsAdmin').then(j=>{AR=j.reviews;panel()}).catch(e=>toast(e.message));
const CATS=['Cakes','Smoothies','Coffee','Desserts'];
const DEF={pw:'admin1234',info:{name:'Coffee Shop',tag:'Good coffee,\nbetter company.',sub:'Fresh coffee, sweet bites and a corner that feels like yours.',about:'Slow mornings, loud conversations, late-night study sessions: this corner runs on all three.\nCome as you are, bring your people and stay as long as the playlist holds.',vibes:'Wi-Fi that keeps up|Fast, free and strong at every table.\nPlug in, stay a while|Sockets within reach for long study sessions.\nOrder from your phone|Pick your drink online, walk in, sip.',hours:'Sat – Thu: 8:00 – 23:00\nFri: 14:00 – 23:00',loc:'Your street, your city',res:'Planning a get-together? Reserve a table in a minute.',wa:CFG.WA||'213549458915',phone:'0549 45 89 15',email:'hello@coffeeshop.com',fb:'https://facebook.com/',ig:'https://instagram.com/',aboutImg:'@p3',contactImg:'@p1'},
menu:[{id:1,name:'Cheesecake',desc:'Creamy New York style with a berry sauce.',price:'450',cat:'Cakes',img:'@cake',pop:true},{id:2,name:'Smoothie',desc:'Strawberry, banana and a splash of milk.',price:'380',cat:'Smoothies',img:'@smo',pop:true},{id:3,name:'Caffè',desc:'Double espresso with silky steamed milk.',price:'250',cat:'Coffee',img:'@cof',pop:true},{id:4,name:'Dessert',desc:'Glazed donut of the day, baked this morning.',price:'300',cat:'Desserts',img:'@don',pop:true},
{id:5,name:'Iced Latte',desc:'Cold brew, milk and ice.',price:'320',cat:'Coffee',img:'@cof'},{id:6,name:'Mango Smoothie',desc:'Ripe mango, yogurt and honey.',price:'400',cat:'Smoothies',img:'@smo'},{id:7,name:'Tiramisu',desc:'Mascarpone, espresso-soaked biscuit, cocoa.',price:'420',cat:'Cakes',img:'@cake'},{id:8,name:'Chocolate Donut',desc:'Dark chocolate glaze and crunchy topping.',price:'280',cat:'Desserts',img:'@don'}],
reviews:[{id:1,name:'Amina K.',text:'Came for a quick espresso and stayed three hours. The cheesecake alone is worth the trip.',ph:['@p3','@p1','@p2']},{id:2,name:'Yacine B.',text:'Friendly team, great playlist and properly thick smoothies. Our new study spot.',ph:['@p6','@p4','@p5']}]};
let D;try{D=JSON.parse(localStorage.getItem('cs1'))}catch(e){}D=D||structuredClone(DEF);D.info=Object.assign({},DEF.info,D.info);
const save=()=>{try{localStorage.setItem('cs1',JSON.stringify(D));return 1}catch(e){toast('Storage full: use smaller photos or delete some.')}};
let tt;const toast=m=>{const t=$('#ts');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)};
const wa=t=>D.info.wa?'https://wa.me/'+D.info.wa.replace(/\D/g,'')+'?text='+encodeURIComponent(t):0;
const SEEN=new Set();
const card=m=>`<article class="card${SEEN.has(String(m.id))?' in sn':''}" data-id="${m.id}"><span class="tg">${esc(m.cat)}</span><div class="ph"><i></i><img src="${esc(src(m.img))}" alt="" width="168" height="168" loading="lazy" decoding="async"></div><h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p><div class="pr"><span class="price">${esc(m.price)} DA</span><button class="add" data-add="${m.id}" aria-label="Add ${esc(m.name)} to cart">+</button></div></article>`;
const rev=r=>{const p=r.ph.slice(0,3);return `<article><div class="col n${p.length}">${p.map(x=>`<img src="${esc(src(x))}" alt="Photo from ${esc(r.name)}" loading="lazy" decoding="async">`).join('')}</div><div class="bub gl"><b><i>${esc(r.name[0]||'?')}</i>${esc(r.name)}</b><q>${esc(r.text)}</q></div></article>`};
function render(){const I=D.info,T=(i,v)=>$('#'+i).textContent=v;
['nm1','nm2','nm3'].forEach(i=>T(i,I.name));document.title=I.name;
$('#tag').innerHTML=I.tag.split('\n').map((l,i)=>i?`<em>${esc(l)}</em>`:esc(l)).join('<br>');
T('sub',I.sub);T('abt',I.about);T('hrs',I.hours);T('loc',I.loc);T('res',I.res);T('em',I.email);
$('#vb').innerHTML=I.vibes.split('\n').filter(Boolean).map(l=>{const[a,b]=l.split('|');return `<li><div><b>${esc(a)}</b><span>${esc(b||'')}</span></div></li>`}).join('');
$('#aimg').src=src(I.aboutImg);$('#cimg').src=src(I.contactImg);
$('#em').href='mailto:'+I.email;$('#fb').href=I.fb||'#';$('#ig').href=I.ig||'#';
const tl=$('#tel');tl.textContent=I.phone?'Call us: '+I.phone:'';tl.href='tel:'+String(I.phone).replace(/[^\d+]/g,'');
let ld=$('#ld');if(!ld){ld=document.createElement('script');ld.type='application/ld+json';ld.id='ld';document.head.appendChild(ld)}
ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'CafeOrCoffeeShop',name:I.name,description:I.sub,telephone:I.phone,email:I.email,address:I.loc,url:location.href.split('#')[0]});
[['ord','Hi! I’d like to order'],['bk','Hi! I’d like to book a table']].forEach(([i,t])=>{const a=$('#'+i),u=wa(t);a.href=u||(i=='ord'?'#full-menu':'#contact');u?(a.target='_blank',a.rel='noopener'):a.removeAttribute('target')});
$('#pop').innerHTML=D.menu.filter(m=>m.pop).slice(0,4).map(card).join('');
$('#rv').innerHTML=D.reviews.map(rev).join('');if(!$('#full-menu').hidden)fm();obs();badge()}
let cat='All';function fm(){const q=$('#fq').value.toLowerCase();$('#ch').innerHTML=['All',...CATS].map(c=>`<button class="btn ${c==cat?'on':''}" data-cat="${c}">${c}</button>`).join('');
const L=D.menu.filter(m=>(cat=='All'||m.cat==cat)&&(m.name+m.desc).toLowerCase().includes(q));$('#fg').innerHTML=L.map(card).join('')||'<p style="grid-column:1/-1;text-align:center">Nothing matches that search.</p>';obs()}
const route=()=>{const on=location.hash=='#full-menu',f=$('#full-menu');f.hidden=!on;document.body.style.overflow=on?'hidden':'';if(on){cat='All';$('#fq').value='';fm();f.scrollTop=0}};
addEventListener('hashchange',route);
$('#fq').oninput=fm;$('#ch').onclick=e=>{const b=e.target.closest('[data-cat]');if(b){cat=b.dataset.cat;fm()}};
const rd=(f,max)=>new Promise(r=>{const i=new Image,u=URL.createObjectURL(f);i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL(f.type=='image/png'?'image/png':'image/jpeg',.82))};i.src=u});
/* 3D tilt: the card and its dish move together */
let lc;const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.addEventListener('pointermove',e=>{if(RM||e.pointerType=='touch')return;const c=e.target.closest&&e.target.closest('.card');if(lc&&lc!=c)lc.style.transform='';if(!c){lc=0;return}
const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
c.style.transform=`perspective(900px) rotateX(${-y*14}deg) rotateY(${x*16}deg) translateY(-6px)`;c.style.setProperty('--mx',(x+.5)*100+'%');c.style.setProperty('--my',(y+.5)*100+'%');lc=c});
$('#shr').onclick=()=>$('#rm').showModal();
$$('[data-c]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()}));
$('#rs').onclick=async()=>{const n=$('#rn').value.trim(),t=$('#rt').value.trim();if(!n||!t)return toast('Add your name and a few words.');if($('#hp').value)return;
const ph=await Promise.all([...$('#rf').files].slice(0,3).map(f=>rd(f,640)));
if(API){$('#rs').disabled=true;try{await call('addReview',{name:n,text:t,ph});toast('Thanks! Your review will appear once approved.')}catch(e){$('#rs').disabled=false;return toast('Could not send your review. Try again.')}$('#rs').disabled=false}
else{D.reviews.unshift({id:Date.now(),name:n,text:t,ph:ph.length?ph:['@p'+(1+D.reviews.length%6)]});if(!save())D.reviews.shift();toast('Thanks! Your review is up.')}
render();$('#rm').close();$('#rn').value=$('#rt').value=$('#rf').value=''};
$('#bm').onclick=()=>$('#nv').classList.toggle('open');$$('nav li a').forEach(a=>a.addEventListener('click',()=>$('#nv').classList.remove('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$('nav li a').forEach(a=>a.classList.toggle('on',a.hash=='#'+e.target.id))),{rootMargin:'-45% 0px -50%'});$$('section[id]').forEach(s=>io.observe(s));
/* admin */
const A=$('#adm');let ok=0,tab='menu';
const FL=[['name','Shop name'],['tag','Hero title (2 lines)','t'],['sub','Hero subtitle'],['about','About text','t'],['vibes','Vibe highlights (one per line: Title|Text)','t'],['hours','Opening hours (one line per day)','t'],['loc','Location'],['res','Reservations text'],['phone','Phone shown on the site'],['wa','WhatsApp number, international format (213549458915)'],['email','Email'],['fb','Facebook link'],['ig','Instagram link']];
function panel(){if(!ok){A.innerHTML=`<button class="x" data-c>&times;</button><h2>Admin</h2><input id="pw" type="password" placeholder="Password" autocomplete="off"><button class="btn pop" data-a="go">Enter</button>`;return}
const tb=(API?['menu','info','orders','reviews']:['menu','info','reviews']).map(t=>`<button class="btn ${t==tab?'on':''}" data-a="tab" data-t="${t}">${t[0].toUpperCase()+t.slice(1)}</button>`).join('');let b='';
if(tab=='menu')b=BGCTL()+D.menu.map(m=>`<div class="row"><img src="${esc(src(m.img))}" alt=""><div class="f"><div class="g"><input data-m="${m.id}" data-f="name" value="${esc(m.name)}" placeholder="Name"><input data-m="${m.id}" data-f="price" value="${esc(m.price)}" placeholder="Price (DA)"><select data-m="${m.id}" data-f="cat">${CATS.map(c=>`<option ${c==m.cat?'selected':''}>${c}</option>`).join('')}</select></div><input data-m="${m.id}" data-f="desc" value="${esc(m.desc)}" placeholder="Short description"><label><input type="checkbox" data-m="${m.id}" data-f="pop" ${m.pop?'checked':''}>Show on home (max 4)</label><label>Photo (transparent PNG works best) <input type="file" accept="image/*" data-m="${m.id}" data-f="img"></label> <button class="btn" data-a="del" data-id="${m.id}" style="padding:4px 14px">Delete</button></div></div>`).join('')+`<button class="btn pop" data-a="add">Add item</button>`;
if(tab=='info')b=FL.map(([k,l,t])=>`<label>${l}${t?`<textarea data-k="${k}">${esc(D.info[k])}</textarea>`:`<input data-k="${k}" value="${esc(D.info[k])}">`}</label>`).join('')+[['aboutImg','About photo'],['contactImg','Contact photo']].map(([k,l])=>`<label>${l}<input type="file" accept="image/*" data-k="${k}"></label>`).join('')+(API?'':`<label>Admin password<input data-k="pw" value="${esc(D.pw)}"></label>`);
if(tab=='reviews')b=(API?AR:D.reviews).map(r=>`<div class="row"><div class="f"><b>${esc(r.name)}</b>${r.status=='pending'?' (waiting for approval)':''}<p>${esc(r.text)}</p></div>${r.status=='pending'?`<button class="btn pop" data-a="appr" data-id="${r.id}" style="padding:4px 14px">Approve</button>`:''}<button class="btn" data-a="rdel" data-id="${r.id}" style="padding:4px 14px">Delete</button></div>`).join('')||'<p>No reviews yet.</p>';
if(tab=='orders')b=`<button class="btn" data-a="rord" style="margin-bottom:12px">Refresh</button>`+(AO.map(o=>`<div class="row"><div class="f"><b>#${esc(o.no)}</b> &middot; ${esc(o.name)} &middot; <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a> &middot; ${esc(o.total)} DA<p>${esc(o.items)}</p>${o.note?`<p>Note: ${esc(o.note)}</p>`:''}<select data-o="${esc(o.no)}">${['new','preparing','ready','done','cancelled'].map(s=>`<option ${s==o.status?'selected':''}>${s}</option>`).join('')}</select></div></div>`).join('')||'<p>No orders yet.</p>');
A.innerHTML=`<button class="x" data-c>&times;</button><h2>Admin</h2><div class="tabs">${tb}${API?'<button class="btn" data-a="seed">Save all to database</button>':''}</div>${b}`}
A.onclick=e=>{if(e.target.dataset.c!==undefined)return A.close();const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,id=t.dataset.id;
if(a=='go'){if(API){PW=$('#pw').value;call('login').then(()=>{ok=1;panel();refAR()}).catch(()=>{PW='';toast('Wrong password.')});return}if($('#pw').value==D.pw)ok=1;else toast('Wrong password.')}
if(a=='tab'){tab=t.dataset.t;if(API&&tab=='reviews')refAR();if(API&&tab=='orders')refAO()}
if(a=='rord'){refAO();return}
if(a=='seed'){push('menu');push('info');return}
if(a=='add'){D.menu.push({id:Date.now(),name:'New item',desc:'',price:'0',cat:'Coffee',img:'@cof'});save();render();push('menu')}
if(a=='del'){D.menu=D.menu.filter(m=>m.id!=id);save();render();push('menu')}
if(a=='rdel'){if(API){call('delReview',{id}).then(()=>{refAR();load()}).catch(e=>toast(e.message))}else{D.reviews=D.reviews.filter(r=>r.id!=id);save();render()}if(API)return}
if(a=='appr'){call('approve',{id}).then(()=>{refAR();load()}).catch(e=>toast(e.message));return}
panel()};
A.oninput=e=>{const t=e.target,k=t.dataset;if(t.id=='bgon'||t.id=='bgtol'){BG.on=$('#bgon').checked;BG.tol=+$('#bgtol').value;return}if(t.type=='file'||t.id=='pw')return;const v=t.type=='checkbox'?t.checked:t.value;
if(k.o){call('orderStatus',{no:k.o,status:v}).then(()=>toast('Status updated')).catch(e=>toast(e.message));return}
if(k.m)D.menu.find(x=>x.id==k.m)[k.f]=v;else if(k.k=='pw')D.pw=v;else if(k.k)D.info[k.k]=v;save();render();if(k.m)push('menu');else if(k.k&&k.k!='pw')push('info')};
A.onchange=async e=>{const t=e.target;if(t.type!='file'||!t.files[0])return;const k=t.dataset;let u;if(k.m&&k.f=='img'&&BG.on){toast('Removing background…');u=await rmbg(t.files[0],BG.tol)}else u=await rd(t.files[0],k.m?600:1000);
if(API){toast('Uploading photo…');try{u=(await call('upload',{data:u,name:t.files[0].name})).url}catch(e){return toast('Upload failed: '+e.message)}}
if(k.m)D.menu.find(x=>x.id==k.m).img=u;else D.info[k.k]=u;save();render();panel();push(k.m?'menu':'info')};
A.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.id=='pw')A.querySelector('[data-a=go]').click()});
const openAdm=()=>{panel();A.showModal()};A.addEventListener('close',()=>{ok=0;PW=''});let lk=0,lt,lp;
document.addEventListener('click',e=>{if(!e.target.closest('.logo'))return;clearTimeout(lt);lt=setTimeout(()=>lk=0,1600);if(++lk>=5){lk=0;openAdm()}});
document.addEventListener('pointerdown',e=>{if(e.target.closest('.logo'))lp=setTimeout(openAdm,1500)});['pointerup','pointercancel','dragstart'].forEach(n=>document.addEventListener(n,()=>clearTimeout(lp)));
/* cart */
let C={};try{C=JSON.parse(localStorage.getItem('cs_cart'))||{}}catch(e){}
const num=v=>parseInt(String(v).replace(/\D/g,''))||0,fmt=n=>n.toLocaleString('en-US')+' DA';
const items=()=>Object.keys(C).map(id=>({m:D.menu.find(x=>x.id==id),q:C[id]})).filter(x=>x.m&&x.q>0),total=()=>items().reduce((s,{m,q})=>s+num(m.price)*q,0);
const keep=()=>{try{localStorage.setItem('cs_cart',JSON.stringify(C))}catch(e){}};
function badge(){const n=items().reduce((s,x)=>s+x.q,0);$$('.cc').forEach(b=>{b.textContent=n;b.hidden=!n})}
function cartUI(){const L=items();$('#cl').innerHTML=L.length?L.map(({m,q})=>`<div class="ci"><img src="${esc(src(m.img))}" alt=""><div><b>${esc(m.name)}</b><div>${fmt(num(m.price))}</div><div class="q"><button data-q="${m.id}" data-d="-1" aria-label="Less">&minus;</button>${q}<button data-q="${m.id}" data-d="1" aria-label="More">+</button></div></div><button class="x2" data-q="${m.id}" data-d="-99" aria-label="Remove ${esc(m.name)}">&times;</button></div>`).join(''):'<p>Your cart is empty. Pick something tasty from the menu.</p>';
$('#ctot').textContent=fmt(total());$('#cform').hidden=!L.length;$('#cgo').textContent=D.info.wa?'Send order on WhatsApp':'Copy my order'}
const orderText=(no)=>{const g=i=>$('#'+i).value.trim();return `Hi! I’d like to order from ${D.info.name}${no?` (order #${no})`:''}:\n`+items().map(({m,q})=>`• ${q} × ${m.name} — ${fmt(num(m.price)*q)}`).join('\n')+`\nTotal: ${fmt(total())}`+(g('cn')?`\nName: ${g('cn')}`:'')+(g('cp')?`\nPhone: ${g('cp')}`:'')+(g('co')?`\nNote: ${g('co')}`:'')};
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]'),q=e.target.closest('[data-q]'),o=e.target.closest('.cb');
if(a){C[a.dataset.add]=(C[a.dataset.add]||0)+1;keep();badge();$$('.cc').forEach(b=>{b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')});toast('Added to your cart')}
if(q){const id=q.dataset.q;C[id]=Math.max(0,(C[id]||0)+ +q.dataset.d);if(!C[id])delete C[id];keep();badge();cartUI()}
if(o){cartUI();$('#cd').showModal()}});
$('#cclr').onclick=()=>{C={};keep();badge();cartUI()};
$('#cgo').onclick=async()=>{const g=i=>$('#'+i).value.trim();if(!g('cn')||!g('cp'))return toast('Add your name and phone number.');
if(!/^[0-9+\s]{8,16}$/.test(g('cp')))return toast('Please check your phone number.');if($('#hp2').value)return;
const L=items(),btn=$('#cgo'),pre=D.info.wa?window.open('','_blank'):null;let no='';btn.disabled=true;
if(API){try{no=(await call('addOrder',{name:g('cn'),phone:g('cp'),note:g('co'),items:L.map(({m,q})=>({id:m.id,q}))})).no}catch(e){toast('Could not save the order online. Sending it by WhatsApp instead.')}}
const txt=orderText(no),u=wa(txt);
if(u){if(pre)pre.location.href=u;else window.open(u,'_blank')}else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast('Order copied. Send it to the shop.')).catch(()=>toast('Could not copy the order.'));
btn.disabled=false;if(no||u){C={};keep();badge();cartUI();$('#cd').close();toast(no?'Order #'+no+' received. Thank you!':'Order sent. Thank you!')}};
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');SEEN.add(e.target.dataset.id);cio.unobserve(e.target)}}),{threshold:.12});
const obs=()=>$$('.card:not(.in)').forEach((c,j)=>{c.style.setProperty('--i',j%4);cio.observe(c)});
/* background removal: flood-fills the plain backdrop from the photo edges, then crops to a square */
let BG={on:true,tol:32};
const BGCTL=()=>`<div class="row" style="align-items:center;gap:20px;flex-wrap:wrap"><label><input type="checkbox" id="bgon" ${BG.on?'checked':''}>Remove plain background from new dish photos</label><label>Strength <input type="range" id="bgtol" min="8" max="90" value="${BG.tol}" style="width:140px;margin:0"></label></div>`;
const rmbg=(f,tol,max=560)=>new Promise(r=>{const i=new Image,u=URL.createObjectURL(f);i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),w=Math.round(i.width*k),h=Math.round(i.height*k),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);URL.revokeObjectURL(u);
const im=x.getImageData(0,0,w,h),d=im.data;let R=0,G=0,B=0;[[0,0],[w-1,0],[0,h-1],[w-1,h-1]].forEach(([a,b])=>{const p=(b*w+a)*4;R+=d[p];G+=d[p+1];B+=d[p+2]});R/=4;G/=4;B/=4;
const m=new Uint8Array(w*h),q=[],add=(a,b)=>{const j=b*w+a,p=j*4;if(!m[j]&&Math.hypot(d[p]-R,d[p+1]-G,d[p+2]-B)<=tol*2.2){m[j]=1;q.push(j)}};
for(let a=0;a<w;a++){add(a,0);add(a,h-1)}for(let b=0;b<h;b++){add(0,b);add(w-1,b)}
while(q.length){const j=q.pop(),a=j%w,b=(j/w)|0;a>0&&add(a-1,b);a<w-1&&add(a+1,b);b>0&&add(a,b-1);b<h-1&&add(a,b+1)}
let x0=w,y0=h,x1=0,y1=0;
for(let b=0;b<h;b++)for(let a=0;a<w;a++){const j=b*w+a;if(m[j]){d[j*4+3]=0;continue}if((a>0&&m[j-1])||(a<w-1&&m[j+1])||(b>0&&m[j-w])||(b<h-1&&m[j+w]))d[j*4+3]=120;if(a<x0)x0=a;if(a>x1)x1=a;if(b<y0)y0=b;if(b>y1)y1=b}
x.putImageData(im,0,0);if(x1<=x0||y1<=y0)return r(c.toDataURL('image/png'));
const bw=x1-x0+1,bh=y1-y0+1,s=Math.max(bw,bh),p=Math.round(s*.06),o=document.createElement('canvas');o.width=o.height=s+p*2;
o.getContext('2d').drawImage(c,x0,y0,bw,bh,p+(s-bw)/2,p+(s-bh)/2,bw,bh);r(o.toDataURL('image/png'))};i.src=u});
const load=()=>API?fetch(API+'?action=all').then(r=>r.json()).then(j=>{if(j.error||!j.seeded)return;D.info=Object.assign({},DEF.info,j.info);D.menu=j.menu;D.reviews=j.reviews;try{localStorage.setItem('cs1',JSON.stringify(D))}catch(e){}render()}).catch(()=>{}):0;
render();route();load();
/* hero video: loads after first paint, skipped on data saver or reduced motion; mobile gets a lighter portrait cut */
const hv=$('#hv'),HD='assets/hero.mp4',HM='assets/hero-m.mp4',fv=$('#fv');
if(!RM&&!(navigator.connection&&navigator.connection.saveData)){hv.src=innerWidth<700?HM:HD;hv.play().catch(()=>{});
new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?fv.play().catch(()=>{}):fv.pause())).observe(fv)}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
