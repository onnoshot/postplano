import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";

  if (code) {
    const supabase = createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    
    if (!error) {
      // Force redirect to postplano.com in production, or use origin in dev
      const isProduction = process.env.NODE_ENV === 'production';
      const forwardedHost = request.headers.get('x-forwarded-host'); // original origin before load balancer
      
      let redirectUrl = origin;
      if (isProduction && forwardedHost) {
        redirectUrl = `https://${forwardedHost}`;
      } else if (isProduction) {
        redirectUrl = 'https://postplano.com';
      }
      
      return NextResponse.redirect(`${redirectUrl}${next}`);
    }
  }

  // Handle errors
  return NextResponse.redirect(new URL("/login?error=auth", request.url));
}

export async function POST() {
  // Optional: Handle token refresh or signout if needed
  return NextResponse.json({
    message: "Supabase Auth POST handler",
  });
}
