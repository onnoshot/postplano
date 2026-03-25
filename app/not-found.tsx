import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <header className="px-6 border-b h-16 flex items-center bg-white sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <span>PostPlano</span>
        </Link>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center p-8">
        <EmptyState 
          title="Süper Uzayda Kaybolduk!"
          description="Aradığınız 404 sayfasını bulamadık. Bu bağlantı kopmuş olabilir ya da hiçbir zaman var olmamış olabilir."
          actionText="Dashboard'a Dön"
        />
        
        {/* We recreate the button wrapper since EmptyState button doesn't take 'href' */}
        <div className="mt-[-20px] mb-8 relative z-10 w-full max-w-sm px-6 mx-auto flex items-center justify-center">
            <Link 
              href="/dashboard"
              className="bg-primary w-full max-w-[200px] text-center text-primary-foreground font-medium px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors shadow-sm"
            >
              Dashboard&apos;a Dön
            </Link>
        </div>
      </main>
    </div>
  );
}
