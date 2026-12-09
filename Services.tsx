
import React, { useEffect, useRef } from 'react'; import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'; import { motion } from 'framer-motion'; import { Check, ArrowRight, MessageCircle } from 'lucide-react'; import { SERVICES } from '../data/services'; import { waLink } from '../lib/config';
gsap.registerPlugin(ScrollTrigger);
export default function Services(){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{ const ctx=gsap.context(()=>{ gsap.utils.toArray<HTMLElement>('.svc-img').forEach(img=>{ gsap.fromTo(img,{scale:1.18},{scale:1,ease:'none',scrollTrigger:{trigger:img,start:'top bottom',end:'bottom top',scrub:true}}); }); },ref); return ()=>ctx.revert(); },[]);
 return <section id="services" ref={ref} className="py-24 lg:py-32 bg-[#0c0c0c]"><div className="max-w-7xl mx-auto px-5 lg:px-8">
  <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-center mb-20"><p className="text-[#D4AF37] tracking-[0.3em] text-xs font-semibold mb-4">OUR SERVICES</p><h2 className="font-display text-4xl sm:text-6xl font-bold">Everything Your Sound <span className="text-[#F5D58A]">System Needs.</span></h2><div className="w-20 h-[2px] bg-gradient-to-r from-[#D4AF37] to-[#F5D58A] mx-auto mt-7"/></motion.div>
  <div className="space-y-28 lg:space-y-36">{SERVICES.map((s,i)=>{ const flip=i%2===1; return <div key={s.id} className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${flip?'lg:[direction:rtl]':''}`}>
   <motion.div initial={{opacity:0, x: flip?50:-50}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:'-120px'}} transition={{duration:.9}} className="relative overflow-hidden group [direction:ltr]">
    <div className="overflow-hidden"><img src={s.img} alt={s.alt} className="svc-img w-full h-[380px] lg:h-[520px] object-cover will-change-transform group-hover:brightness-110 transition duration-700"/></div>
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"/>
    <span className="absolute -top-2 left-4 font-display text-[110px] leading-none font-bold text-transparent" style={{WebkitTextStroke:'1px rgba(245,213,138,0.35)'}}>{s.num}</span>
    {s.id==='amplifier'&&<div className="absolute bottom-6 right-6 w-16 h-16 rounded-full border-2 border-[#D4AF37]/70 bg-black/60 flex items-center justify-center"><div className="w-10 h-10 rounded-full border border-[#F5D58A] relative animate-[spin_6s_linear_infinite]"><span className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#F5D58A] rounded-full"/></div></div>}
    {s.id==='auto-deck'&&<div className="absolute bottom-6 left-6 flex items-end gap-1 h-10">{[8,16,10,20,12,18].map((h,j)=><span key={j} style={{height:h}} className="w-1 bg-[#F5D58A] animate-pulse rounded-full"/>)}</div>}
   </motion.div>
   <motion.div initial={{opacity:0,x: flip?-50:50}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:'-120px'}} transition={{duration:.9}} className="[direction:ltr]">
    <p className="text-[#D4AF37] tracking-[0.25em] text-xs font-semibold">SERVICE {s.num} — {s.title.toUpperCase()}</p>
    <h3 className="font-display text-3xl sm:text-5xl font-bold mt-4 leading-tight">{s.headline}</h3><p className="text-zinc-400 mt-5 text-lg leading-relaxed">{s.desc}</p>
    <ul className="mt-7 space-y-3">{s.items.map(it=><li key={it} className="flex items-center gap-3 text-zinc-300"><span className="w-6 h-6 border border-[#D4AF37]/50 flex items-center justify-center shrink-0"><Check className="w-3.5 h-3.5 text-[#F5D58A]"/></span>{it}</li>)}</ul>
    <div className="mt-9 flex flex-wrap gap-4"><a href={`#booking?service=${encodeURIComponent(s.serviceKey)}`} onClick={e=>{e.preventDefault(); document.getElementById('booking')?.scrollIntoView({behavior:'smooth'}); sessionStorage.setItem('mc_service',s.serviceKey);}} className="inline-flex items-center gap-2 px-7 py-3.5 font-display font-semibold text-sm text-black bg-gradient-to-r from-[#F5D58A] to-[#D4AF37] hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] transition-all">{s.cta} <ArrowRight className="w-4 h-4"/></a>
    <a href={waLink(s.wa)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 font-display font-semibold text-sm border border-white/20 hover:border-[#25D366]/60 hover:bg-[#25D366]/10 transition-all"><MessageCircle className="w-4 h-4 text-[#25D366]"/> WhatsApp</a></div>
   </motion.div></div>})}</div>
 </div></section>}
