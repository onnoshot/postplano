import { createBrowserClient } from "@supabase/ssr";

// TODO: This client is for use in Client Components only
// For Server Components, use lib/supabase/server.ts instead
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
