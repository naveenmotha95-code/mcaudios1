import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import Services from './components/Services';
import SoundExperience from './components/SoundExperience';
import Portfolio from './components/Portfolio';
import BookingForm from './components/BookingForm';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import MobileBottomNav from './components/MobileBottomNav';
import Admin from './pages/Admin';
import Track from './pages/Track';
import './styles/globals.css';

function ScrollToSection({children}:{children:React.ReactNode}) {
  const loc = useLocation();
  React.useEffect(()=>{
    if(loc.hash){
      const id = loc.hash.replace('#','');
      const el = document.getElementById(id);
      if(el) el.scrollIntoView({behavior:'smooth'});
    } else {
      window.scrollTo(0,0);
    }
  },[loc]);
  return <>{children}</>;
}

function HomePage(){
  return <>
    <Hero/>
    <BrandIntro/>
    <Services/>
    <SoundExperience/>
    <Portfolio/>
    <BookingForm/>
    <FAQ/>
    <Contact/>
  </>;
}

export default function App(){
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={null}>
          <div className="min-h-screen bg-[#080808] text-white">
            <ScrollToSection>
              <Navbar/>
              <main className="relative z-0">
                <Routes>
                  <Route path="/" element={<HomePage/>}/>
                  <Route path="/track" element={<Track/>}/>
                  <Route path="/admin" element={<Admin/>}/>
                </Routes>
              </main>
              <Footer/>
              <WhatsAppFloat/>
              <MobileBottomNav/>
            </ScrollToSection>
          </div>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}
