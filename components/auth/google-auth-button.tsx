"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { RippleButton } from "@/components/ui/ripple-button";

export function GoogleAuthButton() {
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleLogin = async () => {
    try {
      setLoading(true);

      const redirectUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`;

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: redirectUrl,
        },
      });

      if (error) {
        console.error("Google login error:", error.message);
        setLoading(false);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setLoading(false);
    }
  };

  return (
    <RippleButton 
      type="button"
      onClick={handleLogin}
      disabled={loading}
      className="w-full bg-white border border-border text-foreground py-2.5 rounded-md text-sm font-medium hover:bg-muted/50 transition-colors flex items-center justify-center gap-2"
    >
      <svg className="w-4 h-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
        <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
      </svg>
      {loading ? "Yönlendiriliyor..." : "Google ile Devam Et"}
    </RippleButton>
  );
}
