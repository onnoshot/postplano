import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { RippleButton } from "@/components/ui/ripple-button";
import { AnimatedInput } from "@/components/ui/animated-input";

export default function RegisterPage() {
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

        <form className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">Ad Soyad</label>
            <AnimatedInput 
              id="name"
              type="text" 
              placeholder="Ahmet Yılmaz" 
              className="text-sm py-2"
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
                required 
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="passwordConfirm" className="text-sm font-medium">Şifre Tekrar</label>
              <AnimatedInput 
                id="passwordConfirm"
                type="password" 
                className="text-sm py-2"
                required 
              />
            </div>
          </div>
          <RippleButton type="submit" className="w-full bg-foreground text-background py-2.5 rounded-md text-sm font-medium hover:bg-foreground/90 transition-colors mt-2">
            Kayıt Ol
          </RippleButton>
        </form>

        <div className="flex items-center gap-4 before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
          <span className="text-xs text-muted-foreground uppercase">VEYA BİRLİKTE DEVAM ET</span>
        </div>

        <RippleButton className="w-full bg-white border border-border text-foreground py-2.5 rounded-md text-sm font-medium hover:bg-muted/50 transition-colors flex items-center justify-center gap-2">
          <svg className="w-4 h-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
          Google ile Devam Et
        </RippleButton>

        <div className="text-center text-sm text-muted-foreground">
          Zaten hesabınız var mı? <Link href="/login" className="text-primary hover:underline font-medium">Giriş Yap</Link>
        </div>
      </div>
    </div>
  );
}
