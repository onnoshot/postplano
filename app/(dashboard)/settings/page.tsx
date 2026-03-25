"use client";

import { CreditCard, User, Bell, Trash2, Camera, ExternalLink } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl p-8 space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Ayarlar</h1>
        <p className="text-muted-foreground mt-1">Hesap ayarlarınızı ve faturalandırma detaylarınızı yönetin.</p>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        {/* Profile Settings */}
        <div className="p-6 md:p-8 space-y-8 border-b">
          <div>
            <h3 className="text-xl font-semibold flex items-center"><User className="w-5 h-5 mr-2 text-primary" /> Profil</h3>
            <p className="text-sm text-muted-foreground mt-1">Takım arkadaşlarının seni göreceği kişisel bilgilerin.</p>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex flex-col items-center space-y-3">
              <div className="relative group cursor-pointer">
                <div className="w-24 h-24 rounded-full bg-muted border-2 flex items-center justify-center overflow-hidden">
                  <span className="text-2xl font-bold text-muted-foreground">AY</span>
                </div>
                <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity">
                  <Camera className="w-5 h-5" />
                  <span className="text-[10px] font-medium mt-1 uppercase">Değiştir</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">JPG, GIF veya PNG.</p>
            </div>

            <div className="flex-1 grid gap-4 w-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Ad</label>
                  <input type="text" defaultValue="Ahmet" className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Soyad</label>
                  <input type="text" defaultValue="Yılmaz" className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">E-posta Adresi</label>
                <input type="email" defaultValue="ahmet@ajans.com" className="w-full px-3 py-2 border rounded-md text-sm bg-muted/50 focus:outline-none cursor-not-allowed" disabled />
                <p className="text-xs text-muted-foreground">E-posta adresiniz doğrudan değiştirilemez. Lütfen destek ile iletişime geçin.</p>
              </div>
              
              <div className="pt-2 flex justify-start">
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium text-sm hover:bg-primary/90 transition-colors">
                  Profili Kaydet
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Plan & Billing Settings */}
        <div className="p-6 md:p-8 space-y-6 border-b bg-muted/10">
          <div>
            <h3 className="text-xl font-semibold flex items-center"><CreditCard className="w-5 h-5 mr-2 text-primary" /> Plan ve Fatura</h3>
            <p className="text-sm text-muted-foreground mt-1">Mevcut aboneliğinizi yükseltin veya yönetin.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white border rounded-xl shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-secondary/10 rounded-full">
                <CheckCircle2 className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Mevcut Plan</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">Pro</span>
                  <span className="px-2 py-0.5 rounded-full bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider">Aktif</span>
                </div>
                <p className="text-sm text-muted-foreground">$19/ay • Sonraki fatura: 24 Nisan 2026</p>
              </div>
            </div>
            <div className="mt-4 sm:mt-0 flex gap-3">
              <button className="bg-white border text-foreground px-4 py-2 rounded-md font-medium text-sm hover:bg-muted/50 transition-colors flex items-center">
                Faturaları Görüntüle <ExternalLink className="w-3 h-3 ml-2" />
              </button>
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium text-sm hover:bg-primary/90 transition-colors">
                Planı Yükselt
              </button>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="p-6 md:p-8 space-y-6 border-b">
          <div>
            <h3 className="text-xl font-semibold flex items-center"><Bell className="w-5 h-5 mr-2 text-primary" /> Bildirimler</h3>
            <p className="text-sm text-muted-foreground mt-1">Hangi e-postaları almak istediğinizi seçin.</p>
          </div>
          
          <div className="space-y-4">
            {[
              { title: "Haftalık Özet", desc: "Takipçi büyümesi ve en iyi gönderiler hakkında haftalık e-posta.", active: true },
              { title: "Hesap Uyarıları", desc: "Bir sosyal medya hesabının bağlantısı koptuğunda e-posta al.", active: true },
              { title: "Ürün Güncellemeleri", desc: "Yeni özellikler ve güncellemeler hakkında haber bülteni.", active: false },
            ].map((noti, i) => (
              <div key={i} className="flex items-center justify-between p-4 border rounded-lg bg-white">
                <div>
                  <h4 className="font-semibold text-sm">{noti.title}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{noti.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={noti.active} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="p-6 md:p-8 space-y-6 bg-destructive/5">
          <div>
            <h3 className="text-xl font-semibold flex items-center text-destructive"><Trash2 className="w-5 h-5 mr-2" /> Tehlikeli Bölge</h3>
            <p className="text-sm text-foreground/80 mt-1">Hesabınızı kalıcı olarak siler ve tüm verilerinizi Supabase&apos;den temizler.</p>
          </div>
          
          <button className="bg-destructive text-destructive-foreground px-4 py-2 rounded-md font-medium text-sm hover:bg-destructive/90 transition-colors">
            Hesabımı Sil
          </button>
        </div>
      </div>
    </div>
  );
}

// Just importing this to avoid lint errors on CheckCircle2 if needed up top, wait I'll inline it.
import { CheckCircle2 } from "lucide-react";
