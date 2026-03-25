import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  // Default redirect is /dashboard
  const next = searchParams.get("next") ?? "/dashboard";

  if (code) {
    const supabase = createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    
    if (!error) {
      // Redirect authenticated users to /dashboard
      return NextResponse.redirect(new URL(next, request.url));
    }
  }

  // Handle errors
  return NextResponse.redirect(new URL("/login?error=auth", request.url));
}
