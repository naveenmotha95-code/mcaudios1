
import React, { createContext, useContext, useEffect, useState } from 'react'; import { supabase } from '../lib/supabase';
interface Ctx{user:any;loading:boolean;signIn:(e:string,p:string)=>Promise<string|null>;signOut:()=>void}
const Ctx=createContext<Ctx>({user:null,loading:true,signIn:async()=>null,signOut:()=>{}});
export const useAuth=()=>useContext(Ctx);
export function AuthProvider({children}:{children:React.ReactNode}){
 const [user,setUser]=useState<any>(null); const [loading,setLoading]=useState(true);
 useEffect(()=>{ if(!supabase){setLoading(false);return;} supabase.auth.getSession().then(({data})=>{setUser(data.session?.user||null);setLoading(false);}); const {data:l}=supabase.auth.onAuthStateChange((_e,s)=>setUser(s?.user||null)); return ()=>l.subscription.unsubscribe(); },[]);
 const signIn=async(email:string,password:string)=>{ if(!supabase) return 'Supabase is not configured. See README — set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.'; const {error}=await supabase.auth.signInWithPassword({email,password}); return error?error.message:null; };
 return <Ctx.Provider value={{user,loading,signIn,signOut:()=>supabase?.auth.signOut()}}>{children}</Ctx.Provider>;
}
