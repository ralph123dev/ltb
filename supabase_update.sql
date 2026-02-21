
-- Update for Discipline and News tables

-- 1. Create discipline table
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

-- 2. Create news table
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

-- 3. Enable RLS
ALTER TABLE public.discipline ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;

-- 4. Policies for anyone to view
CREATE POLICY "Anyone can view discipline" ON public.discipline FOR SELECT USING (true);
CREATE POLICY "Anyone can view news" ON public.news FOR SELECT USING (true);

-- 5. Policies for the specific admin (ralphurgue@gmail.com)
-- Note: We identify the admin by email in the JWT
CREATE POLICY "Admin can manage discipline" ON public.discipline
    FOR ALL
    USING (auth.jwt() ->> 'email' = 'ralphurgue@gmail.com')
    WITH CHECK (auth.jwt() ->> 'email' = 'ralphurgue@gmail.com');

CREATE POLICY "Admin can manage news" ON public.news
    FOR ALL
    USING (auth.jwt() ->> 'email' = 'ralphurgue@gmail.com')
    WITH CHECK (auth.jwt() ->> 'email' = 'ralphurgue@gmail.com');
