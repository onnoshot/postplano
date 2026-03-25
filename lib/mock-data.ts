export type Platform = "Instagram" | "TikTok" | "YouTube" | "Pinterest" | "All";

// ── Platform Growth (for multi-line chart on dashboard) ──
export interface PlatformGrowthPoint {
  date: string;
  instagram: number;
  tiktok: number;
  youtube: number;
  pinterest: number;
}

export const mockPlatformGrowthData: PlatformGrowthPoint[] = [
  { date: "Day 1", instagram: 4000, tiktok: 2400, youtube: 2400, pinterest: 1000 },
  { date: "Day 5", instagram: 4200, tiktok: 3400, youtube: 2500, pinterest: 1100 },
  { date: "Day 10", instagram: 4500, tiktok: 4800, youtube: 2600, pinterest: 1300 },
  { date: "Day 15", instagram: 4800, tiktok: 6200, youtube: 2800, pinterest: 1500 },
  { date: "Day 20", instagram: 5100, tiktok: 7900, youtube: 3100, pinterest: 1800 },
  { date: "Day 25", instagram: 5600, tiktok: 9800, youtube: 3400, pinterest: 1950 },
  { date: "Day 30", instagram: 6200, tiktok: 12000, youtube: 3800, pinterest: 2200 },
];

export interface MetricDataPoint {
  date: string;
  followers: number;
  reach: number;
  impressions: number;
  engagement: number;
}

export const mockGrowthData: MetricDataPoint[] = [
  { date: "1 Mar", followers: 240000, reach: 1200000, impressions: 3400000, engagement: 4.2 },
  { date: "8 Mar", followers: 242000, reach: 1280000, impressions: 3600000, engagement: 4.5 },
  { date: "15 Mar", followers: 245000, reach: 1350000, impressions: 4100000, engagement: 5.1 },
  { date: "22 Mar", followers: 251000, reach: 1450000, impressions: 4800000, engagement: 5.8 },
  { date: "29 Mar", followers: 260000, reach: 1620000, impressions: 5200000, engagement: 6.8 },
];

// ── NEW: Comparison Data for Analytics AreaCharts ──
export interface ComparisonPoint {
  date: string;
  current: number;
  previous: number;
}

export const generateComparisonData = (baseValue: number, fluctuation: number): ComparisonPoint[] => {
  return Array.from({ length: 30 }).map((_, i) => ({
    date: `Day ${i + 1}`,
    current: Math.round(baseValue + baseValue * (i * 0.05) + Math.random() * fluctuation),
    previous: Math.round(baseValue * 0.8 + baseValue * 0.8 * (i * 0.04) + Math.random() * fluctuation),
  }));
};

export const analyticsComparisonData = {
  followers: generateComparisonData(10000, 500),
  reach: generateComparisonData(50000, 4000),
  impressions: generateComparisonData(120000, 10000),
  engagement: generateComparisonData(5.5, 1.2), // Percentages (scaled for mock visuals)
};


// ── NEW: Engagement Type Breakdown (Radar) ──
export interface RadarDataPoint {
  subject: string;
  A: number;
  B?: number;
  fullMark: number;
}

export const mockRadarData: Record<string, RadarDataPoint[]> = {
  all: [
    { subject: "Reels", A: 120, fullMark: 150 },
    { subject: "Posts", A: 98, fullMark: 150 },
    { subject: "Stories", A: 86, fullMark: 150 },
    { subject: "Videos", A: 99, fullMark: 150 },
  ],
  instagram: [
    { subject: "Reels", A: 140, fullMark: 150 },
    { subject: "Posts", A: 110, fullMark: 150 },
    { subject: "Stories", A: 130, fullMark: 150 },
    { subject: "Videos", A: 40, fullMark: 150 },
  ],
  tiktok: [
    { subject: "Reels", A: 0, fullMark: 150 },
    { subject: "Posts", A: 20, fullMark: 150 },
    { subject: "Stories", A: 45, fullMark: 150 },
    { subject: "Videos", A: 145, fullMark: 150 },
  ],
};


// ── NEW: GitHub Style Heatmap Data ──
export interface HeatmapDay {
  date: string;
  count: number;
}

export const generateHeatmapData = (): HeatmapDay[] => {
  const data: HeatmapDay[] = [];
  const start = new Date("2025-01-01"); // Assume trailing 365 days
  for (let i = 0; i < 365; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    // Randomize post count weighted towards 0 and 1
    const rand = Math.random();
    let count = 0;
    if (rand > 0.95) count = 4;
    else if (rand > 0.85) count = 3;
    else if (rand > 0.6) count = 2;
    else if (rand > 0.4) count = 1;

    data.push({
        date: d.toISOString().split("T")[0],
        count
    });
  }
  return data;
};

