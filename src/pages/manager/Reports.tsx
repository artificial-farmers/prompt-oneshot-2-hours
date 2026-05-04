import { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { FileSpreadsheet, FileText as FileIcon, Printer } from 'lucide-react';
import {
  Button,
  Card,
  Select,
  Table,
  THead,
  TH,
  TBody,
  TR,
  TD,
  StatStrip,
} from '../../components/primitives';
import { revenueByMonth, topProducts, PRODUCT_CATEGORIES } from '../../data';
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

const SAGE_PALETTE = ['#2d5a3d', '#5a8a6a', '#8fc8a4', '#b8d9c4', '#d8e4dc', '#ecf3ee'];

const CATEGORY_REVENUE = PRODUCT_CATEGORIES.map((c, i) => ({
  name: c.label,
  value: [285, 252, 184, 145, 92, 67][i] ?? 50,
}));

const STAFF_PERFORMANCE = [
  { name: 'Lê Văn Bình', orders: 142, prescriptions: 38, approvalRate: 95, consultations: 12 },
  { name: 'Trần Thị Hoa', orders: 128, prescriptions: 32, approvalRate: 88, consultations: 18 },
  { name: 'Nguyễn Quốc Dũng', orders: 95, prescriptions: 21, approvalRate: 92, consultations: 6 },
];

export default function Reports() {
  const [reportType, setReportType] = useState('revenue');

  return (
    <>
      <header className="mb-8">
        <h2 className="font-serif text-h3-lg text-ink">
          Báo cáo <i className="text-sage">thống kê.</i>
        </h2>
        <p className="text-body text-ink-soft mt-2">
          Phân tích doanh thu, sản phẩm, hiệu suất nhân viên — xuất file phục vụ báo cáo định kỳ (FR20).
        </p>
      </header>

      <div className="grid grid-cols-[2fr_2fr_1fr_auto] gap-4 mb-12 items-end">
        <Select
          id="type"
          label="Loại báo cáo"
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
          options={[
            { value: 'revenue', label: 'Doanh thu' },
            { value: 'product', label: 'Sản phẩm' },
            { value: 'customer', label: 'Khách hàng' },
            { value: 'staff', label: 'Nhân viên' },
            { value: 'inventory', label: 'Tồn kho' },
          ]}
        />
        <Select
          id="range"
          label="Khoảng thời gian"
          options={[
            { value: '30d', label: '30 ngày qua' },
            { value: 'month', label: 'Tháng này' },
            { value: 'quarter', label: 'Quý này' },
            { value: 'year', label: 'Năm 2026' },
          ]}
        />
        <Select
          id="branch"
          label="Chi nhánh"
          options={[
            { value: 'all', label: 'Tất cả' },
            { value: 'B001', label: 'Q1' },
            { value: 'B002', label: 'Q3' },
          ]}
        />
        <div className="flex gap-2">
          <Button variant="ghost" className="!p-3">
            <FileIcon size={16} />
          </Button>
          <Button variant="ghost" className="!p-3">
            <FileSpreadsheet size={16} />
          </Button>
          <Button variant="ghost" className="!p-3">
            <Printer size={16} />
          </Button>
        </div>
      </div>

      <h3 className="text-h3 text-ink mb-4">Tổng quan</h3>
      <div className="mb-12">
        <StatStrip
          stats={[
            { number: '365M', unit: '₫', label: 'Tổng doanh thu (tháng 4)' },
            { number: '1.245', label: 'Tổng đơn hàng' },
            { number: '293k', unit: '₫', label: 'Đơn trung bình' },
            { number: '87', label: 'Khách hàng mới' },
          ]}
        />
      </div>

      <Card hoverable={false} className="mb-12">
        <h3 className="text-h3 text-ink mb-6">Doanh thu 5 tháng gần đây</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueByMonth} margin={{ top: 12, right: 24, left: 24, bottom: 12 }}>
              <CartesianGrid stroke="#e4e6e0" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" stroke="#5a6862" fontSize={12} />
              <YAxis
                stroke="#5a6862"
                tickFormatter={(v: number) => `${v / 1_000_000}M`}
                fontSize={12}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v: number) => [formatVND(v), 'Doanh thu']}
              />
              <Bar dataKey="revenue" fill="#2d5a3d" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-6 mb-12">
        <Card hoverable={false}>
          <h3 className="text-h3 text-ink mb-6">Phân bổ doanh thu theo danh mục</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CATEGORY_REVENUE}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={60}
                  label={false}
                >
                  {CATEGORY_REVENUE.map((_, i) => (
                    <Cell key={i} fill={SAGE_PALETTE[i % SAGE_PALETTE.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v: number) => [`${v}M ₫`, 'Doanh thu']}
                />
                <Legend
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  iconType="circle"
                  wrapperStyle={{ fontSize: 12, fontFamily: "'Be Vietnam Pro', sans-serif" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card hoverable={false}>
          <h3 className="text-h3 text-ink mb-6">Tỷ lệ doanh thu</h3>
          <div className="space-y-3">
            {CATEGORY_REVENUE.map((c, i) => {
              const total = CATEGORY_REVENUE.reduce((s, x) => s + x.value, 0);
              const pct = ((c.value / total) * 100).toFixed(1);
              return (
                <div key={c.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: SAGE_PALETTE[i % SAGE_PALETTE.length] }}
                      />
                      <p className="text-body text-ink">{c.name}</p>
                    </div>
                    <p className="text-body text-ink">{pct}%</p>
                  </div>
                  <div className="h-1.5 bg-line rounded-pill overflow-hidden">
                    <div
                      className="h-full rounded-pill"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: SAGE_PALETTE[i % SAGE_PALETTE.length],
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <h3 className="text-h3 text-ink mb-6">Top 10 sản phẩm</h3>
      <Table className="mb-12">
        <THead>
          <TH>#</TH>
          <TH>Sản phẩm</TH>
          <TH>Số lượng bán</TH>
          <TH>Doanh thu</TH>
          <TH>% so với tổng</TH>
        </THead>
        <TBody>
          {topProducts.map((p, i) => {
            const totalRev = topProducts.reduce((s, x) => s + x.revenue, 0);
            const pct = ((p.revenue / totalRev) * 100).toFixed(1);
            return (
              <TR key={p.productId}>
                <TD className="text-ink-soft">{i + 1}</TD>
                <TD>{p.name}</TD>
                <TD>{p.sold}</TD>
                <TD>{formatVND(p.revenue)}</TD>
                <TD>{pct}%</TD>
              </TR>
            );
          })}
        </TBody>
      </Table>

      <h3 className="text-h3 text-ink mb-6">Hiệu suất nhân viên</h3>
      <Table>
        <THead>
          <TH>Nhân viên</TH>
          <TH>Đơn xử lý</TH>
          <TH>Đơn kê đơn duyệt</TH>
          <TH>Tỷ lệ duyệt</TH>
          <TH>Tư vấn</TH>
        </THead>
        <TBody>
          {STAFF_PERFORMANCE.map((s) => (
            <TR key={s.name}>
              <TD>{s.name}</TD>
              <TD>{s.orders}</TD>
              <TD>{s.prescriptions}</TD>
              <TD>{s.approvalRate}%</TD>
              <TD>{s.consultations}</TD>
            </TR>
          ))}
        </TBody>
      </Table>
    </>
  );
}
