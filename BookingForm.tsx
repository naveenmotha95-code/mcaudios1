
import React, { useState, useEffect } from 'react'; import { useForm } from 'react-hook-form'; import { zodResolver } from '@hookform/resolvers/zod'; import { z } from 'zod'; import { motion, AnimatePresence } from 'framer-motion'; import { CalendarCheck, MessageCircle, CheckCircle2, Loader2, Upload } from 'lucide-react'; import { supabase } from '../lib/supabase'; import { waLink } from '../lib/config';
const schema=z.object({customer_name:z.string().min(2,'Please enter your name'),mobile:z.string().regex(/^[6-9]\d{9}$/,'Enter a valid 10-digit mobile number'),whatsapp:z.string().regex(/^[6-9]\d{9}$/,'Enter a valid 10-digit WhatsApp number'),service_type:z.string().min(1,'Please select a service'),equipment_brand:z.string().optional(),equipment_model:z.string().optional(),vehicle:z.string().optional(),description:z.string().optional(),preferred_date:z.string().optional()});
type Form=z.infer<typeof schema>;
const SERVICES_OPTS=['Vehicle Audio Installation','Audio Equipment Repair','Home Theatre Repair','Amplifier Repair','Auto Deck Repair','Other Audio Services'];
const genId=()=>`MC-${new Date().getFullYear()}-${Math.floor(1000+Math.random()*9000)}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
export default function BookingForm(){
 const {register,handleSubmit,setValue,formState:{errors}}=useForm<Form>({resolver:zodResolver(schema)});
 const [loading,setLoading]=useState(false); const [done,setDone]=useState<string|null>(null); const [error,setError]=useState(''); const [photoName,setPhotoName]=useState('');
 useEffect(()=>{ const s=sessionStorage.getItem('mc_service'); if(s) setValue('service_type',s); },[setValue]);
 const onSubmit=async(data:Form)=>{
  setLoading(true); setError(''); const requestId=genId(); let photoUrl:string|undefined;
  try{
   const file=(document.getElementById('equip-photo') as HTMLInputElement)?.files?.[0];
   if(file&&supabase){ const path=`requests/${requestId}/${Date.now()}-${file.name}`; const {error:upErr}=await supabase.storage.from('equipment-photos').upload(path,file); if(!upErr){ const {data:pub}=supabase.storage.from('equipment-photos').getPublicUrl(path); photoUrl=pub.publicUrl; } }
   const payload={...data,request_id:requestId,photo_url:photoUrl,status:'Request Received'};
   if(supabase){ const {error:dbErr}=await supabase.from('service_requests').insert(payload); if(dbErr) throw dbErr; }
   else { const saved=JSON.parse(localStorage.getItem('mc_requests')||'[]'); saved.push({...payload,created_at:new Date().toISOString(),id:requestId}); localStorage.setItem('mc_requests',JSON.stringify(saved)); try{ (window as any).emailjs?.send('service','template',payload);}catch{} }
   setDone(requestId); sessionStorage.setItem('mc_last_request',requestId);
  }catch(e:any){ setError(e?.message||'Could not submit. Please try WhatsApp or call us.'); }
  setLoading(false);
 };
 const input="w-full px-5 py-4 bg-white/5 border border-white/10 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37]/60 focus:bg-white/[0.07] transition-all";
 const label="block text-sm font-medium text-[#F5D58A] mb-2";
 return <section id="booking" className="py-24 lg:py-32 bg-black relative overflow-hidden"><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.07)_0%,transparent_55%)]"/>
 <div className="relative max-w-4xl mx-auto px-5 lg:px-8">
  <div className="text-center mb-12"><p className="text-[#D4AF37] tracking-[0.3em] text-xs font-semibold mb-4">BOOK A SERVICE</p><h2 className="font-display text-4xl sm:text-6xl font-bold">Let’s Get Your <span className="text-[#F5D58A]">Sound Back.</span></h2><p className="text-zinc-500 mt-4">Tell us what you need. Submitting a request does <strong className="text-zinc-300">not confirm an appointment</strong> until the business owner approves it.</p></div>
  <AnimatePresence mode="wait">{done? <motion.div key="ok" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="border border-[#D4AF37]/40 bg-[#121212] p-10 text-center">
    <CheckCircle2 className="w-16 h-16 text-[#F5D58A] mx-auto mb-5"/><h3 className="font-display text-3xl font-bold">Request Received!</h3>
    <p className="text-zinc-400 mt-3">Your service request ID is</p><p className="font-display text-2xl font-bold text-[#F5D58A] tracking-wider mt-1">{done}</p>
    <p className="text-zinc-500 mt-4 text-sm max-w-md mx-auto">Please save this ID to track your service. MC Audios will contact you to confirm. This submission does not confirm an appointment until approved.</p>
    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8"><a href={waLink(`Hello MC Audios, I just submitted a service request. My Request ID is ${done}. Please confirm the next steps.`)} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 font-display font-semibold text-sm text-black bg-gradient-to-r from-[#F5D58A] to-[#D4AF37]"><MessageCircle className="w-4 h-4"/> Confirm on WhatsApp</a><a href={`/track?id=${done}`} className="px-7 py-3.5 font-display font-semibold text-sm border border-white/25 hover:border-[#D4AF37]/60">Track Your Service</a></div>
   </motion.div>
  : <motion.form key="form" exit={{opacity:0,y:-20}} onSubmit={handleSubmit(onSubmit)} className="border border-white/10 bg-[#121212]/80 backdrop-blur p-6 sm:p-10 space-y-6">
   <div className="grid sm:grid-cols-2 gap-6">
    <div><label className={label}>Customer Name *</label><input {...register('customer_name')} placeholder="Your full name" className={input}/>{errors.customer_name&&<p className="text-red-400 text-sm mt-1.5">{errors.customer_name.message}</p>}</div>
    <div><label className={label}>Required Service *</label><select {...register('service_type')} className={input+" [&>option]:bg-[#121212]"} defaultValue=""><option value="" disabled>Select a service</option>{SERVICES_OPTS.map(s=><option key={s}>{s}</option>)}</select>{errors.service_type&&<p className="text-red-400 text-sm mt-1.5">{errors.service_type.message}</p>}</div>
    <div><label className={label}>Mobile Number *</label><input {...register('mobile')} placeholder="10-digit mobile number" inputMode="tel" maxLength={10} className={input}/>{errors.mobile&&<p className="text-red-400 text-sm mt-1.5">{errors.mobile.message}</p>}</div>
    <div><label className={label}>WhatsApp Number *</label><input {...register('whatsapp')} placeholder="10-digit WhatsApp number" inputMode="tel" maxLength={10} className={input}/>{errors.whatsapp&&<p className="text-red-400 text-sm mt-1.5">{errors.whatsapp.message}</p>}</div>
    <div><label className={label}>Equipment Brand</label><input {...register('equipment_brand')} placeholder="e.g. Pioneer, Sony, JBL…" className={input}/></div>
    <div><label className={label}>Equipment Model</label><input {...register('equipment_model')} placeholder="Model number if known" className={input}/></div>
    <div><label className={label}>Vehicle Make & Model <span className="text-zinc-500">(if applicable)</span></label><input {...register('vehicle')} placeholder="e.g. Hyundai Creta 2021" className={input}/></div>
    <div><label className={label}>Preferred Service Date</label><input type="date" {...register('preferred_date')} className={input+" [color-scheme:dark]"}/></div>
   </div>
   <div><label className={label}>Describe the Issue</label><textarea {...register('description')} rows={4} placeholder="What problem are you facing? e.g. No sound from left speaker, display not turning on…" className={input+" resize-none"}/></div>
   <div><label className={label}>Equipment Photo <span className="text-zinc-500">(optional)</span></label>
    <label htmlFor="equip-photo" className="flex items-center gap-3 px-5 py-4 border border-dashed border-white/20 hover:border-[#D4AF37]/50 cursor-pointer transition-colors text-zinc-400"><Upload className="w-5 h-5 text-[#F5D58A]"/><span className="text-sm">{photoName||'Upload a photo of your equipment'}</span></label>
    <input id="equip-photo" type="file" accept="image/*" className="hidden" onChange={e=>setPhotoName(e.target.files?.[0]?.name||'')}/></div>
   {error&&<p className="text-red-400 text-sm border border-red-400/30 bg-red-400/10 px-4 py-3">{error}</p>}
   <button disabled={loading} className="w-full inline-flex items-center justify-center gap-3 px-9 py-4 font-display font-semibold text-black bg-gradient-to-r from-[#F5D58A] via-[#D4AF37] to-[#F5D58A] hover:shadow-[0_0_35px_rgba(212,175,55,0.5)] transition-all disabled:opacity-60">{loading?<><Loader2 className="w-5 h-5 animate-spin"/> Submitting…</>:<><CalendarCheck className="w-5 h-5"/> Submit Service Request</>}</button>
   <p className="text-center text-zinc-600 text-xs">We’ll review your request and contact you on WhatsApp / mobile to confirm. No advance payment is taken through this form.</p>
  </motion.form>}</AnimatePresence>
 </div></section>}
