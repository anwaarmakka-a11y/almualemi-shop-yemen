const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = url && key
  ? (await import('@supabase/supabase-js')).createClient(url, key)
  : null

export const supabaseConfigured = Boolean(supabase)