export const mockHeatmapData = generateHeatmapData();


// ── Post Analytics ──
export interface PostAnalytics {
  id: string;
  title: string;
  platform: Platform;
  engagementRate: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;    // Added logic for rich post grid
  postedAt: string;
  thumbnailUrl?: string;
  reachOffset?: number; // Used for "By Reach" sorting sorting simulation
}

export const mockRecentPosts: PostAnalytics[] = [
  { id: "p1", title: "Koleksiyon Lansmanı", platform: "Instagram", engagementRate: 8.4, likes: 1240, comments: 45, shares: 12, saves: 104, postedAt: "2 saat önce", reachOffset: 45000 },
  { id: "p2", title: "Kamera Arkası", platform: "YouTube", engagementRate: 6.2, likes: 3400, comments: 120, shares: 450, saves: 200, postedAt: "1 gün önce", reachOffset: 80000 },
  { id: "p3", title: "Yaz Trendleri", platform: "TikTok", engagementRate: 14.1, likes: 8900, comments: 345, shares: 1200, saves: 3100, postedAt: "2 gün önce", reachOffset: 120000 },
  { id: "p4", title: "Dekorasyon Fikirleri", platform: "Pinterest", engagementRate: 4.8, likes: 560, comments: 22, shares: 89, saves: 430, postedAt: "3 gün önce", reachOffset: 12000 },
  { id: "p5", title: "Soru Cevap Etkinliği", platform: "Instagram", engagementRate: 7.9, likes: 980, comments: 210, shares: 34, saves: 89, postedAt: "4 gün önce", reachOffset: 25000 },
  { id: "p6", title: "Stüdyo Turu", platform: "YouTube", engagementRate: 9.1, likes: 4500, comments: 320, shares: 890, saves: 410, postedAt: "5 gün önce", reachOffset: 95000 },
  { id: "p7", title: "Yeni Ürün Tanıtımı", platform: "TikTok", engagementRate: 11.2, likes: 7200, comments: 410, shares: 2100, saves: 1800, postedAt: "6 gün önce", reachOffset: 150000 },
  { id: "p8", title: "Müşteri Yorumları", platform: "Instagram", engagementRate: 5.4, likes: 850, comments: 34, shares: 8, saves: 12, postedAt: "1 hafta önce", reachOffset: 18000 },
];

export interface Account {
  id: string;
  name: string;
  platform: Platform;
  username: string;
  followers: number;
  status: "Connected" | "Error" | "Disconnected";
  lastSynced: string;
  healthDays: number;     // Days since last sync
  tokenValid: boolean;
  dataFreshness: number;  // 0-100 score
  coveragePercent: number;// What % of last 30 days has analytics data
}

export const mockAccounts: Account[] = [
  { id: "1", name: "PostPlano Resmi", platform: "Instagram", username: "@postplano_tr", followers: 124000, status: "Connected", lastSynced: "10 dakika önce", healthDays: 0, tokenValid: true, dataFreshness: 98, coveragePercent: 100 },
  { id: "2", name: "PostPlano Eğitim", platform: "YouTube", username: "PostPlano TR", followers: 89000, status: "Connected", lastSynced: "2 saat önce", healthDays: 0, tokenValid: true, dataFreshness: 92, coveragePercent: 85 },
  { id: "3", name: "Trendler & Analitik", platform: "TikTok", username: "@postplano", followers: 32000, status: "Error", lastSynced: "3 gün önce", healthDays: 3, tokenValid: false, dataFreshness: 45, coveragePercent: 60 },
  { id: "4", name: "Dekorasyon Fikirleri", platform: "Pinterest", username: "postplano_pin", followers: 2200, status: "Connected", lastSynced: "1 gün önce", healthDays: 1, tokenValid: true, dataFreshness: 80, coveragePercent: 95 },
];

export interface PieSlice {
  name: string;
  value: number;
  color: string;
}

export const mockPieData: PieSlice[] = [
  { name: "Instagram", value: 124000, color: "#E1306C" },
  { name: "TikTok", value: 32000, color: "#00f2fe" },
  { name: "YouTube", value: 89000, color: "#FF0000" },
  { name: "Pinterest", value: 2200, color: "#E60023" },
];

export interface DashboardStat {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  noArrow?: boolean;
}

export const mockDashboardStats: DashboardStat[] = [
  { label: "Toplam Takipçi", value: "247.2K", change: "+12.5%", positive: true },
  { label: "Toplam Erişim (7 Gün)", value: "1.62M", change: "+8.1%", positive: true },
  { label: "Ort. Etkileşim Oranı", value: "6.8%", change: "-0.4%", positive: false },
  { label: "Bağlı Hesaplar", value: "3", change: "Tümü aktif", positive: true, noArrow: true },
];
