# MC Audios — Manugur

Premium black-and-gold website for an audio installation, servicing & repair business.
Built with React + TypeScript, Tailwind CSS, Framer Motion, GSAP, Lucide icons and Supabase.

## 1. Quick Start (local development)

```bash
cd mc-audios
npm install
cp .env.example .env.local   # edit with your Supabase credentials
npm run dev
```
Open http://localhost:5173. Without Supabase credentials the site falls back to localStorage for demo purposes.

## 2. Environment variables

Create `.env.local` from `.env.example`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_WHATSAPP_NUMBER=919999999999      # country code, no +
VITE_PHONE_NUMBER=+91-XXXXXXXXXX
VITE_BUSINESS_EMAIL=hello@example.com
VITE_GOOGLE_MAPS_API_KEY=optional
```
Never commit real credentials. Private API keys never go in frontend code; notifications are configured via Supabase Edge Functions / email templates (see below).

## 3. Supabase setup

1. Create a project at supabase.com.
2. Run `supabase/migrations/001_initial_schema.sql` in the SQL Editor.
3. In Authentication → Users, add an admin user (email + password).
4. Insert that user’s ID into the `admin_users` table:
   ```sql
   INSERT INTO admin_users (id, email, role) VALUES ('<auth-users-id>', 'you@example.com', 'owner');
   ```
5. Enable email auth as needed. Row-level security is already enabled on all tables.

## 4. Admin dashboard

Visit `/admin` and sign in with the admin credentials you created. From there you can:
- View, approve/reject and update service requests
- Change status, estimated cost, expected date, internal notes
- Export all enquiries as CSV
- WhatsApp customers directly

The customer-facing tracking page is at `/track`.

## 5. Features that need external configuration

| Feature | What you need to do |
|---------|---------------------|
| Email notifications on booking | Configure Supabase Edge Functions or email templates; add your SMTP/email provider |
| WhatsApp number | Set `VITE_WHATSAPP_NUMBER` — all WhatsApp links are generated client-side |
| Google Maps | Replace `YOUR_MAPS_API_KEY` in `src/components/Contact.tsx` |
| Real portfolio images | Upload via Supabase Storage bucket `equipment-photos` / `portfolio` |
| Testimonials | Admin adds them in Supabase → Table Editor; they show only when `approved=true` |

## 6. Build & deploy

```bash
npm run build
```
Deploy the `dist/` folder to Vercel, Netlify, Cloudflare Pages or any static host.

## 7. Accessibility & performance

- Reduced-motion media query disables animations when `prefers-reduced-motion: reduce` is set.
- Images use `loading="lazy"`.
- Skip link, focus-visible rings and semantic HTML included.
- GSAP ScrollTrigger is scrubbed for GPU-composited transforms/opacity.

## 8. Placeholder vs real content

- Hero and service images use Unsplash placeholders until you add real photography.
- Portfolio items start as clearly marked placeholders; replace them via the Supabase `portfolio` table.
- Contact details are configurable placeholders; do not publish without real business information.
