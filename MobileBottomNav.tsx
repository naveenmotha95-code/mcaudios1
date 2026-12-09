import React from 'react';
import { useLocation } from 'react-router-dom';
import { Home, Phone, ArrowRightCircle } from 'lucide-react';

const WA_ICON = `<svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366"><path d="M21.97 12.09C21.97 17.92 17.5 22.41 11.67 22.41c-2.68 0-5.19-.94-7.06-2.62-.4-.36-.77-.86-.93-1.39-.07-.2-.09-.41-.09-.64 0-.24.03-.46.08-.68.11-.62.5-1.13 1.05-1.48 1.48-.92 2.22-1.29 2.22-1.29.39-.58 1.03-1.06 1.6-1.06.34 0 .66.02.93.09.78.21 1.46.42 2.24.62.97.25 1.97.51 3 .51 1.03 0 2.04-.26 3-.52.77-.2 1.45-.41 2.23-.62.5-.13.8-.14.94-.16.57-.03 1.19.48 1.6 1.06s.74-.37 2.22 1.29c.56.35.94.86 1.05 1.48.03.21.05.43.05.64 0 .23-.02.44-.09.64-.16.53-.54 1.03-.93 1.39-1.87 1.68-4.38 2.62-7.06 2.62-5.83 0-10.3-4.49-10.3-10.32 0-2.29.75-4.37 2-6.06.27-.37.6-.71.98-1 1.08-.79 1.78-1.73 2.04-2.95.14-.66-.07-1.21-.22-1.79-.1-.34-.18-.68-.22-1.01-.07-.47-.04-.94-.03-1.41 0-.58.13-1.14.37-1.67.28-.61.65-1.15 1.09-1.59.85-.84 1.89-1.42 3.06-1.74 1.68-.46 3.43-.46 5.12 0 1.17.32 2.21.9 3.06 1.74.44.44.81.98 1.09 1.59.23.53.36 1.09.37 1.67.01.47.04.95-.03 1.41-.04.33-.12.67-.22 1.01-.15.58-.36 1.13-.22 1.79.26 1.22.96 2.16 2.04 2.95.38.29.71.63.98 1 1.25 1.69 2 3.77 2 6.06-.02 5.82-4.49 10.31-10.32 10.31z"/></svg>`;

export default function MobileBottomNav(){
  const loc = useLocation();
  const tabs = [
    { label: 'Home', href: '/', icon: <Home className="w-6 h-6 sm:w-7 sm:h-7"/>, active: loc.pathname === '/' },
    { label: 'Call', href: 'tel:+91-XXXXXXXXXX', icon: <Phone className="w-6 h-6 sm:w-7 sm:h-7"/>, active: loc.hash === '#call' },
    { label: 'Book Service', href: '/booking', icon: <ArrowRightCircle className="w-6 h-6 sm:w-7 sm:h-7"/>, active: loc.pathname === '/booking' },
    { label: 'WhatsApp', href: 'https://wa.me/', icon: React.createElement('span', { dangerouslySetInnerHTML: { __html: WA_ICON }, className: 'w-6 h-6 sm:w-7 sm:h-7' }), active: loc.hash === '#wa' },
  ];
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-t border-white/10 px-4 pb-6">
      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        {tabs.map((t, i) => (
          <a key={i} href={t.href} className="flex flex-col items-center gap-1 px-2 py-2 group" style={{ textDecoration: 'none' }}>
            <div style={{ color: t.active ? '#D4AF37' : '#a1a1aa', transition: 'color .3s' }}>{t.icon}</div>
            <span style={{ color: t.active ? '#D4AF37' : '#a1a1aa', fontSize: '10px', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, transition: 'color .3s' }}>{t.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
