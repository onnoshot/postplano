import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ToastProvider } from '@/components/ui/toast-provider'
import { ClientMotionConfig } from '@/components/ui/client-motion-config'

const inter = Inter({ subsets: ["latin"], variable: '--font-sans' });

export const metadata: Metadata = {
  title: "PostPlano - Social Media Analytics & Management",
  description: "Tüm sosyal medyanı tek ekranda yönet",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className={`${inter.variable} font-sans bg-background text-foreground antialiased`}>
        <ClientMotionConfig>
          <ToastProvider>
            {children}
          </ToastProvider>
        </ClientMotionConfig>
      </body>
    </html>
  );
}
