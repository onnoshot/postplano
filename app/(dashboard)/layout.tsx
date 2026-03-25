import { Sidebar } from "@/components/sidebar";
import { MobileSidebar } from "@/components/mobile-sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-muted/10 selection:bg-primary/20">
      <Sidebar />
      <main className="flex-1 flex flex-col h-full overflow-hidden relative overflow-y-auto">
        <MobileSidebar />
        {children}
      </main>
    </div>
  );
}
