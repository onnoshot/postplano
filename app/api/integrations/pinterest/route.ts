import { NextResponse } from "next/server";

// TODO: Implement Pinterest OAuth redirect
// 1. Build the Pinterest OAuth URL using PINTEREST_APP_ID
// 2. Scopes: boards:read, pins:read, user_accounts:read
// 3. Redirect to: https://www.pinterest.com/oauth/?client_id={APP_ID}&redirect_uri={URI}&response_type=code&scope=boards:read,pins:read,user_accounts:read&state={STATE}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    // TODO: Exchange code for access token
    // POST https://api.pinterest.com/v5/oauth/token
    // body: { grant_type: "authorization_code", code, redirect_uri }
    // Headers: Authorization: Basic base64(APP_ID:APP_SECRET)
    // Store tokens in connected_accounts table via Supabase
    return NextResponse.json({
      message: "Pinterest OAuth callback received",
      code,
      todo: "Exchange code for token and save to database",
    });
  }

  const oauthUrl = `https://www.pinterest.com/oauth/?client_id=${process.env.PINTEREST_APP_ID}&redirect_uri=${encodeURIComponent(process.env.NEXT_PUBLIC_APP_URL + "/api/integrations/pinterest")}&response_type=code&scope=boards:read,pins:read,user_accounts:read&state=pinterest_csrf`;

  return NextResponse.json({
    message: "Pinterest OAuth endpoint",
    oauthUrl,
    todo: "Redirect to oauthUrl instead of returning JSON",
  });
}
