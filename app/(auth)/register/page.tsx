"use client";

import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { RippleButton } from "@/components/ui/ripple-button";
import { AnimatedInput } from "@/components/ui/animated-input";
import { GoogleAuthButton } from "@/components/auth/google-auth-button";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (password !== passwordConfirm) {
      setError("Şifreler eşleşmiyor");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
      },
    });

    if (error) {
      setError("Kayıt başarısız: " + error.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4 py-12">
      <div className="w-full max-w-lg bg-white rounded-2xl border shadow-xl p-8 space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col items-center justify-center text-center space-y-2">
          <Link href="/" className="flex items-center gap-2 font-semibold text-xl mb-4">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <span>PostPlano</span>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Hesap Oluştur</h1>
          <p className="text-sm text-muted-foreground">Müşterilerinizi yönetmeye başlamak için kayıt olun</p>
        </div>

        {error && <div className="p-3 text-sm text-red-500 bg-red-100 rounded-md text-center">{error}</div>}

        <form className="space-y-4" onSubmit={handleRegister}>
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">Ad Soyad</label>
            <AnimatedInput 
              id="name"
              type="text" 
              placeholder="Ahmet Yılmaz" 
              className="text-sm py-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">E-posta</label>
            <AnimatedInput 
              id="email"
              type="email" 
              placeholder="mail@ornek.com" 
              className="text-sm py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium">Şifre</label>
              <AnimatedInput 
                id="password"
                type="password" 
                className="text-sm py-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="passwordConfirm" className="text-sm font-medium">Şifre Tekrar</label>
              <AnimatedInput 
                id="passwordConfirm"
                type="password" 
                className="text-sm py-2"
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
                required 
              />
            </div>
          </div>
          <RippleButton disabled={loading} type="submit" className="w-full bg-foreground text-background py-2.5 rounded-md text-sm font-medium hover:bg-foreground/90 transition-colors mt-2">
            {loading ? "Kayıt Olunuyor..." : "Kayıt Ol"}
          </RippleButton>
        </form>

        <div className="flex items-center gap-4 before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
          <span className="text-xs text-muted-foreground uppercase">VEYA BİRLİKTE DEVAM ET</span>
        </div>

        <GoogleAuthButton />

        <div className="text-center text-sm text-muted-foreground">
          Zaten hesabınız var mı? <Link href="/login" className="text-primary hover:underline font-medium">Giriş Yap</Link>
        </div>
      </div>
    </div>
  );
}
