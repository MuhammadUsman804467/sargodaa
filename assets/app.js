const $=s=>document.querySelector(s),NUM='923096763166';
const wa=t=>open('https://wa.me/'+NUM+'?text='+encodeURIComponent(t),'_blank');
let cart={};try{cart=JSON.parse(localStorage.fb)||{}}catch{}
const price=m=>m.p?'Rs '+m.p:'Price on WhatsApp';
function save(){try{localStorage.fb=JSON.stringify(cart)}catch{}draw()}
function add(n,d){cart[n]=(cart[n]||0)+d;if(cart[n]<1)delete cart[n];save()}
function cards(list){return list.map(m=>`<article>${m.i?`<img src="assets/${m.i}.jpg" alt="${m.n}" loading="lazy">`:''}<h3>${m.n}</h3><p>${m.d}</p><b>${price(m)}</b><button class="btn" data-a="${m.n}">Add to order</button></article>`).join('')}
let cat='All';
function menu(){const q=($('#q')?.value||'').toLowerCase();$('#menu').innerHTML=cards(MENU.filter(m=>(cat=='All'||m.c==cat)&&m.n.toLowerCase().includes(q)))||'<p>No match. Try another word.</p>'}
function draw(){const k=Object.keys(cart),c=k.reduce((s,n)=>s+cart[n],0);$('#count').textContent=c;
$('#items').innerHTML=k.map(n=>`<p>${n} × ${cart[n]} <button data-m="${n}" aria-label="Remove one ${n}">−</button> <button data-a="${n}" aria-label="Add one ${n}">+</button></p>`).join('')||'<p>Your order is empty. Add something from the menu.</p>';
const known=k.every(n=>MENU.find(m=>m.n==n)?.p);$('#total').textContent=k.length?(known?'Total: Rs '+k.reduce((s,n)=>s+MENU.find(m=>m.n==n).p*cart[n],0):'The total will be confirmed on WhatsApp.'):''}
document.addEventListener('click',e=>{const t=e.target.dataset;if(t.a)add(t.a,1);if(t.m)add(t.m,-1);if(t.cat){cat=t.cat;menu()}if(t.open!=null)$('#cart').showModal();if(t.close!=null)$('#cart').close()});
$('#order').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),k=Object.keys(cart);if(!k.length)return $('#total').textContent='Add at least one item first.';
wa(`New order\n${k.map(n=>cart[n]+' x '+n).join('\n')}\nName: ${f.get('name')}\nType: ${f.get('type')}\nAddress: ${f.get('addr')}\nNotes: ${f.get('note')}`)};
const b=$('#book');if(b)b.onsubmit=e=>{e.preventDefault();const f=new FormData(b);wa(`Table request\nName: ${f.get('name')}\nGuests: ${f.get('n')}\nDate and time: ${f.get('when')}`)};
if($('#menu')){const q=$('#q');if(q)q.oninput=menu;menu()}
if($('#top'))$('#top').innerHTML=cards(MENU.filter(m=>m.i).slice(1));
const h=+new Intl.DateTimeFormat('en',{hour:'numeric',hourCycle:'h23',timeZone:'Asia/Karachi'}).format(new Date());
document.querySelectorAll('.open').forEach(x=>x.textContent=h>=12?'Opens daily at 12 PM. Message us to check today’s closing time.':'Closed now. Opens at 12 PM.');
draw();
