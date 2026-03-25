import Link from "next/link";
import { ArrowRight, LayoutDashboard, BarChart2, Globe, FileText, Users, Camera, Video, MonitorPlay, MessageCircle } from "lucide-react";

export default function MarketingPage() {
  const features = [
    { title: "Detaylı Analitikler", desc: "Tüm metrikleri ve büyüme oranlarını tek bir dashboard üzerinden analiz edin.", icon: BarChart2 },
    { title: "Çoklu Platform", desc: "Instagram, TikTok, YouTube ve Pinterest hesaplarınızı aynı anda yönetin.", icon: Globe },
    { title: "Otomatik Raporlar", desc: "Müşterilerinize ve ekibinize saniyeler içinde özel raporlar gönderin.", icon: FileText },
    { title: "Ekip Yönetimi", desc: "Ajansınızdaki ekip arkadaşlarınıza yetki verin ve markaları paylaştırın.", icon: Users },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 border-b h-16 flex items-center justify-between bg-white text-foreground sticky top-0 z-50">
        <div className="flex items-center gap-2 font-semibold">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <span>PostPlano</span>
        </div>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors hidden sm:block">Özellikler</Link>
          <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors hidden sm:block">Fiyatlandırma</Link>
          <Link href="/login" className="text-foreground hover:text-primary transition-colors">Giriş Yap</Link>
          <Link href="/register" className="bg-foreground text-background px-4 py-2 rounded-md hover:bg-foreground/90 transition-colors">
            Ücretsiz Başla
          </Link>
        </nav>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center text-center">
        {/* Hero */}
        <section className="px-4 py-24 sm:py-32 w-full max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <div className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-sm font-medium">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
            Yeni Nesil Ajans Platformu
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-foreground">
            Tüm sosyal medyanı <br className="hidden sm:inline" />
            <span className="text-muted-foreground">tek ekranda yönet</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Markalarınızın Instagram, TikTok, YouTube ve Pinterest hesaplarını bağlayın. Takipçi büyümesini analiz edin ve performansınızı tek tıkla raporlayın.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/register" className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-3.5 rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center shadow-lg shadow-primary/20">
              Ücretsiz Başla <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link href="#features" className="w-full sm:w-auto bg-white border border-border text-foreground px-8 py-3.5 rounded-lg font-medium hover:bg-muted/50 transition-colors flex items-center justify-center">
              Daha Fazla Bilgi
            </Link>
          </div>
        </section>

        {/* Social Proof */}
        <section className="border-y bg-muted/30 w-full py-10 px-4">
          <p className="text-sm font-medium text-muted-foreground mb-6 uppercase tracking-wider">Desteklenen Platformlar</p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 font-bold text-lg"><Camera className="w-6 h-6"/> Instagram</div>
            <div className="flex items-center gap-2 font-bold text-lg"><MonitorPlay className="w-6 h-6"/> TikTok</div>
            <div className="flex items-center gap-2 font-bold text-lg"><Video className="w-6 h-6"/> YouTube</div>
            <div className="flex items-center gap-2 font-bold text-lg"><MessageCircle className="w-6 h-6"/> Pinterest</div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24 px-4 w-full max-w-6xl mx-auto text-left">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">Neden PostPlano?</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">Ajanslar ve markalar için özel olarak tasarlanmış araçlarla zaman kazanın.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 px-4 w-full bg-muted/30 border-t">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold">Adil Fiyatlandırma</h2>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">İhtiyacınıza uygun planı seçin, istediğiniz zaman iptal edin.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Free */}
              <div className="bg-white p-8 rounded-3xl border shadow-sm">
                <h3 className="text-xl font-semibold mb-2">Free</h3>
                <div className="my-4"><span className="text-4xl font-bold">$0</span><span className="text-muted-foreground">/ay</span></div>
                <ul className="space-y-3 mb-8 text-sm text-left">
                  <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2 text-primary" /> 1 Marka Hesabı</li>
                  <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2 text-primary" /> Temel Analitikler</li>
                  <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2 text-primary" /> 7 Günlük Veri Geçmişi</li>
                </ul>
                <Link href="/register" className="block w-full text-center bg-muted text-foreground py-2.5 rounded-lg font-medium hover:bg-muted/80">Hemen Başla</Link>
              </div>
              {/* Pro */}
              <div className="bg-primary text-primary-foreground p-8 rounded-3xl border shadow-lg relative transform md:-translate-y-4">
                <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">En Popüler</div>
                <h3 className="text-xl font-semibold mb-2">Pro</h3>
                <div className="my-4"><span className="text-4xl font-bold">$19</span><span className="text-primary-foreground/80">/ay</span></div>
                <ul className="space-y-3 mb-8 text-sm text-left">
                  <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2" /> 5 Marka Hesabı</li>
                  <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2" /> Gelişmiş Analitikler</li>
                  <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2" /> 1 Yıllık Veri Geçmişi</li>
                  <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2" /> E-posta Raporları</li>
                </ul>
                <Link href="/register" className="block w-full text-center bg-white text-primary py-2.5 rounded-lg font-medium hover:bg-white/90">Pro&apos;yu Dene</Link>
              </div>
              {/* Agency */}
              <div className="bg-white p-8 rounded-3xl border shadow-sm">
                <h3 className="text-xl font-semibold mb-2">Agency</h3>
                <div className="my-4"><span className="text-4xl font-bold">$49</span><span className="text-muted-foreground">/ay</span></div>
                <ul className="space-y-3 mb-8 text-sm text-left">
                  <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2 text-primary" /> Sınırsız Marka</li>
                  <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2 text-primary" /> Özel Raporlama</li>
                  <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2 text-primary" /> Ekip Yönetimi</li>
                  <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2 text-primary" /> API Erişimi</li>
                </ul>
                <Link href="/register" className="block w-full text-center bg-muted text-foreground py-2.5 rounded-lg font-medium hover:bg-muted/80">İletişime Geç</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 px-6 bg-white text-sm text-muted-foreground">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <LayoutDashboard className="w-5 h-5 text-primary" /> PostPlano
          </div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground">Hakkımızda</Link>
            <Link href="#" className="hover:text-foreground">Gizlilik</Link>
            <Link href="#" className="hover:text-foreground">Şartlar</Link>
            <Link href="#" className="hover:text-foreground">İletişim</Link>
          </div>
          <div>&copy; {new Date().getFullYear()} PostPlano. Tüm hakları saklıdır.</div>
        </div>
      </footer>
    </div>
  );
}
