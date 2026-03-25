"use client";

import { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { 
  Camera, Video, MonitorPlay, MessageCircle, Heart, MessageSquare, 
  Share2, Bookmark, ExternalLink, ArrowUpRight, ArrowDownRight
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

// Explicit Dynamic Loading boundaries for intense Recharts client bundles
const ResponsiveContainer = dynamic(() => import("recharts").then(m => m.ResponsiveContainer), { ssr: false, loading: () => <Skeleton className="w-full h-full" /> });
const AreaChart = dynamic(() => import("recharts").then(m => m.AreaChart), { ssr: false });
const Area = dynamic(() => import("recharts").then(m => m.Area), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then(m => m.Tooltip), { ssr: false });
const XAxis = dynamic(() => import("recharts").then(m => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import("recharts").then(m => m.YAxis), { ssr: false });
const CartesianGrid = dynamic(() => import("recharts").then(m => m.CartesianGrid), { ssr: false });
const RadarChart = dynamic(() => import("recharts").then(m => m.RadarChart), { ssr: false });
const PolarGrid = dynamic(() => import("recharts").then(m => m.PolarGrid), { ssr: false });
const PolarAngleAxis = dynamic(() => import("recharts").then(m => m.PolarAngleAxis), { ssr: false });
const Radar = dynamic(() => import("recharts").then(m => m.Radar), { ssr: false });
const ReferenceDot = dynamic(() => import("recharts").then(m => m.ReferenceDot), { ssr: false });
const PolarRadiusAxis = dynamic(() => import("recharts").then(m => m.PolarRadiusAxis), { ssr: false });

import {
  analyticsComparisonData, mockRadarData, mockHeatmapData, mockRecentPosts, type Platform
} from "@/lib/mock-data";

type DatePreset = "7d" | "30d" | "3m" | "1y";
type SortOption = "likes" | "comments" | "reach";

export default function AnalyticsPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [dateRange, setDateRange] = useState<DatePreset>("30d");
  const [compareMode, setCompareMode] = useState(false);
  const [activeTab, setActiveTab] = useState<Platform>("All");
  const [sortBy, setSortBy] = useState<SortOption>("likes");

  useEffect(() => setIsMounted(true), []);

  const sortedPosts = useMemo(() => {
    return [...mockRecentPosts].sort((a, b) => {
      if (sortBy === "likes") return b.likes - a.likes;
      if (sortBy === "comments") return b.comments - a.comments;
      if (sortBy === "reach") return (b.reachOffset || 0) - (a.reachOffset || 0);
      return 0;
    });
  }, [sortBy]);

  const tabs: { id: Platform; label: string; icon?: React.ElementType; count: string }[] = [
    { id: "All", label: "Tümü", count: "247K" },
    { id: "Instagram", label: "Instagram", icon: Camera, count: "124K" },
    { id: "TikTok", label: "TikTok", icon: MonitorPlay, count: "32K" },
    { id: "YouTube", label: "YouTube", icon: Video, count: "89K" },
    { id: "Pinterest", label: "Pinterest", icon: MessageCircle, count: "2.2K" },
  ];

  const presets: { id: DatePreset; label: string }[] = [
    { id: "7d", label: "Son 7 Gün" },
    { id: "30d", label: "Son 30 Gün" },
    { id: "3m", label: "Son 3 Ay" },
    { id: "1y", label: "Bu Yıl" },
  ];

  // Helper values for chart colors
  const primaryColor = "hsl(var(--primary))";
  const mutedForeground = "hsl(var(--muted-foreground))";

  const getMinMax = (data: Array<{ date: string; current: number; previous: number }>, key: "current") => {
    if (!data.length) return { min: 0, max: 0, minDate: "", maxDate: "" };
    let min = data[0][key];
    let max = data[0][key];
    let minDate = data[0].date;
    let maxDate = data[0].date;
    
    data.forEach((d) => {
      if (d[key] < min) { min = d[key]; minDate = d.date; }
      if (d[key] > max) { max = d[key]; maxDate = d.date; }
    });
    return { min, max, minDate, maxDate };
  };

  return (
    <div className="p-4 md:p-8 space-y-10 animate-in fade-in duration-700 min-h-screen">
      {/* HEADER SECTION */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Gelişmiş Analitik</h1>
          <p className="text-muted-foreground mt-1">Platform bazlı performans kıyaslamaları ve tahminler.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white p-2 rounded-xl border shadow-sm">
          <div className="flex bg-muted p-1 rounded-lg">
            {presets.map((preset) => (
              <button 
                key={preset.id}
                onClick={() => setDateRange(preset.id)}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-md transition-colors z-10 ${
                  dateRange === preset.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {dateRange === preset.id && (
                  <motion.div 
                    layoutId="rangeBubble"
                    className="absolute inset-0 bg-white rounded-md shadow-sm -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {preset.label}
              </button>
            ))}
          </div>
          
          <div className="h-6 w-px bg-border hidden sm:block" />
          
          <div className="flex items-center gap-3 px-2">
            <span className="text-sm font-medium text-muted-foreground">Hedefle Kıyasla</span>
            <button 
              onClick={() => setCompareMode(!compareMode)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${compareMode ? 'bg-primary' : 'bg-muted-foreground/30'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${compareMode ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* PLATFORM TABS */}
      <div className="relative border-b overflow-x-auto no-scrollbar pt-2">
        <div className="flex space-x-6">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`group relative px-2 py-4 text-sm font-medium flex items-center transition-colors whitespace-nowrap ${
                  isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.icon && <tab.icon className={`w-4 h-4 mr-2 ${isActive ? 'text-primary' : ''}`} />}
                {tab.label}
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-semibold ${isActive ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                  {tab.count}
                </span>

                {isActive && (
                  <motion.div
                    layoutId="tabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* METRICS GRID (AREA CHARTS) */}
      <motion.div 
        key={activeTab + (compareMode ? "comp" : "nocomp")}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {[
          { title: "Takipçi Gelişimi", key: "followers", data: analyticsComparisonData.followers, color: "var(--primary)", hex: "#2563EB", change: "+4.2%" },
          { title: "Erişim (Reach)", key: "reach", data: analyticsComparisonData.reach, color: "#10b981", hex: "#10b981", change: "+12.1%" },
          { title: "Gösterim (Impressions)", key: "impressions", data: analyticsComparisonData.impressions, color: "#8b5cf6", hex: "#8b5cf6", change: "+8.4%" },
          { title: "Etkileşim Oranı (%)", key: "engagement", data: analyticsComparisonData.engagement, color: "#f59e0b", hex: "#f59e0b", change: "-1.2%", neg: true },
        ].map((metric, i) => {
          const { min, max, minDate, maxDate } = getMinMax(metric.data, "current");
          return (
            <div key={i} className="bg-white rounded-xl border p-6 shadow-sm overflow-hidden relative group">
              <div className="flex items-center justify-between mb-8 relative z-10">
                <h3 className="font-semibold text-lg text-foreground">{metric.title}</h3>
                <div className={`flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${metric.neg ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'}`}>
                  {metric.neg ? <ArrowDownRight className="w-3 h-3 mr-1" /> : <ArrowUpRight className="w-3 h-3 mr-1" />}
                  {metric.change}
                </div>
              </div>

              <div className="h-[220px] w-full -ml-4">
                {isMounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={metric.data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                      <defs>
                        <linearGradient id={`gradient-${metric.key}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={metric.hex} stopOpacity={0.2} />
                          <stop offset="95%" stopColor={metric.hex} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={false} />
                      <YAxis axisLine={false} tickLine={false} tickMargin={10} fontSize={10} stroke={mutedForeground} />
                      <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                      
                      {compareMode && (
                        <Area 
                          type="monotone" 
                          dataKey="previous" 
                          stroke={mutedForeground} 
                          strokeWidth={2} 
                          strokeDasharray="5 5" 
                          fill="transparent" 
                          isAnimationActive={true}
                        />
                      )}
                      
                      <Area 
                        type="monotone" 
                        dataKey="current" 
                        stroke={metric.hex} 
                        strokeWidth={3} 
                        fill={`url(#gradient-${metric.key})`} 
                        isAnimationActive={true}
                        animationDuration={1500}
                        activeDot={{ r: 6, strokeWidth: 0 }}
                      />
                      
                      <ReferenceDot x={minDate} y={min} r={4} fill={metric.hex} stroke="white" strokeWidth={2} />
                      <ReferenceDot x={maxDate} y={max} r={4} fill={metric.hex} stroke="white" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          );
        })}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ENGAGEMENT RADAR */}
        <div className="bg-white rounded-xl border shadow-sm p-6 lg:col-span-1">
          <div className="mb-6">
            <h3 className="font-semibold text-lg text-foreground">İçerik Etkileşim Dağılımı</h3>
            <p className="text-sm text-muted-foreground mt-1">Hangi formatların çalıştığını görün.</p>
          </div>
          <div className="h-[280px] w-full">
            {isMounted && (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart outerRadius="70%" data={mockRadarData[activeTab.toLowerCase()] || mockRadarData.all}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: mutedForeground, fontSize: 12, fontWeight: 500 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                  <Radar 
                    name={activeTab} 
                    dataKey="A" 
                    stroke={primaryColor} 
                    fill={primaryColor} 
                    fillOpacity={0.3} 
                    isAnimationActive={true} 
                    animationDuration={1500}
                  />
                  <Tooltip wrapperStyle={{ outline: "none" }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                </RadarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* BEST POSTS GRID */}
        <div className="bg-white rounded-xl border shadow-sm p-6 lg:col-span-2 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-semibold text-lg text-foreground">En Çok Etkileşim Alanlar</h3>
              <p className="text-sm text-muted-foreground mt-1">Mevcut periyottaki zirvedeki gönderiler.</p>
            </div>
            <div className="flex bg-muted p-1 rounded-lg">
              {(["likes", "comments", "reach"] as SortOption[]).map((sortType) => (
                <button 
                  key={sortType}
                  onClick={() => setSortBy(sortType)}
                  className={`relative px-3 py-1.5 text-xs font-semibold rounded-md transition-colors z-10 ${
                    sortBy === sortType ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {sortBy === sortType && (
                    <motion.div 
                      layoutId="sortBubble"
                      className="absolute inset-0 bg-white rounded-md shadow-sm -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {sortType === "likes" ? "Beğeni" : sortType === "comments" ? "Yorum" : "Erişim"}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-4 overflow-y-auto pr-2 flex-1 content-start">
            {sortedPosts.slice(0, 4).map((post) => (
              <motion.div 
                layout 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                key={post.id} 
                className="group relative flex border rounded-xl overflow-hidden hover:shadow-md transition-shadow bg-background"
              >
                {/* Thumbnail */}
                <div className="w-24 shrink-0 bg-gradient-to-br from-muted/80 to-muted/40 relative">
                  <div className="absolute top-2 left-2 bg-white/90 p-1 rounded-md shadow-sm">
                    {post.platform === "Instagram" && <Camera className="w-3 h-3 text-pink-600" />}
                    {post.platform === "YouTube" && <Video className="w-3 h-3 text-red-600" />}
                    {post.platform === "TikTok" && <MonitorPlay className="w-3 h-3 text-cyan-500" />}
                    {post.platform === "Pinterest" && <MessageCircle className="w-3 h-3 text-red-500" />}
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                    <ExternalLink className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Details */}
                <div className="p-3 w-full flex flex-col justify-between">
                  <div>
                    <p className="font-semibold text-sm line-clamp-1">{post.title}</p>
                    <p className="text-[10px] text-muted-foreground">{post.postedAt}</p>
                  </div>
                  <div className="flex items-center justify-between mt-3 text-muted-foreground">
                    <div className={`flex items-center gap-1 ${sortBy === "likes" ? 'text-primary' : ''}`}>
                      <Heart className="w-3 h-3"/> <span className="text-[10px] font-medium">{post.likes.toLocaleString("tr-TR")}</span>
                    </div>
                    <div className={`flex items-center gap-1 ${sortBy === "comments" ? 'text-primary' : ''}`}>
                      <MessageSquare className="w-3 h-3"/> <span className="text-[10px] font-medium">{post.comments}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Share2 className="w-3 h-3"/> <span className="text-[10px] font-medium">{post.shares}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bookmark className="w-3 h-3"/> <span className="text-[10px] font-medium">{post.saves}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* HEATMAP SECTION */}
      <div className="bg-white rounded-xl border shadow-sm p-6 overflow-hidden">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg text-foreground">Aktivite Haritası</h3>
            <p className="text-sm text-muted-foreground mt-1">Son 1 yıl içindeki paylaşım sıklığınız.</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
            <span>Daha Az</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-sm bg-muted" />
              <div className="w-3 h-3 rounded-sm bg-blue-200" />
              <div className="w-3 h-3 rounded-sm bg-blue-400" />
              <div className="w-3 h-3 rounded-sm bg-primary" />
            </div>
            <span>Daha Fazla</span>
          </div>
        </div>

        <div className="overflow-x-auto pb-4 no-scrollbar">
          <div className="inline-flex flex-col gap-1 min-w-max">
            {/* Days setup trick: 7 rows high, mapped col by col */}
            <div className="flex gap-1" style={{ width: "max-content" }}>
              {/* Day Labels - just a crude fixed array for visual fidelity */}
              <div className="grid grid-rows-7 gap-1 pr-2 text-[10px] text-muted-foreground font-medium w-6 text-right">
                <span className="leading-3 mt-[3px]"></span>
                <span className="leading-3 mt-[3px]">Pzt</span>
                <span className="leading-3 mt-[3px]"></span>
                <span className="leading-3 mt-[3px]">Çrş</span>
                <span className="leading-3 mt-[3px]"></span>
                <span className="leading-3 mt-[3px]">Cum</span>
                <span className="leading-3 mt-[3px]"></span>
              </div>
              
              {/* The Matrix */}
              <div className="grid grid-rows-7 grid-flow-col gap-[3px]">
                {mockHeatmapData.map((day) => {
                  let bgColor = "bg-muted/50";
                  if (day.count === 1) bgColor = "bg-blue-200";
                  if (day.count === 2) bgColor = "bg-blue-400";
                  if (day.count >= 3) bgColor = "bg-primary";

                  return (
                    <div 
                      key={day.date} 
                      className={`w-[11px] h-[11px] rounded-[2px] ${bgColor} transition-colors cursor-pointer group relative`}
                    >
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-[10px] rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                        {day.count} gönderi <span className="opacity-70 mx-1">•</span> {day.date}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
