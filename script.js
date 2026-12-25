'use strict';
// Tarifs provisoires validés (DZD). Modifier ici pour mettre à jour le menu.
const menu = [
  ['الجبن',250,500], ['اللحم المفروم',350,700], ['التونة',300,600],
  ['الفطر',300,600], ['الأنشوفة',350,700], ['الدجاج',350,700],
  ['اللحم المفروم والفطر',400,800], ['التونة والفطر',350,700],
  ['الكريمة الطازجة والشيدر',350,700], ['رويال',450,900],
  ['الخضار',300,600], ['ثلاثة أجبان',400,800],
  ['التونة والفطر واللحم المفروم',450,900], ['سبيسيال الشاف',500,1000],
  ['أربعة أجبان',450,900], ['الفصول الأربعة',450,900], ['ثمار البحر',550,1100]
];
const number = '213554315844';
const photos = ['01','02','05','07','08','09','10','11','12','13','14','15','16','17','18'];
const $ = id => document.getElementById(id);
const money = n => new Intl.NumberFormat('fr-DZ').format(n)+' دج';
const sizes = ['عادي','ميغا'];
const selections = menu.map(()=>0);
const storageKey = 'bazine-cart-v1';
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
let cart = Object.create(null);
const savedCart = read(storageKey,{});
if(savedCart && typeof savedCart==='object') {
  for(const [key,q] of Object.entries(savedCart)){
    if(/^(?:[0-9]|1[0-6])-[01]$/.test(key)&&Number.isSafeInteger(q)&&q>0&&q<=99) cart[key]=q;
  }
}
function normalize(s){return s.normalize('NFKC').replace(/[\u064B-\u065F\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').trim()}
function render(){
  const query=normalize($('search').value);
  let count=0;
  $('items').innerHTML=menu.map(([n,normal,mega],i)=>{
    if(!normalize('بيتزا '+n).includes(query))return '';
    count++;
    return `<article class="pizza"><span class="type">بيتزا</span><h3>${n}</h3><span class="price" id="price-${i}">${money(menu[i][selections[i]+1])}</span><label>الحجم<select aria-label="حجم بيتزا ${n}" data-size="${i}"><option value="0" ${selections[i]===0?'selected':''}>عادي · ${money(normal)}</option><option value="1" ${selections[i]===1?'selected':''}>ميغا · ${money(mega)}</option></select></label><button class="btn" type="button" data-add="${i}">+ أضف إلى السلة</button></article>`;
  }).join('');
  $('empty').hidden=count!==0;
}
$('search').addEventListener('input',render);
$('items').addEventListener('change',e=>{
  if(!e.target.matches('[data-size]'))return;
  const i=+e.target.dataset.size,s=+e.target.value;
  selections[i]=s;$('price-'+i).textContent=money(menu[i][s+1]);
});
let toastTimer;
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2100)}
$('items').addEventListener('click',e=>{
  const button=e.target.closest('[data-add]');if(!button)return;
  const i=+button.dataset.add,k=i+'-'+selections[i];
  if((cart[k]||0)>=99){toast('الحد الأقصى 99');return}
  cart[k]=(cart[k]||0)+1;update();toast('تمت الإضافة إلى السلة');
});
function getLines(){return Object.entries(cart).map(([key,q])=>{
  const [i,s]=key.split('-').map(Number);
  return {key,q,name:menu[i][0],size:sizes[s],price:menu[i][1+s],subtotal:menu[i][1+s]*q};
})}
function sum(){return getLines().reduce((n,l)=>n+l.subtotal,0)}
function update(){
  const all=getLines(),total=sum();
  $('count').textContent=all.reduce((n,l)=>n+l.q,0);
  $('cartPrice').textContent=money(total);
  $('total').textContent=money(total);
  $('lines').innerHTML=all.map(l=>`<div class="cart-line"><div><strong>${l.name}</strong><small>${l.size} · ${money(l.subtotal)}</small></div><div class="qty"><button type="button" data-key="${l.key}" data-delta="-1" aria-label="إنقاص الكمية">−</button><b>${l.q}</b><button type="button" data-key="${l.key}" data-delta="1" aria-label="زيادة الكمية" ${l.q>=99?'disabled':''}>+</button></div></div>`).join('') || '<p class="subtle">السلة فارغة. اختر بيتزا من القائمة.</p>';
  $('order').disabled=all.length===0;write(storageKey,cart);
}
$('lines').addEventListener('click',e=>{
  const b=e.target.closest('[data-delta]');if(!b)return;
  const k=b.dataset.key;
  if(!cart[k])return;
  cart[k]=Math.max(0,Math.min(99,cart[k]+Number(b.dataset.delta)));
  if(!cart[k])delete cart[k];update();
});
$('cartBtn').addEventListener('click',()=>{$('dlg').showModal();update()});
$('closeCart').addEventListener('click',()=>$('dlg').close());
function orderUrl(){
  const message=['السلام عليكم، أريد طلب بيتزا من عند بازين مراد:',...getLines().map(l=>`${l.q} × ${l.name} (${l.size}) — ${money(l.subtotal)}`),'المجموع التقديري: '+money(sum()),'طريقة الطلب: '+$('service').value,'يرجى تأكيد الطلب والسعر.'].join('\n');
  return 'https://wa.me/'+number+'?text='+encodeURIComponent(message);
}
$('order').addEventListener('click',()=>{if(getLines().length)window.open(orderUrl(),'_blank','noopener,noreferrer')});
function isOpen(date=new Date()){
  const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Algiers',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date);
  const v=t=>p.find(x=>x.type===t).value;
  return v('weekday')!=='Fri' && Number(v('hour'))>=9 && Number(v('hour'))<17;
}
function hours(){const open=isOpen();$('status').textContent=open?'● مفتوح الآن':'● مغلق الآن';$('status').classList.toggle('closed',!open)}
function changeTheme(dark){document.body.classList.toggle('dark',dark);$('theme').setAttribute('aria-pressed',String(dark));$('theme').setAttribute('aria-label',dark?'الوضع النهاري':'الوضع الليلي');write('bazine-theme',dark)}
$('theme').addEventListener('click',()=>changeTheme(!document.body.classList.contains('dark')));
changeTheme(read('bazine-theme',false)===true);
$('photos').innerHTML=photos.map((p,i)=>`<button type="button" data-photo="${p}" aria-label="عرض الصورة ${i+1}"><img src="assets/photos/photo-${p}.jpg" alt="صورة من مطبخنا ${i+1}" loading="lazy"></button>`).join('');
$('photos').addEventListener('click',e=>{
  const b=e.target.closest('[data-photo]');if(!b)return;
  $('largePhoto').src='assets/photos/photo-'+b.dataset.photo+'.jpg';
  $('photoDialog').showModal();
});
$('closePhoto').addEventListener('click',()=>$('photoDialog').close());
render();update();hours();setInterval(hours,30000);
