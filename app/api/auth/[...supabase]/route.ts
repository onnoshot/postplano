import { NextResponse } from "next/server";

// TODO: This route handles the Supabase Auth callback
// 1. Exchange the auth code for a session
// 2. Set the session cookies
// 3. Redirect to the dashboard
//
// For Google OAuth via Supabase:
// - Supabase handles the OAuth flow internally
// - This route receives the callback after Supabase processes it
// - Use supabase.auth.exchangeCodeForSession(code)

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";

  if (code) {
    // TODO: Exchange code for session using Supabase SSR client
    // const supabase = createClient()
    // const { error } = await supabase.auth.exchangeCodeForSession(code)
    // if (!error) {
    //   return NextResponse.redirect(new URL(next, request.url))
    // }
    return NextResponse.json({
      message: "Auth callback received",
      code,
      redirectTo: next,
      todo: "Use supabase.auth.exchangeCodeForSession(code) and redirect",
    });
  }

  return NextResponse.json({ error: "No code provided" }, { status: 400 });
}

export async function POST() {
  // TODO: Handle sign-out or token refresh if needed
  return NextResponse.json({
    message: "Supabase Auth POST handler",
    todo: "Implement sign-out logic or token refresh",
  });
}
