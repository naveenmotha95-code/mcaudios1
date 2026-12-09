
import React, { useState } from 'react'; import { motion } from 'framer-motion'; import { ChevronDown } from 'lucide-react';
const QA=[
 ['What types of audio equipment do you repair?','We repair car audio systems, speakers, subwoofers, media receivers, home theatre systems, amplifiers (stereo, 2.1, 4.1, 5.1) and auto decks. Visit our services section for full details.'],
 ['Do you install car speakers and subwoofers?','Yes — we offer complete vehicle audio installation including speakers, subwoofers, car stereos and media receivers.'],
 ['Do you repair home theatre systems?','Yes — home theatre system repairs, speaker repairs, amplifier troubleshooting and surround-sound system servicing are part of our services.'],
 ['Can I get a repair cost estimate?','Yes — bring your equipment in or submit a booking request and we’ll share an estimate after inspection. Exact costs are confirmed by the business owner after diagnosis.'],
 ['How can I book a service?','Fill out the Book a Service form on our website or message us on WhatsApp. Submitting a request does not confirm an appointment until we approve it.'],
 ['How can I track my repair status?','Use the Track Your Service page with your service request ID and registered mobile number. You’ll see the current stage, estimated cost and expected completion date.'],
 ['Where is MC Audios located?','MC Audios is located in Manugur, Telangana, India. See our Contact section for phone, WhatsApp and map details.']
];
export default function FAQ(){ const [open,setOpen]=useState<number|null>(null); return <section id="faq" className="py-24 lg:py-32 bg-[#0c0c0c]"><div className="max-w-3xl mx-auto px-5 lg:px-8">
 <div className="text-center mb-16"><p className="text-[#D4AF37] tracking-[0.3em] text-xs font-semibold mb-4">FREQUENTLY ASKED QUESTIONS</p><h2 className="font-display text-4xl sm:text-6xl font-bold">Questions? We’ve <span className="text-[#F5D58A]">Got Answers.</span></h2></div>
 <div className="space-y-3">{QA.map(([q,a],i)=> <motion.div key={i} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} className="border border-white/10 bg-[#121212] group">
   <button onClick={()=>setOpen(open===i?null:i)} className="w-full flex justify-between items-center px-6 py-4 text-left transition-all"><span className="text-zinc-300 text-lg">{q}</span><ChevronDown className={`w-4 h-4 ${open===i?'text-[#F5D58A] rotate-180':'text-zinc-500'}`}/></button>
   <AnimatePresence>{open===i&&<motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} className="px-6 pb-5 text-zinc-400 text-sm leading-relaxed">{a}</motion.div>}</AnimatePresence>
 </motion.div>)}</div>
 <p className="text-center text-zinc-600 text-sm mt-8">Can’t find what you’re looking for? Message us on WhatsApp and we’ll help.</p></div></section>
