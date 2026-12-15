document.querySelectorAll('.gallery-thumb').forEach(button=>button.addEventListener('click',()=>{
  const main=document.querySelector('#main-product-photo');main.src=button.dataset.img;
  document.querySelectorAll('.gallery-thumb').forEach(x=>{x.classList.toggle('selected',x===button);x.setAttribute('aria-pressed',String(x===button));});
}));
document.querySelectorAll('.size-options button,.detail-colors button').forEach(button=>button.addEventListener('click',()=>{
  const group=button.parentElement;group.querySelectorAll('button').forEach(x=>{x.classList.toggle('selected',x===button);if(group.classList.contains('detail-colors'))x.setAttribute('aria-pressed',String(x===button));});
}));
document.querySelectorAll('.hotspot-dot').forEach(button=>button.addEventListener('click',()=>{
 const spot=button.closest('.hotspot');document.querySelectorAll('.hotspot').forEach(x=>{if(x!==spot){x.classList.remove('active');x.querySelector('.hotspot-dot').setAttribute('aria-expanded','false')}});
 const active=spot.classList.toggle('active');button.setAttribute('aria-expanded',String(active));
}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.hotspot.active').forEach(x=>{x.classList.remove('active');x.querySelector('.hotspot-dot').setAttribute('aria-expanded','false')})});
const item=new URLSearchParams(location.search).get('item');
const variants={
 'lumi':['Lumi Corduroy Fabric Sofa Bed','05-01-sofa.png'],
 'volterra':['Volterra coffee table','coffee-table-15.webp'],
 'nila-bed':['Nila lounge high','09-giuong.png'],
 'nila-chair':['Nila lounge high','07-03-ghe-thu-gian.png'],
 'nila-bench':['Nila lounge high','08-10-ghe-thay-giay.png'],
 'nila-screen':['Nila lounge high','09-11-binh-phong.png']
};
if(item&&variants[item]){
 const [name,img]=variants[item];document.title=`${name} | YESWOOD`;
 document.querySelector('.product-info h1').textContent=name;
 document.querySelector('.detail-breadcrumb strong').textContent=name;
 // Lumi uses the supplied coffee-table gallery. Other demo items have one image.
 if(item!=='lumi'){
  const main=document.querySelector('#main-product-photo');main.src=`assets/${img}`;main.alt=name;
  document.querySelector('.thumbs').hidden=true;
  document.querySelector('.gallery').classList.add('single-image');
 }
 // The other products have no supplied specifications or confirmed price yet.
 if(item!=='lumi'){
  document.querySelector('.product-info>small').hidden=true;
  document.querySelector('.product-info .intro').hidden=true;
  document.querySelector('.detail-accordion').hidden=true;
  const price=document.querySelector('.detail-price');if(price)price.hidden=true;
  const purchase=document.querySelector('.purchase');if(purchase)purchase.hidden=true;
 }
}


if(item==='lumi'){
  const productName='Lumi Corduroy Fabric Sofa Bed';
  document.title=`${productName} | YESWOOD`;
  document.querySelector('.product-info h1').textContent=productName;
  document.querySelector('.detail-breadcrumb strong').textContent=productName;
  const galleryImages=['06-02-sofa-giuong.png','05-sofa.png','story-sofa-full.webp','sofa-room-chairs.webp','sofa-look-room.webp'];
  const thumbs=[...document.querySelectorAll('.gallery-thumb')];
  thumbs.forEach((button,index)=>{
    if(index>=galleryImages.length){button.hidden=true;return;}
    const src=`assets/${galleryImages[index]}`;button.hidden=false;button.dataset.img=src;button.querySelector('img').src=src;button.querySelector('img').alt=`${productName} - ảnh ${index+1}`;
  });
  const main=document.querySelector('#main-product-photo');main.src=`assets/${galleryImages[0]}`;main.alt=productName;
  const editorialImages=['story-sofa-full.webp','sofa-room-chairs.webp','sofa-look-room.webp'];document.querySelectorAll('.detail-editorial img').forEach((image,index)=>{image.src=`assets/${editorialImages[index]}`;image.alt=`${productName} trong không gian sống`;});
  const look=document.querySelector('.detail-look .look-image>img');if(look){look.src='assets/sofa-look-room.webp';look.alt='Sofa Lumi trong không gian phòng khách';}
}

const quantityOutput=document.querySelector('#product-quantity');
let quantity=Math.max(1,Number(quantityOutput?.value||quantityOutput?.textContent||1));
document.querySelectorAll('[data-qty]').forEach(button=>button.addEventListener('click',()=>{quantity=Math.max(1,quantity+(button.dataset.qty==='plus'?1:-1));if(quantityOutput)quantityOutput.textContent=String(quantity);}));
const addButton=document.querySelector('#add-to-cart');
if(addButton)addButton.addEventListener('click',()=>{
  const product={id:item||'lumi',name:document.querySelector('.product-info h1')?.textContent||'Sản phẩm YESWOOD',code:document.querySelector('.product-info>small')?.textContent||'',price:22000000,quantity,image:document.querySelector('#main-product-photo')?.getAttribute('src')||''};
  let cart=[];try{cart=JSON.parse(localStorage.getItem('yeswood-cart')||'[]');}catch{}
  const existing=cart.find(row=>row.id===product.id);if(existing)existing.quantity+=quantity;else cart.push(product);
  localStorage.setItem('yeswood-cart',JSON.stringify(cart));
  const feedback=document.querySelector('#cart-feedback');if(feedback)feedback.textContent=`Đã thêm ${quantity} sản phẩm vào giỏ hàng.`;
});

if(item==='lumi'){const firstThumb=document.querySelector('.gallery-thumb:not([hidden])');if(firstThumb){firstThumb.classList.add('selected');firstThumb.setAttribute('aria-pressed','true');}}
