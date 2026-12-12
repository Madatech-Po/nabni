-- Migration: 029_governorate_names_unique_per_country
-- Description: Governorate names only need to be unique within their country. Kuwait and
--   Bahrain both have a governorate called "العاصمة", which the original global
--   UNIQUE (name_ar) / UNIQUE (name_en) constraints (from the Egypt-only schema) forbid.
--   Replaces them with UNIQUE (country_id, name_ar) / UNIQUE (country_id, name_en) and seeds
--   Bahrain's capital governorate, the one region 028 could not add.
-- NAB: NAB-155
--
-- Access rules: unchanged (governorates stay readable by everyone, no client writes).
-- NOTE: drops two constraints (no data is removed); applied on 2026-12-12 after the user's approval.

ALTER TABLE public.governorates DROP CONSTRAINT IF EXISTS governorates_name_ar_key;
ALTER TABLE public.governorates DROP CONSTRAINT IF EXISTS governorates_name_en_key;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'governorates_country_name_ar_key'
                 AND conrelid = 'public.governorates'::regclass) THEN
    ALTER TABLE public.governorates
      ADD CONSTRAINT governorates_country_name_ar_key UNIQUE (country_id, name_ar);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'governorates_country_name_en_key'
                 AND conrelid = 'public.governorates'::regclass) THEN
    ALTER TABLE public.governorates
      ADD CONSTRAINT governorates_country_name_en_key UNIQUE (country_id, name_en);
  END IF;
END $$;

INSERT INTO public.governorates (country_id, name_ar, name_en, is_active, sort_order)
SELECT c.id, 'العاصمة', 'Capital (Bahrain)', true, 1
FROM public.countries c
WHERE c.code = 'BH'
ON CONFLICT (country_id, name_ar) DO NOTHING;
