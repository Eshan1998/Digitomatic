import { createClient } from '@supabase/supabase-js';

// Read environment variables or custom localStorage configuration
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || localStorage.getItem('digitomatic_supabase_url') || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || localStorage.getItem('digitomatic_supabase_key') || '';

export const isSupabaseConfigured = () => {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && SUPABASE_URL.startsWith('http'));
};

// Returns a active Supabase client instance or null if unconfigured
export const getSupabaseClient = () => {
  if (isSupabaseConfigured()) {
    try {
      return createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    } catch (e) {
      console.warn('Failed to initialize Supabase client:', e);
    }
  }
  return null;
};

export const supabase = getSupabaseClient();
