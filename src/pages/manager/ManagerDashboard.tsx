import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';
import { TrendingUp, ArrowRight, Wallet, ShoppingBag, FileCheck, UserPlus, AlertTriangle } from 'lucide-react';
import { Card, Pill, Select } from '../../components/primitives';
import {
  currentUser,
  dashboardKPIs,
  revenueByDay,
  topProducts,
  branchPerformance,
} from '../../data';
import { formatVND } from '../../lib/format';

const tooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid #e4e6e0',
  borderRadius: '20px',
  padding: '12px 16px',
  fontFamily: "'Be Vietnam Pro', sans-serif",
  fontSize: '13px',
  boxShadow: '0 4px 30px rgba(14, 26, 20, 0.04)',
};

export default function ManagerDashboard() {
  const user = currentUser.manager;
  const firstName = user.name.split(' ').slice(-1)[0];
  const maxBranchRev = Math.max(...branchPerformance.map((b) => b.revenue));

  return (
    <>
      <header className="mb-10">
        <p className="text-eyebrow uppercase text-sage mb-3">Tổng quan</p>
        <h2 className="font-serif text-h3-lg text-ink">
          Chào <i className="text-sage">anh {firstName}.</i>
        </h2>
        <p className="text-lead text-ink-soft mt-3">
          Doanh thu hôm nay {formatVND(dashboardKPIs.todayRevenue)} — tăng 8% so với hôm qua
        </p>

        <div className="grid grid-cols-2 gap-4 mt-8 max-w-xl">
          <Select
            id="range"
            options={[
              { value: 'today', label: 'Hôm nay' },
              { value: '7d', label: '7 ngày qua' },
              { value: '30d', label: '30 ngày qua' },
              { value: 'custom', label: 'Tùy chọn' },
            ]}
          />
          <Select
            id="branch"
            options={[
              { value: 'all', label: 'Tất cả chi nhánh' },
              { value: 'B001', label: 'PharmacyOnline Q1' },
              { value: 'B002', label: 'PharmacyOnline Q3' },
            ]}
          />
        </div>
      </header>

      {/* KPIs */}
      <section className="grid grid-cols-4 gap-4 mb-12">
        <Card hoverable={false} className="!min-h-0" icon={<Wallet size={20} />}>
          <p className="text-caption text-ink-soft">Doanh thu hôm nay</p>
          <p className="font-serif text-h3-lg text-ink mt-2">{formatVND(dashboardKPIs.todayRevenue)}</p>
          <p className="text-caption text-sage mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> 8% so với hôm qua
          </p>
          <div className="h-12 mt-3 -mx-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueByDay.slice(-7)}>
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2d5a3d"
                  strokeWidth={1.5}
                  fill="#d8e4dc"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card hoverable={false} className="!min-h-0" icon={<ShoppingBag size={20} />}>
          <p className="text-caption text-ink-soft">Đơn hàng</p>
          <p className="font-serif text-stat text-ink mt-2">{dashboardKPIs.todayOrders}</p>
          <p className="text-caption text-sage mt-2">↑ 5 đơn so với hôm qua</p>
        </Card>
        <Card hoverable={false} className="!min-h-0" icon={<FileCheck size={20} />}>
          <p className="text-caption text-ink-soft">Đơn kê đơn duyệt</p>
          <p className="font-serif text-stat text-ink mt-2">12 / 16</p>
          <p className="text-caption text-ink-soft mt-2">75% tỷ lệ duyệt</p>
        </Card>
        <Card hoverable={false} className="!min-h-0" icon={<UserPlus size={20} />}>
          <p className="text-caption text-ink-soft">Khách hàng mới</p>
          <p className="font-serif text-stat text-ink mt-2">8</p>
          <p className="text-caption text-sage mt-2">↑ 2 so với hôm qua</p>
        </Card>
      </section>

      {/* Revenue chart */}
      <Card hoverable={false} className="mb-12">
        <h3 className="text-h3 text-ink mb-2">Doanh thu 14 ngày gần nhất</h3>
        <p className="text-caption text-ink-soft mb-6">21/04 → 04/05/2026</p>
        <div className="h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueByDay} margin={{ top: 12, right: 24, bottom: 12, left: 24 }}>
              <defs>
                <linearGradient id="sageGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2d5a3d" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#2d5a3d" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#e4e6e0" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="date"
                stroke="#5a6862"
                tickFormatter={(d: string) => d.slice(5)}
                fontSize={12}
              />
              <YAxis
                stroke="#5a6862"
                tickFormatter={(v: number) => `${v / 1_000_000}M`}
                fontSize={12}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v: number) => [formatVND(v), 'Doanh thu']}
                labelFormatter={(l: string) => `Ngày ${l}`}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#2d5a3d"
                strokeWidth={2}
                fill="url(#sageGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <section className="grid grid-cols-[3fr_2fr] gap-6 mb-12">
        <Card hoverable={false}>
          <h3 className="text-h3 text-ink mb-6">Top 5 sản phẩm bán chạy</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProducts} layout="vertical" margin={{ left: 80 }}>
                <CartesianGrid stroke="#e4e6e0" horizontal={false} />
                <XAxis type="number" stroke="#5a6862" fontSize={12} />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#5a6862"
                  fontSize={11}
                  width={140}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v: number) => [`${v} sản phẩm`, 'Đã bán']}
                />
                <Bar dataKey="sold" fill="#2d5a3d" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card hoverable={false}>
          <h3 className="text-h3 text-ink mb-6">Top chi nhánh</h3>
          <div className="space-y-4">
            {branchPerformance.map((b) => (
              <div key={b.branchId}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-body text-ink truncate">{b.name}</p>
                  <p className="text-caption text-ink-soft whitespace-nowrap ml-3">
                    {formatVND(b.revenue)}
                  </p>
                </div>
                <div className="h-2 bg-line rounded-pill overflow-hidden">
                  <div
                    className="h-full bg-sage rounded-pill"
                    style={{ width: `${(b.revenue / maxBranchRev) * 100}%` }}
                  />
                </div>
                <p className="text-caption text-ink-soft mt-1">{b.orders} đơn</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Alerts */}
      <h3 className="text-h3 text-ink mb-6">Cảnh báo cần xử lý</h3>
      <section className="grid grid-cols-3 gap-4 mb-12">
        <Card hoverable icon={<AlertTriangle size={20} />}>
          <p className="text-caption text-ink-soft">BR03</p>
          <h3 className="text-h3 text-ink mt-1">{dashboardKPIs.lowStockItems} sản phẩm tồn kho thấp</h3>
          <p className="text-body text-ink-soft mt-2 mb-auto">Dưới ngưỡng 10 đơn vị, cần đặt nhập sớm.</p>
          <Link
            to="/manager/inventory"
            className="text-caption text-sage hover:underline mt-3 inline-flex items-center gap-1"
          >
            Xem chi tiết <ArrowRight size={12} />
          </Link>
        </Card>
        <Card hoverable icon={<AlertTriangle size={20} />}>
          <p className="text-caption text-ink-soft">BR04</p>
          <h3 className="text-h3 text-ink mt-1">{dashboardKPIs.expiringItems} sản phẩm sắp hết hạn</h3>
          <p className="text-body text-ink-soft mt-2 mb-auto">Còn dưới 30 ngày HSD, cần xử lý.</p>
          <Link
            to="/manager/inventory"
            className="text-caption text-sage hover:underline mt-3 inline-flex items-center gap-1"
          >
            Xem chi tiết <ArrowRight size={12} />
          </Link>
        </Card>
        <Card hoverable icon={<FileCheck size={20} />}>
          <Pill className="self-start mb-1">FR15</Pill>
          <h3 className="text-h3 text-ink mt-1">
            {dashboardKPIs.pendingPrescriptions} đơn kê đơn chờ duyệt
          </h3>
          <p className="text-body text-ink-soft mt-2 mb-auto">Khách đang chờ dược sĩ xác nhận.</p>
          <Link
            to="/staff/prescriptions"
            className="text-caption text-sage hover:underline mt-3 inline-flex items-center gap-1"
          >
            Sang duyệt <ArrowRight size={12} />
          </Link>
        </Card>
      </section>
    </>
  );
}
