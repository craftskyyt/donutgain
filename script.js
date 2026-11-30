const products=[
  {name:'1M Money',symbol:'★',filter:'money',color:'#ffbd25',price:'฿2.757'},
  {name:'Elytra',symbol:'◆',filter:'items',color:'#8d9bad',price:'฿128.15'},
  {name:'Skeleton Spawner',symbol:'♜',filter:'popular',color:'#4d74b7',price:'฿1.48'},
  {name:'Netherite Kit',symbol:'⬛',filter:'items',color:'#6d7281',price:'฿137.11'},
  {name:'Wither Skeleton Skull',symbol:'♠',filter:'items',color:'#9da3c2',price:'฿0.36'},
  {name:'Nether Star',symbol:'✦',filter:'popular',color:'#8be4ff',price:'฿1.07'}
];
const carousel=document.querySelector('#products');
function render(items){carousel.innerHTML=items.map((p,i)=>`<article class="product-card ${i===0?'selected':''}" data-name="${p.name}" data-price="${p.price}"><div class="slot">0${i+1} &nbsp;&nbsp;&nbsp; <span style="float:right;color:#51c9a3">● in stock</span></div><div class="art" style="color:${p.color}">${p.symbol}</div><h3>${p.name}</h3><strong>${p.price}</strong></article>`).join('');document.querySelectorAll('.product-card').forEach(card=>card.onclick=()=>{document.querySelectorAll('.product-card').forEach(c=>c.classList.remove('selected'));card.classList.add('selected');document.querySelector('.detail-name').textContent=card.dataset.name;document.querySelector('#price').textContent=card.dataset.price;});}
render(products);
document.querySelectorAll('.tab').forEach(tab=>tab.onclick=()=>{document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');const f=tab.dataset.filter;render(f==='all'?products:products.filter(p=>p.filter===f));});
document.querySelector('#search').oninput=e=>{const q=e.target.value.toLowerCase();render(products.filter(p=>p.name.toLowerCase().includes(q)));};
let amount=10;const update=()=>{document.querySelector('#amount').textContent=amount;document.querySelector('#total').textContent='฿'+(amount*2.757).toFixed(2).replace(/\.$/,'')};
document.querySelector('#plus').onclick=()=>{amount+=10;update()};document.querySelector('#minus').onclick=()=>{amount=Math.max(1,amount-10);update()};document.querySelectorAll('.presets button').forEach(b=>b.onclick=()=>{amount=parseInt(b.textContent,10);update()});
function toast(){const el=document.querySelector('#toast');el.classList.add('show');el.textContent=`Added ${amount} million to your cart`;el.style.transform='translateY(0)';setTimeout(()=>el.style.transform='translateY(100px)',2500)}
document.querySelector('#addCart').onclick=toast;document.querySelector('#heroBuy').onclick=()=>document.querySelector('#store').scrollIntoView({behavior:'smooth'});
