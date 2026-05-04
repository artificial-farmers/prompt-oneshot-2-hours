export type RevenueByDay = { date: string; revenue: number; orders: number };
export type RevenueByMonth = { month: string; revenue: number };
export type TopProduct = { productId: string; name: string; sold: number; revenue: number };
export type BranchPerformance = {
  branchId: string;
  name: string;
  revenue: number;
  orders: number;
};

export const revenueByDay: RevenueByDay[] = [
  { date: '2026-04-21', revenue: 12500000, orders: 45 },
  { date: '2026-04-22', revenue: 15200000, orders: 58 },
  { date: '2026-04-23', revenue: 11800000, orders: 41 },
  { date: '2026-04-24', revenue: 16400000, orders: 62 },
  { date: '2026-04-25', revenue: 18900000, orders: 71 },
  { date: '2026-04-26', revenue: 14300000, orders: 53 },
  { date: '2026-04-27', revenue: 13700000, orders: 49 },
  { date: '2026-04-28', revenue: 17600000, orders: 67 },
  { date: '2026-04-29', revenue: 15100000, orders: 56 },
  { date: '2026-04-30', revenue: 19200000, orders: 74 },
  { date: '2026-05-01', revenue: 11400000, orders: 39 },
  { date: '2026-05-02', revenue: 13900000, orders: 52 },
  { date: '2026-05-03', revenue: 16800000, orders: 63 },
  { date: '2026-05-04', revenue: 12450000, orders: 47 },
];

export const revenueByMonth: RevenueByMonth[] = [
  { month: '01/2026', revenue: 285000000 },
  { month: '02/2026', revenue: 312000000 },
  { month: '03/2026', revenue: 298000000 },
  { month: '04/2026', revenue: 365000000 },
  { month: '05/2026', revenue: 145000000 },
];

export const topProducts: TopProduct[] = [
  { productId: 'P003', name: 'Vitamin C 1000mg', sold: 312, revenue: 99840000 },
  { productId: 'P001', name: 'Paracetamol 500mg', sold: 528, revenue: 13200000 },
  { productId: 'P007', name: 'Vitamin D3 K2 5000IU', sold: 198, revenue: 89100000 },
  { productId: 'P004', name: 'Smecta 3g', sold: 145, revenue: 13775000 },
  { productId: 'P011', name: 'Kẽm Zincplus', sold: 132, revenue: 16500000 },
];

export const branchPerformance: BranchPerformance[] = [
  { branchId: 'B001', name: 'PharmacyOnline Q1', revenue: 95000000, orders: 380 },
  { branchId: 'B002', name: 'PharmacyOnline Q3', revenue: 78000000, orders: 305 },
  { branchId: 'B003', name: 'PharmacyOnline Tân Bình', revenue: 65000000, orders: 250 },
  { branchId: 'B007', name: 'PharmacyOnline Hoàn Kiếm', revenue: 72000000, orders: 280 },
  { branchId: 'B009', name: 'PharmacyOnline Cầu Giấy', revenue: 58000000, orders: 225 },
  { branchId: 'B013', name: 'PharmacyOnline Hải Châu', revenue: 49000000, orders: 195 },
];

export const dashboardKPIs = {
  todayRevenue: 12450000,
  todayOrders: 47,
  pendingOrders: 8,
  pendingPrescriptions: 4,
  lowStockItems: 6,
  expiringItems: 3,
};
