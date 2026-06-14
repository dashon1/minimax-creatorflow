import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://db.aimicrotechlink.com";
const supabaseAnonKey = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJzdXBhYmFzZSIsImlhdCI6MTc3NDk4MzI0MCwiZXhwIjo0OTMwNjU2ODQwLCJyb2xlIjoiYW5vbiJ9.rnJ-NTkbn0wkOXIudW6RdlWto61bAunBR8PbORDngUY";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
