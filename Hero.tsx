
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap'; import { ArrowRight } from 'lucide-react';
export default function Hero(){
 const bg=useRef<HTMLDivElement>(null); const head=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{ const ctx=gsap.context(()=>{ gsap.fromTo(bg.current,{scale:1.18},{scale:1,duration:3,ease:'power2.out'}); gsap.fromTo(head.current,{opacity:0,y:70},{opacity:1,y:0,duration:1.4,delay:.4,ease:'power3.out'}); gsap.utils.toArray('.hero-fade').forEach((el,i)=>gsap.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:1,delay:.9+i*.2,ease:'power3.out'})); },null); return ()=>ctx.revert(); },[]);
 return <section className="relative min-h-screen overflow-hidden flex items-center justify-center bg-black">
  <div ref={bg} className="absolute inset-0"><img src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=2400&q=80&auto=format&fit=crop" className="w-full h-full object-cover opacity-55" alt="Luxury car interior audio"/>
  <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/35 to-black"/><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)]"/></div>
  <div className="relative z-10 text-center px-6 pt-24 pb-32 max-w-5xl mx-auto">
   <div className="hero-fade flex items-end justify-center gap-1 h-8 mb-6 opacity-90">{[10,22,14,28,16,24,12,20,8,18].map((h,i)=><span key={i} style={{height:h}} className="w-[3px] bg-gradient-to-t from-[#D4AF37] to-[#F5D58A] rounded-full animate-pulse"/>)}</div>
   <p className="hero-fade text-[#F5D58A] tracking-[0.35em] text-xs sm:text-sm font-semibold mb-6">MC AUDIOS — MANUGUR, TELANGANA</p>
   <h1 ref={head} className="font-display font-bold leading-[0.95] tracking-tight text-6xl sm:text-8xl lg:text-[7.5rem]">DON’T JUST HEAR IT.<span className="block bg-gradient-to-r from-[#8a6d1f] via-[#F5D58A] to-[#D4AF37] bg-clip-text text-transparent">FEEL IT.</span></h1>
   <p className="hero-fade mt-8 text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">Premium car audio installations, home theatre repairs and professional audio equipment servicing in Manugur.</p>
   <div className="hero-fade mt-10 flex flex-col sm:flex-row gap-4 justify-center"><a href="#booking" className="inline-flex items-center justify-center gap-3 px-9 py-4 font-display font-semibold text-black bg-gradient-to-r from-[#F5D58A] via-[#D4AF37] to-[#F5D58A] hover:shadow-[0_0_35px_rgba(212,175,55,0.55)] hover:-translate-y-0.5 transition-all">Book a Service <ArrowRight className="w-5 h-5"/></a><a href="#services" className="px-9 py-4 font-display font-semibold border border-white/25 hover:border-[#D4AF37]/60 hover:bg-white/5 transition-all">Explore Our Services</a></div>
   <p className="hero-fade mt-8 italic text-[#F5D58A]/80">Feel the Sound… Live the Experience…</p>
  </div>
  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-end gap-[3px] h-14 z-10" aria-hidden>{Array.from({length:28}).map((_,i)=><span key={i} className="eq-bar w-[3px] bg-gradient-to-t from-[#D4AF37] to-[#F5D58A] rounded-full" style={{height:`${20+((i*37)%60)}%`}}/>)}</div>
  <style>{`.eq-bar{animation:eq 1s ease-in-out ${'0s'} infinite alternate}@keyframes eq{from{transform:scaleY(.4)}to{transform:scaleY(1)}}`}</style>
 </section>
}
