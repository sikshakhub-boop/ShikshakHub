import { createClient, SupabaseClient } from '@supabase/supabase-js';

let cachedClient: SupabaseClient | null = null;
let cachedKey = '';

function getEnvConfig(): { url: string; serviceKey: string } {
  const url = (process.env.SUPABASE_URL || '').trim();
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  return { url, serviceKey };
}

export function isSupabaseConfigured(): boolean {
  const { url, serviceKey } = getEnvConfig();
  return Boolean(url && serviceKey && url.startsWith('https://'));
}

/**
 * Returns a server-only Supabase admin client bound to SUPABASE_SERVICE_ROLE_KEY.
 * Never expose this client or key to browser code.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const { url, serviceKey } = getEnvConfig();
  if (!url || !serviceKey || !url.startsWith('https://')) {
    return null;
  }

  const cacheKey = `${url}::${serviceKey.slice(-8)}`;
  if (cachedClient && cachedKey === cacheKey) {
    return cachedClient;
  }

  cachedClient = createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
  cachedKey = cacheKey;
  return cachedClient;
}
