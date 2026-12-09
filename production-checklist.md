# MC Audios — Production Checklist & Owner Handover

## Before Go-Live (must do)
- [ ] Create Supabase project and run supabase/migrations/001_initial_schema.sql
- [ ] Create admin user in Supabase AUTH, copy UUID, insert into admin_users (id, email, role='owner')
- [ ] Set real env vars in Vercel/Netlify: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_WHATSAPP_NUMBER (with country code, no +), VITE_PHONE_NUMBER, VITE_BUSINESS_EMAIL
- [ ] Confirm Storage bucket `equipment-photos` exists and is public
- [ ] Test /admin login, booking form, /track lookup, WhatsApp buttons on mobile

## Recommended
- [ ] Replace placeholder images with real shop/work photos (Supabase portfolio table)
- [ ] Add real testimonials (approved=true only) — never invent reviews
- [ ] Replace YOUR_MAPS_API_KEY in src/components/Contact.tsx with a real Google Maps key, or add an embed link
- [ ] Add custom domain in Vercel/Netlify and enable HTTPS
- [ ] Add email notifications via Supabase Edge Function / SMTP when a request is submitted

## Security
- [ ] RLS is enabled — do NOT disable. Never put service_role key in frontend.
- [ ] Never commit .env. Keep admin password strong/unique.
- [ ] Add reCAPTCHA/honeypot to booking form if spam appears (public INSERT policy allows submissions).

## Rollback
- Vercel/Netlify: Deployments → previous successful build → Promote/Redeploy. No DB rollback needed for frontend-only deploys.

Designed & Developed by The TakeOff Studio — https://thetakeoffstudio.co.in/
