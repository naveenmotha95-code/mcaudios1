# MC Audios — Production Deployment Guide

This guide walks you through deploying the MC Audios website to production with Supabase and a static host (Vercel or Netlify).

## What You Get

| Component | Purpose |
|-----------|---------|
| React + TypeScript frontend | Premium black-and-gold customer-facing site |
| Supabase | Database, auth, and storage backend |
| Admin dashboard | Secure `/admin` route for managing service requests |
| Booking form | Customer service request collection with unique IDs |
| Track page | Customer status lookup by request ID + mobile |
| WhatsApp integration | Configurable WhatsApp links throughout |

---

## Step 1: Supabase Setup (Backend)

### Create the project

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Wait for the project to initialize (usually 1–2 minutes).
3. Note your **Project URL** and **anon public key** from Project Settings → API.

### Run the database migration

1. In the Supabase Dashboard, go to **SQL Editor**.
2. Open `supabase/migrations/001_initial_schema.sql` from this project folder.
3. Copy the entire contents and paste into the SQL Editor.
4. Click **Run**.

This creates all tables with row-level security (RLS):
- `service_requests` — customer booking submissions
- `service_status_history` — audit trail of status changes
- `services` — service catalogue (admin-manageable)
- `portfolio` — before/after project gallery
- `testimonials` — customer reviews (approved only shown publicly)
- `business_settings` — phone, email, hours, etc.
- `admin_users` — admin authentication records
- Storage bucket `equipment-photos` — for uploaded equipment photos

### Create the admin user

1. Go to **Authentication → Users** in Supabase Dashboard.
2. Click **Add user** → enter your email and set a password.
3. Copy the new user's UUID.
4. Go to **Table Editor → admin_users** and insert a row:
   ```sql
   INSERT INTO admin_users (id, email, role) VALUES ('<auth-user-uuid>', 'you@example.com', 'owner');
   ```

---

## Step 2: Environment Configuration

Create a `.env` file in the project root (do NOT commit this file):

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
VITE_WHATSAPP_NUMBER=919999999999        # country code, no +
VITE_PHONE_NUMBER=+91-XXXXXXXXXX
VITE_BUSINESS_EMAIL=hello@example.com
VITE_GOOGLE_MAPS_API_KEY=                # optional, for live Google Maps
```

**Important:** Never commit `.env` to version control. Add it to `.gitignore`.

### WhatsApp Number Format

`VITE_WHATSAPP_NUMBER` should be digits only with country code, no `+` sign:
- Example India: `919999999999`
- Example US: `14155550123`

---

## Step 3: Install Dependencies & Build

```bash
cd mc-audios
npm install
```

### Local development

```bash
cp .env.example .env
# edit .env with your real Supabase credentials
npm run dev
# Open http://localhost:5173
```

### Production build

```bash
npm run build
```

This generates a `dist/` folder with static assets ready for deployment.

---

## Step 4: Deploy to Vercel (Recommended)

### Option A: GitHub Integration (easiest)

1. Push your project to a GitHub repository (excluding `.env` and `node_modules`).
2. Log in to [vercel.com](https://vercel.com).
3. Click **Add New → Project** and import your GitHub repo.
4. Configure environment variables in Vercel:
   - Go to **Project Settings → Environment Variables**.
   - Add all `VITE_*` variables from your `.env` file.
   - Click **Save**.
5. Click **Deploy**.

Vercel will automatically build and deploy on every push to your main branch.

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
# Follow prompts, add env vars when asked
```

---

## Step 5: Deploy to Netlify

### Option A: GitHub Integration

1. Push your project to GitHub.
2. Log in to [netlify.com](https://netlify.com).
3. Click **Add new site → Import an existing project**.
4. Connect your GitHub repo.
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Add environment variables in **Site settings → Environment variables**.
7. Click **Deploy site**.

### Option B: Netlify CLI

```bash
npm i -g netlify-cli
netlify login
netlify deploy --prod
# Set build command: npm run build
# Set publish directory: dist
```

---

## Step 6: Post-Deployment Checklist

| Item | Action |
|------|--------|
| Admin login | Visit `https://yoursite.com/admin` and sign in with your Supabase admin credentials |
| Booking test | Submit a test request via the booking form |
| Verify storage | Check Supabase Storage → `equipment-photos` bucket exists and is public |
| Test WhatsApp links | Click any WhatsApp button to confirm it opens WhatsApp with pre-filled message |
| Test tracking | Use a submitted request ID + mobile number on `/track` |
| Check mobile | Open the site on a phone; bottom nav should work |
| Google Maps | Replace `YOUR_MAPS_API_KEY` in `src/components/Contact.tsx` for a live map |

---

## Step 7: Security Notes

- **Row-Level Security (RLS)** is enabled on all tables. Public users can only read approved content and insert new service requests.
- **Admin access** requires Supabase Authentication. The `/admin` route is protected by `AuthProvider`.
- **Environment variables** containing secrets are only used at build time for Vite. `VITE_SUPABASE_ANON_KEY` is safe to expose in frontend code because it is the *anon* key (RLS enforces server-side permissions).
- **Never hardcode** passwords, service credentials, or the Supabase `service_role` key in frontend code.
- Email notifications on booking submission require a Supabase Edge Function or external SMTP setup (not included in this starter — configure per your provider).

---

## File Reference

| File | Purpose |
|------|---------|
| `src/App.tsx` | Main router with all pages |
| `src/components/` | Reusable UI components (Navbar, Hero, BookingForm, etc.) |
| `src/pages/Admin.tsx` | Admin dashboard |
| `src/pages/Track.tsx` | Customer service tracking |
| `src/lib/supabase.ts` | Supabase client |
| `src/lib/config.ts` | Business config & WhatsApp link helper |
| `src/types/index.ts` | TypeScript interfaces |
| `supabase/migrations/001_initial_schema.sql` | Database schema + RLS |
| `.env.example` | Environment variable template |
| `vite.config.ts` | Vite build configuration |
| `tailwind.config.js` | Tailwind design tokens |
| `src/styles/globals.css` | Global styles & animations |

---

## Support

If you encounter issues during deployment:
1. Check the browser console for errors.
2. Verify Supabase credentials in `.env`.
3. Confirm the migration ran successfully in Supabase SQL Editor.
4. Ensure the admin user exists in both `auth.users` and `admin_users` table.

