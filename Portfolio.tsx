
import React, { useState, useEffect } from 'react'; import { motion, AnimatePresence } from 'framer-motion'; import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react'; import { supabase } from '../lib/supabase';
interface Item{id:string;title:string;description:string;category:string;image_url:string;before_url?:string;after_url?:string;is_placeholder?:boolean}
const PLACEHOLDERS:Item[]=[
 {id:'p1',title:'Premium Car Audio Upgrade',description:'Placeholder — replace with a real completed project photo.',category:'Car Audio',image_url:'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1200&q=80&auto=format&fit=crop',is_placeholder:true},
 {id:'p2',title:'Home Theatre Setup',description:'Placeholder — replace with a real completed project photo.',category:'Home Theatre',image_url:'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1200&q=80&auto=format&fit=crop',is_placeholder:true},
 {id:'p3',title:'Amplifier Restoration',description:'Placeholder — replace with a real completed project photo.',category:'Amplifiers',image_url:'https://images.unsplash.com/photo-1558402529-d2638a7023e9?w=1200&q=80&auto=format&fit=crop',is_placeholder:true},
 {id:'p4',title:'Car Stereo Service',description:'Placeholder — replace with a real completed project photo.',category:'Auto Decks',image_url:'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=1200&q=80&auto=format&fit=crop',is_placeholder:true},
 {id:'p5',title:'Speaker Repair Work',description:'Placeholder — replace with a real completed project photo.',category:'Repairs',image_url:'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=1200&q=80&auto=format&fit=crop',is_placeholder:true},
 {id:'p6',title:'Sound System Installation',description:'Placeholder — replace with a real completed project photo.',category:'Car Audio',image_url:'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80&auto=format&fit=crop',is_placeholder:true},
];
const CATS=['All','Car Audio','Home Theatre','Amplifiers','Auto Decks','Repairs'];
export default function Portfolio(){
 const [items,setItems]=useState<Item[]>(PLACEHOLDERS); const [cat,setCat]=useState('All'); const [sel,setSel]=useState<Item|null>(null); const [idx,setIdx]=useState(0); const [compare,setCompare]=useState(50);
 useEffect(()=>{ if(!supabase) return; supabase.from('portfolio').select('*').order('created_at',{ascending:false}).then(({data,error})=>{ if(!error&&data&&data.length) setItems(data); }); },[]);
 const filtered=cat==='All'?items:items.filter(i=>i.category===cat);
 const open=(it:Item)=>{ setSel(it); setIdx(filtered.findIndex(f=>f.id===it.id)); setCompare(50); };
 const nav=(d:number)=>{ const n=(idx+d+filtered.length)%filtered.length; setIdx(n); setSel(filtered[n]); setCompare(50); };
 return <section id="work" className="py-24 lg:py-32 bg-[#0c0c0c]"><div className="max-w-7xl mx-auto px-5 lg:px-8">
  <div className="text-center mb-12"><p className="text-[#D4AF37] tracking-[0.3em] text-xs font-semibold mb-4">OUR WORK</p><h2 className="font-display text-4xl sm:text-6xl font-bold">Crafted with <span className="text-[#F5D58A]">Precision.</span></h2><p className="text-zinc-500 mt-4 max-w-xl mx-auto">A showcase of our installations and repairs. Images marked “Placeholder” will be replaced with real project photographs.</p></div>
  <div className="flex flex-wrap justify-center gap-2 mb-12">{CATS.map(c=><button key={c} onClick={()=>setCat(c)} className={`px-5 py-2.5 text-sm font-display font-medium transition-all ${cat===c?'text-black bg-gradient-to-r from-[#F5D58A] to-[#D4AF37]':'border border-white/15 text-zinc-400 hover:border-[#D4AF37]/50 hover:text-[#F5D58A]'}`}>{c}</button>)}</div>
  <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"><AnimatePresence>{filtered.map(it=><motion.button layout key={it.id} initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.94}} transition={{duration:.45}} onClick={()=>open(it)} className="group relative overflow-hidden text-left border border-white/10 hover:border-[#D4AF37]/50 transition-colors">
   <img src={it.image_url} alt={it.title} loading="lazy" className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"/>
   <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90"/>
   {it.is_placeholder&&<span className="absolute top-4 right-4 text-[10px] tracking-widest bg-black/70 border border-[#D4AF37]/50 text-[#F5D58A] px-2.5 py-1">PLACEHOLDER</span>}
   <div className="absolute bottom-0 p-6"><span className="text-[11px] tracking-widest text-[#F5D58A] uppercase">{it.category}</span><h3 className="font-display font-semibold text-xl mt-1">{it.title}</h3><p className="text-zinc-400 text-sm mt-1 line-clamp-2">{it.description}</p></div>
  </motion.button>)}</AnimatePresence></motion.div>
  {filtered.length===0&&<p className="text-center text-zinc-500 py-16">No projects in this category yet.</p>}
 </div>
 <AnimatePresence>{sel&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[80] bg-black/95 backdrop-blur flex items-center justify-center p-4" onClick={()=>setSel(null)}>
  <button className="absolute top-5 right-5 text-white hover:text-[#F5D58A] z-10" onClick={()=>setSel(null)}><X size={32}/></button>
  <button className="absolute left-3 top-1/2 -translate-y-1/2 text-white hover:text-[#F5D58A] z-10" onClick={e=>{e.stopPropagation();nav(-1)}}><ChevronLeft size={36}/></button>
  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-white hover:text-[#F5D58A] z-10" onClick={e=>{e.stopPropagation();nav(1)}}><ChevronRight size={36}/></button>
  <motion.div initial={{scale:.92,opacity:0}} animate={{scale:1,opacity:1}} className="max-w-4xl w-full" onClick={e=>e.stopPropagation()}>
   {sel.before_url&&sel.after_url? <div><div className="relative overflow-hidden h-[55vh] select-none"><img src={sel.after_url} className="absolute inset-0 w-full h-full object-cover" alt="After"/><div className="absolute inset-0 overflow-hidden" style={{clipPath:`inset(0 ${100-compare}% 0 0)`}}><img src={sel.before_url} className="absolute inset-0 w-full h-full object-cover grayscale" alt="Before"/></div><div className="absolute top-0 bottom-0 w-[2px] bg-[#F5D58A]" style={{left:compare+'%'}}/><span className="absolute top-4 left-4 bg-black/70 px-3 py-1 text-xs tracking-widest">BEFORE</span><span className="absolute top-4 right-4 bg-[#D4AF37] text-black px-3 py-1 text-xs tracking-widest font-semibold">AFTER</span></div><input type="range" min={5} max={95} value={compare} onChange={e=>setCompare(+e.target.value)} className="w-full mt-4 accent-[#D4AF37]"/></div>
   : <img src={sel.image_url} className="w-full max-h-[65vh] object-contain" alt={sel.title}/>}
   <div className="mt-5 flex items-start justify-between gap-4"><div><span className="text-xs tracking-widest text-[#F5D58A] uppercase">{sel.category}{sel.is_placeholder?' • Placeholder':''}</span><h3 className="font-display text-2xl font-semibold mt-1">{sel.title}</h3><p className="text-zinc-400 mt-1">{sel.description}</p></div><span className="text-zinc-500 text-sm shrink-0">{idx+1} / {filtered.length}</span></div>
   <p className="text-zinc-600 text-xs mt-3 flex items-center gap-2"><ImageIcon className="w-3.5 h-3.5"/> Swipe or use arrows on mobile. {sel.before_url?'Use the slider to compare before & after.':''}</p>
  </motion.div></motion.div>}</AnimatePresence>
 </section>}
