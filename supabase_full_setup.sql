-- =========================================================
-- FULL SUPABASE DATABASE SETUP (Combined)
-- =========================================================

-- 1. Create PROFILES table (extending auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  status TEXT CHECK (status IN ('parent', 'teacher', 'student', 'supervisor', 'eleve', 'enseignant', 'surveillant')),
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create DISCIPLINE table
CREATE TABLE IF NOT EXISTS public.discipline (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT DEFAULT 'Décision Importante',
    status TEXT CHECK (status IN ('red', 'green', 'blue', 'orange')) DEFAULT 'blue',
    date TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    created_by UUID REFERENCES auth.users(id)
);

-- 3. Create NEWS table
CREATE TABLE IF NOT EXISTS public.news (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT DEFAULT 'Annonce Officielle',
    image_url TEXT,
    date TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    created_by UUID REFERENCES auth.users(id)
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.discipline ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;

-- 5. Create Policies

-- Profiles: Users can view/update their own profile
CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Discipline & News: Anyone can view
CREATE POLICY "Anyone can view discipline" ON public.discipline FOR SELECT USING (true);
CREATE POLICY "Anyone can view news" ON public.news FOR SELECT USING (true);

-- Admin Management (Only ralphurgue@gmail.com)
CREATE POLICY "Admin can manage discipline" ON public.discipline
    FOR ALL
    USING (auth.jwt() ->> 'email' = 'ralphurgue@gmail.com')
    WITH CHECK (auth.jwt() ->> 'email' = 'ralphurgue@gmail.com');

CREATE POLICY "Admin can manage news" ON public.news
    FOR ALL
    USING (auth.jwt() ->> 'email' = 'ralphurgue@gmail.com')
    WITH CHECK (auth.jwt() ->> 'email' = 'ralphurgue@gmail.com');

-- 6. Trigger for Automatic Profile Creation on Signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, phone, status)
  VALUES (
    new.id, 
    new.email, 
    COALESCE(new.raw_user_meta_data->>'phone', ''), 
    COALESCE(new.raw_user_meta_data->>'status', 'eleve')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop trigger if exists to avoid errors on multiple runs
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- INFO COMPTE ADMIN :
-- Email : ralphurgue@gmail.com
-- Mot de passe : proviseurltb237
-- Note : Créez ce compte via le bouton "S'inscrire" du site avec ces identifiants.
