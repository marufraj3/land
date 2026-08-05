const base='http://127.0.0.1:3100';
async function j(url,init){const r=await fetch(base+url,init);const x=await r.json().catch(()=>({}));if(!r.ok)throw new Error(url+' '+r.status+' '+JSON.stringify(x));return x}
const login=await j('/api/auth/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:'test@example.com',password:'TestPass123!'})});
const h={'content-type':'application/json',authorization:'Bearer '+login.token};
const all=await j('/api/admin/pages',{headers:h}); const main=all.pages[0];
const created=await j('/api/admin/pages',{method:'POST',headers:h,body:JSON.stringify({name:'E2E Product',slug:'e2e-product',duplicateFrom:main.id})});
created.page.status='published'; await j('/api/admin/pages/'+created.page.id,{method:'PUT',headers:h,body:JSON.stringify(created.page)});
const pub=await j('/api/public/pages/e2e-product'); const c=pub.page.config;
const order=await j('/api/public/pages/e2e-product/orders',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fullName:'Test Customer',mobileNumber:'01712345678',address:'Dhaka full test address',cityArea:'inside_dhaka',colorId:c.colors[0].id,sizeId:c.sizes[0].id,offerId:c.specialOffers[0].id})});
const orders=await j('/api/admin/orders?pageId='+created.page.id,{headers:h});
await j('/api/admin/orders/'+order.order.id,{method:'PATCH',headers:h,body:JSON.stringify({status:'Confirmed'})});
await fetch(base+'/api/admin/pages/'+created.page.id,{method:'DELETE',headers:h});
console.log(JSON.stringify({login:true,pages:all.pages.length,publicSlug:pub.page.slug,orderId:order.order.id,orderTotal:order.order.totalAmount,ordersFound:orders.orders.length,statusUpdate:true,cleanup:true},null,2));
