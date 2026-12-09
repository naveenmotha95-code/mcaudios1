
import React, { useState } from 'react'; import { motion, AnimatePresence } from 'framer-motion'; import { Volume2, Waves, Speaker } from 'lucide-react';
type Mode='Bass'|'Balanced'|'Surround';
const MODES:{m:Mode;desc:string;bars:number[];rings:number}[]=[
 {m:'Bass',desc:'Deep, powerful low frequencies — feel the beat in your chest.',bars:[90,70,100,60,85,95,65,80,75,90,55,70],rings:2},
 {m:'Balanced',desc:'A refined, even soundstage for everyday listening pleasure.',bars:[50,65,55,70,60,75,58,68,52,72,60,66],rings:3},
 {m:'Surround',desc:'Immersive, room-filling sound that surrounds you completely.',bars:[65,80,60,90,75,85,70,95,62,88,72,82],rings:4},
];
export default function SoundExperience(){
 const [mode,setMode]=useState<Mode>('Balanced'); const cur=MODES.find(x=>x.m===mode)!;
 return <section className="py-24 lg:py-32 bg-black relative overflow-hidden"><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_60%)]"/>
 <div className="relative max-w-7xl mx-auto px-5 lg:px-8 text-center">
  <p className="text-[#D4AF37] tracking-[0.3em] text-xs font-semibold mb-4">INTERACTIVE DEMONSTRATION</p>
  <h2 className="font-display text-4xl sm:text-6xl font-bold">Experience the <span className="text-[#F5D58A]">Power of Sound.</span></h2>
  <p className="text-zinc-500 mt-4 max-w-xl mx-auto">Select a mode to see how different sound profiles come alive. <span className="text-zinc-600">(Visual demonstration only.)</span></p>
  <div className="relative w-64 h-64 mx-auto mt-14 flex items-center justify-center">
   <AnimatePresence mode="wait">{[...Array(cur.rings)].map((_,i)=><motion.span key={`${mode}-${i}`} initial={{scale:.5,opacity:.7}} animate={{scale:2.2+i*.5,opacity:0}} exit={{opacity:0}} transition={{duration:2.4,repeat:Infinity,delay:i*.6,ease:'easeOut'}} className="absolute w-40 h-40 rounded-full border border-[#D4AF37]/50"/>)}</AnimatePresence>
   <motion.div animate={{scale: mode==='Bass'?[1,1.06,1]:[1,1.02,1]}} transition={{duration: mode==='Bass'?.8:1.6,repeat:Infinity}} className="relative w-44 h-44 rounded-full bg-gradient-to-br from-zinc-800 to-black border-2 border-[#D4AF37]/60 flex items-center justify-center shadow-[0_0_60px_rgba(212,175,55,0.25)]"><Speaker className="w-16 h-16 text-[#F5D58A]"/></motion.div>
  </div>
  <div className="flex items-end justify-center gap-[5px] h-32 mt-10 max-w-2xl mx-auto">{cur.bars.map((h,i)=><motion.span key={`${mode}-${i}`} initial={{height:'10%'}} animate={{height:h+'%'}} transition={{duration:.5,delay:i*.04,type:'spring',stiffness:120}} className="w-3 sm:w-4 rounded-t-full bg-gradient-to-t from-[#D4AF37] via-[#F5D58A] to-white/80"/>)}</div>
  <p className="mt-6 text-zinc-300 min-h-[28px]">{cur.desc}</p>
  <div className="flex justify-center gap-3 mt-8 flex-wrap">{MODES.map(x=><button key={x.m} onClick={()=>setMode(x.m)} className={`px-7 py-3 font-display font-semibold text-sm tracking-wide transition-all duration-400 ${mode===x.m?'text-black bg-gradient-to-r from-[#F5D58A] to-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.5)]':'border border-white/20 text-zinc-300 hover:border-[#D4AF37]/60 hover:text-[#F5D58A]'}`}>{mode===x.m?<Volume2 className="inline w-4 h-4 mr-2 -mt-0.5"/>:<Waves className="inline w-4 h-4 mr-2 -mt-0.5"/>}{x.m}</button>)}</div>
 </div></section>}
