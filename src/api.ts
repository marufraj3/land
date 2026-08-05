import type { CustomerOrder, LandingPage } from './types';
const TOKEN_KEY='lp_admin_token';
export const getToken=()=>localStorage.getItem(TOKEN_KEY);
export const setToken=(v:string|null)=>v?localStorage.setItem(TOKEN_KEY,v):localStorage.removeItem(TOKEN_KEY);
async function request<T>(url:string,init:RequestInit={}){
  const headers:any={...(init.headers||{})};
  if(!(init.body instanceof FormData)) headers['Content-Type']='application/json';
  const token=getToken(); if(token) headers.Authorization=`Bearer ${token}`;
  const r=await fetch(url,{...init,headers}); const data=await r.json().catch(()=>({}));
  if(!r.ok) throw new Error(data.message||'Request failed'); return data as T;
}
export const api={
  login:(email:string,password:string)=>request<{token:string}>('/api/auth/login',{method:'POST',body:JSON.stringify({email,password})}),
  publicPage:(slug:string)=>request<{page:LandingPage}>(`/api/public/pages/${encodeURIComponent(slug)}`),
  pages:()=>request<{pages:LandingPage[]}>('/api/admin/pages'),
  createPage:(body:any)=>request<{page:LandingPage}>('/api/admin/pages',{method:'POST',body:JSON.stringify(body)}),
  updatePage:(id:string,body:any)=>request<{page:LandingPage}>(`/api/admin/pages/${id}`,{method:'PUT',body:JSON.stringify(body)}),
  deletePage:(id:string)=>request<void>(`/api/admin/pages/${id}`,{method:'DELETE'}),
  orders:(pageId?:string)=>request<{orders:CustomerOrder[]}>(`/api/admin/orders${pageId?`?pageId=${pageId}`:''}`),
  updateOrder:(id:string,status:string)=>request<{order:CustomerOrder}>(`/api/admin/orders/${id}`,{method:'PATCH',body:JSON.stringify({status})}),
  placeOrder:(slug:string,body:any)=>request<{order:CustomerOrder}>(`/api/public/pages/${encodeURIComponent(slug)}/orders`,{method:'POST',body:JSON.stringify(body)}),
  upload:async(file:File)=>{const form=new FormData();form.append('image',file);return request<{url:string}>('/api/admin/upload',{method:'POST',body:form});}
};
