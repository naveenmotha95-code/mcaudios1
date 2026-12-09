
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
const links=[{n:'Home',h:'/'},{n:'Our Services',h:'/#services'},{n:'Our Work',h:'/#work'},{n:'About Us',h:'/#about'},{n:'Book a Service',h:'/#booking'},{n:'Contact Us',h:'/#contact'},{n:'Track Service',h:'/track'}];
export default function Navbar(){
 const [s,setS]=useState(false); const [o,setO]=useState(false);
 useEffect(()=>{const f=()=>setS(scrollY>50); f(); addEventListener('scroll',f); return ()=>removeEventListener('scroll',f)},[]);
 return <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${s?'bg-black/90 backdrop-blur-xl border-b border-[#D4AF37]/20 py-3':'bg-transparent py-5'}`}>
  <div className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between">
   <Link to="/" className="flex items-center gap-3 group">
     <div className="flex items-end gap-[3px] h-6">{[14,22,10,18,8].map((h,i)=><span key={i} style={{height:h+'px'}} className="w-[3px] bg-gradient-to-t from-[#D4AF37] to-[#F5D58A] rounded-full group-hover:animate-pulse"/>)}</div>
     <span className="leading-none"><span className="font-display font-bold text-xl tracking-tight"><span className="text-[#F5D58A] italic">MC</span> <span className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">AUDIOS</span></span><span className="block text-[9px] tracking-[0.45em] text-[#D4AF37] mt-1">MANUGUR</span></span>
   </Link>
   <nav className="hidden lg:flex items-center gap-8">{links.map(l=><a key={l.n} href={l.h} className="text-sm text-zinc-300 hover:text-[#F5D58A] transition-colors">{l.n}</a>)}
    <a href="/#booking" className="px-6 py-2.5 font-display font-semibold text-sm text-black bg-gradient-to-r from-[#F5D58A] via-[#D4AF37] to-[#F5D58A] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] transition-all">Get a Quote</a></nav>
   <button className="lg:hidden text-white" onClick={()=>setO(!o)} aria-label="Menu">{o?<X size={28}/>:<Menu size={28}/>}</button>
  </div>
  {o&&<div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 px-6 py-6 flex flex-col gap-5">{links.map(l=><a key={l.n} href={l.h} onClick={()=>setO(false)} className="text-lg text-white">{l.n}</a>)}<a href="/#booking" onClick={()=>setO(false)} className="px-6 py-3 text-center font-display font-semibold text-black bg-gradient-to-r from-[#F5D58A] to-[#D4AF37]">Get a Quote</a></div>}
 </header>
}
