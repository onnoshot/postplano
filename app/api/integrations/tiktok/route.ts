import { NextResponse } from "next/server";

// TODO: Implement TikTok OAuth redirect
// 1. Build the TikTok OAuth URL using TIKTOK_CLIENT_KEY
// 2. Scopes: user.info.basic, video.list
// 3. Redirect to: https://www.tiktok.com/v2/auth/authorize/?client_key={KEY}&scope=user.info.basic,video.list&response_type=code&redirect_uri={URI}&state={STATE}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    // TODO: Exchange code for access token
    // POST https://open.tiktokapis.com/v2/oauth/token/
    // body: { client_key, client_secret, code, grant_type: "authorization_code", redirect_uri }
    // Store tokens in connected_accounts table via Supabase
    return NextResponse.json({
      message: "TikTok OAuth callback received",
      code,
      todo: "Exchange code for token and save to database",
    });
  }

  // TODO: Redirect to TikTok consent screen
  const oauthUrl = `https://www.tiktok.com/v2/auth/authorize/?client_key=${process.env.TIKTOK_CLIENT_KEY}&scope=user.info.basic,video.list&response_type=code&redirect_uri=${encodeURIComponent(process.env.NEXT_PUBLIC_APP_URL + "/api/integrations/tiktok")}&state=tiktok_csrf`;

  return NextResponse.json({
    message: "TikTok OAuth endpoint",
    oauthUrl,
    todo: "Redirect to oauthUrl instead of returning JSON",
  });
}
