"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, ArrowDownRight, Users, Eye, MousePointerClick, LayoutList } from "lucide-react";
import { mockPlatformGrowthData, mockRecentPosts } from "@/lib/mock-data";
import { Skeleton } from "@/components/ui/skeleton";

// Dynamically import Recharts to prevent huge server payloads
const ResponsiveContainer = dynamic(() => import("recharts").then(m => m.ResponsiveContainer), { ssr: false, loading: () => <Skeleton className="w-full h-full" /> });
const LineChart = dynamic(() => import("recharts").then(m => m.LineChart), { ssr: false });
const Line = dynamic(() => import("recharts").then(m => m.Line), { ssr: false });
const PieChart = dynamic(() => import("recharts").then(m => m.PieChart), { ssr: false });
const Pie = dynamic(() => import("recharts").then(m => m.Pie), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then(m => m.Tooltip), { ssr: false });
const Cell = dynamic(() => import("recharts").then(m => m.Cell), { ssr: false });
const Legend = dynamic(() => import("recharts").then(m => m.Legend), { ssr: false });
const XAxis = dynamic(() => import("recharts").then(m => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import("recharts").then(m => m.YAxis), { ssr: false });
const CartesianGrid = dynamic(() => import("recharts").then(m => m.CartesianGrid), { ssr: false });

const pieData = [
  { name: "Instagram", value: 6200, color: "#E1306C" },
  { name: "TikTok", value: 12000, color: "#00f2fe" },
  { name: "YouTube", value: 3800, color: "#FF0000" },
  { name: "Pinterest", value: 2200, color: "#E60023" },
];

export default function DashboardOverview() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Genel Bakış</h1>
          <p className="text-muted-foreground mt-1">Tüm hesaplarınızın birleşik performansı.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Toplam Takipçi", value: "24.2K", icon: Users, change: "+12.5%", positive: true },
          { label: "Toplam Erişim (7 Gün)", value: "1.2M", icon: Eye, change: "+8.1%", positive: true },
          { label: "Ort. Etkileşim Oranı", value: "6.8%", icon: MousePointerClick, change: "-0.4%", positive: false },
          { label: "Bağlı Hesaplar", value: "4", icon: LayoutList, change: "Tümü stabil", positive: true, noArrow: true },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl border p-6 flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
              <stat.icon className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="mt-4 flex flex-col gap-1">
              <span className="text-3xl font-bold">{stat.value}</span>
              <span className={`flex items-center text-xs font-medium ${stat.positive ? 'text-secondary' : 'text-muted-foreground'}`}>
                {stat.noArrow ? null : stat.positive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1 text-destructive" />}
                <span className={!stat.positive && !stat.noArrow ? 'text-destructive' : ''}>{stat.change}</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border shadow-sm p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-lg">Takipçi Büyümesi (Son 30 Gün)</h3>
            <p className="text-sm text-muted-foreground">Platform bazlı büyümenin zaman çizelgesi.</p>
          </div>
          <div className="h-[350px] w-full">
            {isMounted && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockPlatformGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tickMargin={10} fontSize={12} stroke="hsl(var(--muted-foreground))" />
                  <YAxis axisLine={false} tickLine={false} tickMargin={10} fontSize={12} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
                  <Legend iconType="circle" />
                  <Line type="monotone" dataKey="instagram" name="Instagram" stroke="#E1306C" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="tiktok" name="TikTok" stroke="#00f2fe" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="youtube" name="YouTube" stroke="#FF0000" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="pinterest" name="Pinterest" stroke="#E60023" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-lg">Platform Dağılımı</h3>
            <p className="text-sm text-muted-foreground">Kitle dağılımınız.</p>
          </div>
          <div className="h-[300px] w-full flex items-center justify-center pt-8">
            {isMounted && (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
                  <Legend iconType="circle" layout="horizontal" verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="p-6 border-b">
          <h3 className="font-semibold text-lg">En İyi Performans Gösteren Gönderiler</h3>
          <p className="text-sm text-muted-foreground">Etkileşim oranına göre son gönderiler.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-6 py-4 font-medium">Gönderi</th>
                <th className="px-6 py-4 font-medium">Platform</th>
                <th className="px-6 py-4 font-medium text-right">Beğeni</th>
                <th className="px-6 py-4 font-medium text-right">Etkileşim</th>
                <th className="px-6 py-4 font-medium text-right">Tarih</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {mockRecentPosts.map((post) => (
                <tr key={post.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium">{post.title}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                      {post.platform}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right" suppressHydrationWarning>{post.likes.toLocaleString("tr-TR")}</td>
                  <td className="px-6 py-4 text-right font-semibold text-secondary">{post.engagementRate}%</td>
                  <td className="px-6 py-4 text-right text-muted-foreground">{post.postedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
