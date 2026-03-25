import { NextResponse } from "next/server";

// TODO: Implement YouTube/Google OAuth redirect
// 1. Build the Google OAuth URL using GOOGLE_CLIENT_ID
// 2. Scopes: https://www.googleapis.com/auth/youtube.readonly, https://www.googleapis.com/auth/yt-analytics.readonly
// 3. Redirect to: https://accounts.google.com/o/oauth2/v2/auth?client_id={ID}&redirect_uri={URI}&response_type=code&scope={SCOPES}&access_type=offline&prompt=consent

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    // TODO: Exchange code for access token
    // POST https://oauth2.googleapis.com/token
    // body: { client_id, client_secret, code, grant_type: "authorization_code", redirect_uri }
    // Then fetch channel info via YouTube Data API v3: GET /channels?part=snippet,statistics&mine=true
    // Store tokens in connected_accounts table via Supabase
    return NextResponse.json({
      message: "YouTube OAuth callback received",
      code,
      todo: "Exchange code for token and save to database",
    });
  }

  const scopes = encodeURIComponent("https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/yt-analytics.readonly");
  const oauthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.GOOGLE_CLIENT_ID}&redirect_uri=${encodeURIComponent(process.env.NEXT_PUBLIC_APP_URL + "/api/integrations/youtube")}&response_type=code&scope=${scopes}&access_type=offline&prompt=consent`;

  return NextResponse.json({
    message: "YouTube OAuth endpoint",
    oauthUrl,
    todo: "Redirect to oauthUrl instead of returning JSON",
  });
}
