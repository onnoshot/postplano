import { NextResponse } from "next/server";

// TODO: Implement Instagram OAuth redirect
// 1. Build the Meta OAuth URL with scopes: instagram_basic, instagram_manage_insights, pages_show_list
// 2. Store a CSRF 'state' token in cookies/session
// 3. Redirect user to: https://www.facebook.com/v18.0/dialog/oauth?client_id={META_APP_ID}&redirect_uri={REDIRECT_URI}&scope=instagram_basic,instagram_manage_insights,pages_show_list&state={STATE}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    // TODO: Exchange authorization code for access token
    // POST https://graph.facebook.com/v18.0/oauth/access_token
    // body: { client_id, client_secret, redirect_uri, code }
    // Then fetch Instagram Business Account ID via /me/accounts
    // Store tokens in connected_accounts table via Supabase
    return NextResponse.json({
      message: "Instagram OAuth callback received",
      code,
      todo: "Exchange code for token and save to database",
    });
  }

  // TODO: Build & redirect to Meta OAuth consent screen
  const oauthUrl = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${process.env.META_APP_ID}&redirect_uri=${encodeURIComponent(process.env.NEXT_PUBLIC_APP_URL + "/api/integrations/instagram")}&scope=instagram_basic,instagram_manage_insights,pages_show_list&response_type=code`;

  return NextResponse.json({
    message: "Instagram OAuth endpoint",
    oauthUrl,
    todo: "Redirect to oauthUrl instead of returning JSON",
  });
}
