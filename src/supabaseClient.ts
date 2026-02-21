
import { createClient } from '@supabase/supabase-js';

// Remplacer par vos vraies clés Supabase
const supabaseUrl = 'https://iyfofxqqfvwlwwokcclx.supabase.co';
const supabaseAnonKey = 'sb_publishable_0k-IVOtuRM9noHUHKARY2A_wDG-b0oC';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
