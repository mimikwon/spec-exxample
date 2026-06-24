import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const hasSupabase = supabaseUrl && supabaseAnonKey;

if (!hasSupabase) {
  console.warn(
    "[Supabase] Environment variables not configured. Using mock mode for development."
  );
}

// Client-side Supabase client (with anon key)
export const supabaseClient = hasSupabase
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

// Server-side Supabase client (with service role key)
export const supabaseServer =
  typeof window === "undefined" && supabaseServiceKey && supabaseUrl
    ? createClient(supabaseUrl, supabaseServiceKey)
    : null;

export type SupabaseClient = typeof supabaseClient;

export const isSupabaseConfigured = hasSupabase;
