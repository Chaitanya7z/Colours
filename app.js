fetch('/api/products').then(r=>r.json()).then(items=>{
 const host=document.getElementById('products');
 host.innerHTML=items.map(p=>`<article class="card"><div class="swatch" style="background:${p.hex}"></div><h3>${p.name}</h3><div>₹${p.price} / pack</div><div class="small">Stock: ${p.stock}</div></article>`).join('');
});
