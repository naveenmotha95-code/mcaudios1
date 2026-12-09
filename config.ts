export const BUSINESS = {
  name: 'MC Audios',
  location: 'Manugur, Telangana, India',
  tagline: 'Feel the Sound… Live the Experience…',
  secondaryTagline: 'Your Audio Partner Always…',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '919999999999',
  phone: import.meta.env.VITE_PHONE_NUMBER || '+91-XXXXXXXXXX',
  email: import.meta.env.VITE_BUSINESS_EMAIL || 'hello@example.com',
  hours: 'Mon–Sat: 10:00 AM – 8:00 PM (confirm in Admin)',
  address: 'Manugur, Telangana, India',
  mapsQuery: 'Manugur,+Telangana,+India',
}
export const waLink = (msg: string) => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`
