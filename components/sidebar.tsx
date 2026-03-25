"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  BarChart3, 
  LogOut, 
  ChevronRight,
  ChevronLeft
} from "lucide-react";

import { RippleButton } from "@/components/ui/ripple-button";
import { mockAccounts } from "@/lib/mock-data";

export function Sidebar({ forceExpand = false }: { forceExpand?: boolean }) {
  const pathname = usePathname();
  const [isCollapsedState, setIsCollapsed] = useState(false);
  
  // If forced to expand by a mobile wrapper, we override internal collapse state
  const isCollapsed = forceExpand ? false : isCollapsedState;
  const activeAccountsCount = mockAccounts.filter(a => a.status === "Connected").length;

  const navigation = [
    { name: "SaaS Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Bağlı Hesaplar", href: "/accounts", icon: Users, badge: activeAccountsCount },
    { name: "Analitik", href: "/analytics", icon: BarChart3 },
    { name: "Ayarlar", href: "/settings", icon: Settings },
  ];

  return (
    <motion.div 
      animate={{ width: isCollapsed ? 72 : 280 }}
      transition={{ type: "spring", bounce: 0, duration: 0.3 }}
      className="hidden md:flex flex-col border-r bg-white h-full relative z-20 shrink-0"
    >
      <div className="flex items-center h-16 border-b px-6 shrink-0 z-20 overflow-hidden relative">
        <AnimatePresence mode="popLayout">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center gap-2 whitespace-nowrap overflow-visible absolute left-6"
            >
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg leading-none mt-[-2px]">P</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-foreground">PostPlano</span>
            </motion.div>
          )}
          {isCollapsed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex absolute left-0 right-0 justify-center w-full whitespace-nowrap"
            >
              <div className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                <span className="font-bold text-lg leading-none mt-[-2px]">P</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex-1 py-6 px-3 flex flex-col gap-1 relative z-10">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <div key={item.name} className="relative group/nav z-10">
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors relative z-20 ${
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                } ${isCollapsed ? "justify-center" : ""}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-primary/10 rounded-lg -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                
                {/* Active Sliding Vertical Pill */}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute left-0 top-2 bottom-2 w-1 bg-primary rounded-r-md -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                
                <item.icon className="w-5 h-5 shrink-0" />
                
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0, width: 0 }} 
                      animate={{ opacity: 1, width: "auto" }} 
                      exit={{ opacity: 0, width: 0 }}
                      className="whitespace-nowrap overflow-hidden flex-1"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Badge rendering */}
                {item.badge !== undefined && (
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span 
                        initial={{ opacity: 0, scale: 0 }} 
                        animate={{ opacity: 1, scale: 1 }} 
                        exit={{ opacity: 0, scale: 0 }}
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white relative right-0"
                      >
                        {item.badge}
                      </motion.span>
                    )}
                    {isCollapsed && (
                       <div className="absolute top-1.5 right-1 h-3 w-3 bg-primary border-2 border-white rounded-full transition-all" />
                    )}
                  </AnimatePresence>
                )}
              </Link>

              {/* Tooltip on collapse mode */}
              {isCollapsed && (
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 bg-foreground text-background text-xs font-semibold px-2.5 py-1.5 rounded-md opacity-0 -translate-x-2 pointer-events-none group-hover/nav:opacity-100 group-hover/nav:translate-x-0 transition-all delay-200 z-50 shadow-lg whitespace-nowrap">
                  {item.name}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Collapse Toggle */}
      <div className="p-3 border-t flex flex-col gap-2 z-10 shrink-0">
        <RippleButton 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center justify-center w-full py-3 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <div className="flex items-center justify-center w-full"><ChevronLeft className="w-5 h-5 mr-1" /><span className="text-sm font-medium">Daralt</span></div>}
        </RippleButton>
        <Link
          href="/login"
          className="flex items-center justify-center w-full py-3 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors relative group/out"
        >
          <LogOut className="w-5 h-5" />
          {!isCollapsed && <span className="text-sm font-medium ml-3">Çıkış Yap</span>}
          {isCollapsed && (
            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 bg-foreground text-background text-xs font-semibold px-2.5 py-1.5 rounded-md opacity-0 -translate-x-2 pointer-events-none group-hover/out:opacity-100 group-hover/out:translate-x-0 transition-all delay-200 shadow-lg whitespace-nowrap z-50">
              Çıkış Yap
            </div>
          )}
        </Link>
      </div>
    </motion.div>
  );
}
