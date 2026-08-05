import React, { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustBadges } from './components/TrustBadges';
import { ImageGallerySection } from './components/ImageGallerySection';
import { VideoSection } from './components/VideoSection';
import { WhyBuySection } from './components/WhyBuySection';
import { ColorSelectorSection } from './components/ColorSelectorSection';
import { SizeGuideSection } from './components/SizeGuideSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SpecialOfferSection } from './components/SpecialOfferSection';
import { FaqSection } from './components/FaqSection';
import { OrderFormSection } from './components/OrderFormSection';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { FinalCtaBanner } from './components/FinalCtaBanner';
import { StickyMobileCta } from './components/StickyMobileCta';
import { FloatingWidgets } from './components/FloatingWidgets';
import { AdminDashboard } from './components/AdminDashboard';
import type { ColorOption, CustomerOrder, LandingPage, PageSection, SizeOption, SpecialOffer } from './types';
import { api } from './api';
import { Heart, ShieldCheck, Truck } from 'lucide-react';

export default function App(){
  if(location.pathname==='/admin'||location.pathname.startsWith('/admin/')) return <AdminDashboard/>;
  const slug=location.pathname.replace(/^\/+|\/+$/g,'')||'home';
  return <PublicPage slug={slug}/>;
}

function PublicPage({slug}:{slug:string}){
  const [page,setPage]=useState<LandingPage|null>(null); const [error,setError]=useState('');
  const [color,setColor]=useState<ColorOption|null>(null); const [size,setSize]=useState<SizeOption|null>(null); const [offer,setOffer]=useState<SpecialOffer|null>(null); const [completed,setCompleted]=useState<CustomerOrder|null>(null);
  useEffect(()=>{api.publicPage(slug).then(({page})=>{setPage(page);setColor(page.config.colors.find(x=>x.inStock)||page.config.colors[0]);setSize(page.config.sizes.find(x=>x.inStock)||page.config.sizes[0]);setOffer(page.config.specialOffers.find(x=>x.isPopular)||page.config.specialOffers[0]);document.title=page.config.title}).catch(e=>setError(e.message))},[slug]);
  const sections=useMemo(()=>[...(page?.sections||[])].filter(x=>x.enabled).sort((a,b)=>a.order-b.order),[page]);
  if(error)return <div className="min-h-screen grid place-items-center bg-stone-100 text-center p-5"><div><h1 className="text-3xl font-black">404</h1><p>{error}</p></div></div>;
  if(!page||!color||!size||!offer)return <div className="min-h-screen grid place-items-center"><div className="animate-pulse font-bold">Loading…</div></div>;
  const c=page.config; const scroll=()=>document.getElementById('order-form-section')?.scrollIntoView({behavior:'smooth'});
  const render=(s:PageSection)=>{switch(s.type){
    case'hero':return <HeroSection config={c} selectedColor={color} onSelectColor={setColor} onScrollToOrder={scroll}/>;
    case'trust':return <TrustBadges badges={c.trustBadges}/>;
    case'gallery':return <ImageGallerySection images={c.heroImages}/>;
    case'video':return <VideoSection videoUrl={c.videoUrl} posterUrl={c.videoPoster} onScrollToOrder={scroll}/>;
    case'features':return <WhyBuySection features={c.whyBuyFeatures}/>;
    case'colors':return <ColorSelectorSection colors={c.colors} selectedColor={color} onSelectColor={setColor} onScrollToOrder={scroll}/>;
    case'sizes':return <SizeGuideSection sizes={c.sizes}/>;
    case'reviews':return <ReviewsSection reviews={c.reviews}/>;
    case'offers':return <SpecialOfferSection offers={c.specialOffers} selectedOfferId={offer.id} onSelectOffer={setOffer} onScrollToOrder={scroll}/>;
    case'faq':return <FaqSection faqs={c.faqs} whatsappNumber={c.whatsappNumber}/>;
    case'order':return <OrderFormSection pageSlug={page.slug} config={c} selectedColor={color} selectedSize={size} selectedOffer={offer} onSelectColor={setColor} onSelectSize={setSize} onSelectOffer={setOffer} onOrderSuccess={setCompleted}/>;
    case'finalCta':return <FinalCtaBanner onScrollToOrder={scroll} stockCount={c.stockCount}/>;
  }};
  return <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-rose-900 selection:text-amber-300 pb-16 lg:pb-0"><Header config={c} onScrollToOrder={scroll}/><main>{sections.map(s=><React.Fragment key={s.id}>{render(s)}</React.Fragment>)}</main><footer className="bg-stone-950 text-stone-400 py-10 px-4 text-xs border-t border-stone-800"><div className="max-w-6xl mx-auto space-y-6 text-center sm:text-left"><div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-800 pb-6"><b className="text-base text-white">{c.brandName}</b><div className="flex gap-4"><span className="flex gap-1"><Truck size={14}/>সারা বাংলাদেশে হোম ডেলিভারি</span><span className="flex gap-1"><ShieldCheck size={14}/>ক্যাশ অন ডেলিভারি</span></div></div><div className="flex flex-col sm:flex-row justify-between gap-2"><p>© 2026 {c.brandName}. All Rights Reserved.</p><p className="flex gap-1 justify-center">Secure shopping <Heart size={13}/></p></div></div></footer><StickyMobileCta config={c} onScrollToOrder={scroll}/><FloatingWidgets whatsappNumber={c.whatsappNumber} phoneNumber={c.phoneNumber} productTitle={c.title}/>{completed&&<OrderSuccessModal order={completed} config={c} onClose={()=>setCompleted(null)}/>}</div>;
}
