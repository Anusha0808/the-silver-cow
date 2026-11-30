ALTER TABLE public.registrations
  ADD COLUMN parent_name TEXT,
  ADD COLUMN parent_email TEXT,
  ADD COLUMN whatsapp TEXT,
  ADD COLUMN country TEXT,
  ADD COLUMN timezone TEXT,
  ADD COLUMN discovery_source TEXT,
  ADD COLUMN referral TEXT;