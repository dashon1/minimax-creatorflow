import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://estgowwsgfuvskiohhiu.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzdGdvd3dzZ2Z1dnNraW9oaGl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNDIyNzUsImV4cCI6MjA3NzgxODI3NX0.6ychUX5MWedIAOfLbNJCtIyiH96PAbOxXMsoL5zf6qM";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
