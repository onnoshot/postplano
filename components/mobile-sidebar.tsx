"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Sidebar } from "./sidebar";

export function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close the sidebar when the route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <header className="md:hidden flex h-16 items-center border-b bg-white px-6 shrink-0 shadow-sm z-30 sticky top-0 justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg leading-none mt-[-2px]">P</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">PostPlano</span>
        </div>
        
        <button 
          onClick={() => setIsOpen(true)}
          className="p-2 -mr-2 rounded-md hover:bg-muted text-foreground transition-colors"
          aria-label="Menüyü aç"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[280px] bg-white z-50 md:hidden flex flex-col border-r shadow-xl overflow-y-auto"
            >
              <div className="absolute top-4 right-4 z-50">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-md hover:bg-muted text-muted-foreground transition-colors"
                  aria-label="Menüyü kapat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-1 w-full pointer-events-auto h-full">
                {/* We render the existing Sidebar natively but force it into expanded mode utilizing its internal constraints */}
                <Sidebar forceExpand={true} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
