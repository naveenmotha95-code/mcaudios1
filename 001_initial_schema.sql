-- MC Audios database schema
-- Run this in the Supabase SQL Editor.
-- First, create an admin user via Supabase Dashboard → Authentication → Users → Add user,
-- then insert their id into admin_users with role 'owner'.

CREATE TABLE IF NOT EXISTS service_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  service_type TEXT NOT NULL,
  equipment_brand TEXT,
  equipment_model TEXT,
  vehicle TEXT,
  description TEXT,
  preferred_date TEXT,
  photo_url TEXT,
  status TEXT NOT NULL DEFAULT 'Request Received',
  estimated_cost NUMERIC,
  expected_date TEXT,
  admin_notes TEXT,
  customer_note TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS service_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id TEXT NOT NULL,
  status TEXT NOT NULL,
  note TEXT,
  changed_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  headline TEXT NOT NULL,
  description TEXT,
  items TEXT[] DEFAULT '{}',
  cta TEXT,
  whatsapp_msg TEXT,
  image_url TEXT,
  category TEXT NOT NULL DEFAULT 'service',
  sort_order INT DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS portfolio (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  image_url TEXT NOT NULL,
  before_url TEXT,
  after_url TEXT,
  is_placeholder BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  location TEXT,
  rating INT DEFAULT 5 CHECK (rating>=1 AND rating<=5),
  content TEXT NOT NULL,
  image_url TEXT,
  approved BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS business_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'owner',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Row Level Security
ALTER TABLE service_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Public read for visible content
CREATE POLICY "Public can read services" ON services FOR SELECT USING (true);
CREATE POLICY "Public can read portfolio" ON portfolio FOR SELECT USING (true);
CREATE POLICY "Public can read approved testimonials" ON testimonials FOR SELECT USING (approved = true);
CREATE POLICY "Public can read business settings" ON business_settings FOR SELECT USING (true);

-- Public insert for service requests (booking form) — protect with reCAPTCHA in production
CREATE POLICY "Public can insert service requests" ON service_requests FOR INSERT WITH CHECK (true);

-- Admin users: full access
CREATE POLICY "Admin full access" ON service_requests FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
CREATE POLICY "Admin full access history" ON service_status_history FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
CREATE POLICY "Admin full access services" ON services FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
CREATE POLICY "Admin full access portfolio" ON portfolio FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
CREATE POLICY "Admin full access testimonials" ON testimonials FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
CREATE POLICY "Admin full access settings" ON business_settings FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));
CREATE POLICY "Admin full access admin_users" ON admin_users FOR ALL USING (auth.uid() IN (SELECT id FROM admin_users));

-- Storage bucket for equipment photos
INSERT INTO storage.buckets (id, name, public) VALUES ('equipment-photos', 'equipment-photos', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can read equipment photos" ON storage.objects FOR SELECT USING (bucket_id='equipment-photos');
CREATE POLICY "Authenticated can upload equipment photos" ON storage.objects FOR INSERT WITH CHECK (bucket_id='equipment-photos' AND auth.role()='authenticated');
