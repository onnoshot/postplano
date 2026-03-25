"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, AlertCircle, RefreshCw, XCircle, 
  Camera, Video, MonitorPlay, MessageCircle, AlertTriangle, X
} from "lucide-react";

import { mockAccounts, type Account } from "@/lib/mock-data";
import { RippleButton } from "@/components/ui/ripple-button";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast-provider";

export default function AccountsPage() {
  const { toast } = useToast();
  const [accounts, setAccounts] = useState<Account[]>(mockAccounts);
  const [isRefreshing, setIsRefreshing] = useState<string | null>(null);
  
  // Disconnect Modal State
  const [disconnectAccount, setDisconnectAccount] = useState<Account | null>(null);
  const [holdProgress, setHoldProgress] = useState(0);
  const holdTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleRefresh = (id: string) => {
    setIsRefreshing(id);
    setTimeout(() => {
      setIsRefreshing(null);
      toast({ type: "success", message: "Bağlantı başarıyla senkronize edildi." });
    }, 1500);
  };

  const startHold = () => {
    setHoldProgress(0);
    holdTimerRef.current = setInterval(() => {
      setHoldProgress((prev) => {
        if (prev >= 100) {
          clearInterval(holdTimerRef.current!);
          executeDisconnect();
          return 100;
        }
        return prev + 5; // Reaches 100% in exactly 2000ms (2 seconds)
      });
    }, 100);
  };

  const cancelHold = () => {
    if (holdTimerRef.current) clearInterval(holdTimerRef.current);
    if (holdProgress < 100) setHoldProgress(0); // Only reset if it wasn't triggered
  };

  const executeDisconnect = () => {
    if (disconnectAccount) {
      setAccounts(accounts.filter(a => a.id !== disconnectAccount.id));
      setDisconnectAccount(null);
      setTimeout(() => {
        toast({ type: "success", message: `${disconnectAccount.platform} hesabı başarıyla kaldırıldı.` });
      }, 300);
    }
  };

  const closeDisconnectModal = () => {
    cancelHold();
    setDisconnectAccount(null);
  };

  if (accounts.length === 0) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <EmptyState 
          type="accounts"
          title="Henüz bir hesap bağlı değil" 
          description="Sosyal medya hesaplarınızı bağlayarak analiz verilerini çekmeye başlayın."
          actionText="İlk Hesabı Bağla"
          onAction={() => alert("Bağlama modülü açılıyor")}
        />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bağlı Hesaplar</h1>
          <p className="text-muted-foreground mt-1">Platform bağlantılarınızı ve senkronizasyon durumlarını yönetin.</p>
        </div>
        <RippleButton className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" />
          Yeni Hesap Ekle
        </RippleButton>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {accounts.map((account) => {
            const isError = account.healthDays > 1 || !account.tokenValid;
            const isWarning = account.healthDays === 1 && account.tokenValid;
            
            return (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                key={account.id} 
                className="bg-white rounded-xl border shadow-sm group hover:shadow-md transition-all overflow-hidden relative"
              >
                {/* Health Stripe */}
                <div className={`absolute top-0 left-0 w-full h-1 ${isError ? 'bg-destructive' : isWarning ? 'bg-amber-400' : 'bg-primary'}`} />
                
                <div className="p-6 space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-muted/40">
                        {account.platform === "Instagram" && <Camera className="w-6 h-6 text-pink-600" />}
                        {account.platform === "YouTube" && <Video className="w-6 h-6 text-red-600" />}
                        {account.platform === "TikTok" && <MonitorPlay className="w-6 h-6 text-cyan-500" />}
                        {account.platform === "Pinterest" && <MessageCircle className="w-6 h-6 text-red-500" />}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">{account.name}</h3>
                        <p className="text-sm text-muted-foreground">{account.username}</p>
                      </div>
                    </div>
                    
                    {/* Health Pill Indicator */}
                    <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${isError ? 'bg-destructive/10 text-destructive' : isWarning ? 'bg-amber-100 text-amber-700' : 'bg-primary/10 text-primary'}`}>
                      {isError ? "Hata" : isWarning ? "Gecikme" : "Sağlıklı"}
                    </div>
                  </div>

                  {/* Dynamic Metrics */}
                  <div className="space-y-4">
                    {/* Coverage Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>Veri Kapsamı (30 Gün)</span>
                        <span className={account.coveragePercent < 70 ? "text-amber-500" : "text-primary"}>{account.coveragePercent}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-muted overflow-hidden rounded-full">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${account.coveragePercent}%` }}
                          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                          className={`h-full rounded-full ${account.coveragePercent < 70 ? 'bg-amber-400' : 'bg-primary'}`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground font-medium mb-1">Takipçi</p>
                        <p className="font-semibold text-foreground text-sm">{account.followers.toLocaleString("tr-TR")}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground font-medium mb-1 relative flex items-center">
                          Son Senkronize
                          {/* Sync Pulse Breathing Dot */}
                          {!isError && <span className="absolute -right-3 w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />}
                        </p>
                        <p className="font-semibold text-sm flex items-center">
                          {isError ? (
                            <span className="text-destructive flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5"/> Limit/Yetki</span>
                          ) : (
                            <span className="text-foreground">{account.lastSynced}</span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t border-muted">
                    <RippleButton 
                      onClick={() => handleRefresh(account.id)}
                      disabled={isRefreshing === account.id || isError}
                      className="flex-1 px-4 py-2 border rounded-lg text-sm font-medium hover:bg-muted/50 transition-colors disabled:opacity-50 flex items-center justify-center text-foreground"
                    >
                      <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing === account.id ? "animate-spin text-primary" : ""}`} />
                      {isRefreshing === account.id ? "Senkronize..." : "Yenile"}
                    </RippleButton>
                    <RippleButton 
                      onClick={() => setDisconnectAccount(account)}
                      className="flex-1 px-4 py-2 border border-destructive/20 text-destructive bg-destructive/5 hover:bg-destructive hover:text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Bağlantıyı Kes
                    </RippleButton>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Disconnect Warning Modal Wrapper */}
      <AnimatePresence>
        {disconnectAccount && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={closeDisconnectModal} 
              className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
            />
            
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              className="bg-white rounded-2xl border shadow-xl w-full max-w-sm relative z-10 overflow-hidden"
            >
              <div className="absolute top-4 right-4">
                <button onClick={closeDisconnectModal} className="text-muted-foreground hover:bg-muted p-1 rounded-md transition-colors">
                  <X className="w-5 h-5"/>
                </button>
              </div>

              <div className="p-8 pb-6 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-5 ring-8 ring-destructive/5">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Emin Misiniz?</h3>
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">{disconnectAccount.name}</strong> ({disconnectAccount.platform}) hesabını koparmak üzeresiniz. Geçmiş verileriniz kaybolabilir.
                </p>
              </div>

              <div className="px-8 pb-8 space-y-3">
                <button
                  onMouseDown={startHold}
                  onMouseUp={cancelHold}
                  onMouseLeave={cancelHold}
                  onTouchStart={startHold}
                  onTouchEnd={cancelHold}
                  className="w-full relative overflow-hidden rounded-xl border border-destructive text-destructive font-semibold h-12 flex items-center justify-center user-select-none transition-transform active:scale-95"
                >
                  <span className="relative z-10">{holdProgress > 0 ? "Basılı Tutun..." : "Bağlantıyı Kes"}</span>
                  <div 
                    className="absolute left-0 top-0 bottom-0 bg-destructive/10 transition-none"
                    style={{ width: `${holdProgress}%` }}
                  />
                  <div 
                    className="absolute left-0 top-0 bottom-0 bg-destructive z-0 transition-none"
                    style={{ width: `${holdProgress}%`, opacity: holdProgress / 100 }}
                  >
                    <span className="absolute inset-0 flex items-center justify-center text-white w-full uppercase tracking-wider text-xs">Siliniyor...</span>
                  </div>
                </button>
                <button onClick={closeDisconnectModal} className="w-full h-12 flex flex-center justify-center items-center text-sm font-medium text-muted-foreground hover:bg-muted rounded-xl transition-colors">
                  İptal Et
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
