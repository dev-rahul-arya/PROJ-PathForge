import { createClient } from '@supabase/supabase-js'

// Read the keys from the .env file (must be prefixed with VITE_ so Vite exposes them).
const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  // helpful message during dev if the .env isn't set up
  console.warn('Supabase env vars are missing — check your .env file.')
}

export const supabase = createClient(url, anonKey)
