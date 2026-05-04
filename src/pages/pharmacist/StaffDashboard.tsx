import { Link } from 'react-router-dom';
import { ShoppingBag, Clock, FileText, AlertTriangle, ArrowRight, MessageCircle } from 'lucide-react';
import { Card, Badge, Pill, StatStrip, type BadgeTone } from '../../components/primitives';
import {
  currentUser,
  dashboardKPIs,
  orders,
  notifications,
  ORDER_STATUSES,
  type OrderStatus,
} from '../../data';
import { formatVND, timeAgo } from '../../lib/format';

const STATUS_TO_TONE: Record<OrderStatus, BadgeTone> = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPING: 'shipping',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REJECTED: 'rejected',
};

export default function StaffDashboard() {
  const user = currentUser.pharmacist;
  const firstName = user.name.split(' ').slice(-1)[0];
  const urgentOrders = orders.filter((o) => o.status === 'PENDING' || o.status === 'PROCESSING').slice(0, 4);
  const recentNotifs = notifications.filter((n) => n.role === 'PHARMACIST').slice(0, 5);

  return (
    <>
      <header className="mb-12">
        <p className="text-eyebrow uppercase text-sage mb-3">Tổng quan</p>
        <h2 className="font-serif text-h3-lg text-ink">
          Chào buổi sáng, <i className="text-sage">{firstName}.</i>
        </h2>
        <p className="text-lead text-ink-soft mt-3">
          {dashboardKPIs.pendingOrders} đơn cần xử lý · {dashboardKPIs.pendingPrescriptions} đơn kê đơn chờ duyệt
        </p>
      </header>

      <section className="grid grid-cols-4 gap-4 mb-section">
        <Card hoverable={false} className="!min-h-0" icon={<ShoppingBag size={20} />}>
          <p className="text-caption text-ink-soft">Đơn mới hôm nay</p>
          <p className="font-serif text-stat text-ink mt-2">{dashboardKPIs.todayOrders}</p>
          <p className="text-caption text-sage mt-2">↑ 5 so với hôm qua</p>
        </Card>
        <Card hoverable={false} className="!min-h-0" icon={<Clock size={20} />}>
          <p className="text-caption text-ink-soft">Chờ xác nhận</p>
          <p className="font-serif text-stat text-sage mt-2">{dashboardKPIs.pendingOrders}</p>
          <Link to="/staff/orders" className="text-caption text-sage hover:underline mt-2 inline-flex items-center gap-1">
            Xem hàng đợi <ArrowRight size={12} />
          </Link>
        </Card>
        <Card hoverable={false} className="!min-h-0" icon={<FileText size={20} />}>
          <p className="text-caption text-ink-soft">Đơn kê đơn chờ duyệt</p>
          <p className="font-serif text-stat text-amber-600 mt-2">{dashboardKPIs.pendingPrescriptions}</p>
          <Link to="/staff/prescriptions" className="text-caption text-sage hover:underline mt-2 inline-flex items-center gap-1">
            Duyệt ngay <ArrowRight size={12} />
          </Link>
        </Card>
        <Card hoverable={false} className="!min-h-0" icon={<AlertTriangle size={20} />}>
          <p className="text-caption text-ink-soft">Cảnh báo tồn kho</p>
          <p className="font-serif text-stat text-ink mt-2">{dashboardKPIs.lowStockItems}</p>
          <p className="text-caption text-ink-soft mt-2">BR03 · dưới 10 đơn vị</p>
        </Card>
      </section>

      <section className="grid grid-cols-[3fr_2fr] gap-6 mb-section">
        <Card hoverable={false}>
          <h3 className="text-h3 text-ink mb-6">Đơn hàng cần xử lý gấp</h3>
          <div className="space-y-3">
            {urgentOrders.map((o) => (
              <Link
                key={o.id}
                to={`/staff/orders/${o.id}`}
                className="flex items-center justify-between p-3 -mx-3 rounded-card hover:bg-mint/40 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-body text-ink">{o.id}</p>
                    <p className="text-caption text-ink-soft">{o.customerName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-body text-ink">{formatVND(o.total)}</p>
                  <Badge tone={STATUS_TO_TONE[o.status]}>{ORDER_STATUSES[o.status]}</Badge>
                  <ArrowRight size={14} className="text-ink-soft" />
                </div>
              </Link>
            ))}
          </div>
          <Link
            to="/staff/orders"
            className="text-caption text-sage hover:underline mt-4 inline-flex items-center gap-1"
          >
            Xem toàn bộ <ArrowRight size={12} />
          </Link>
        </Card>

        <Card hoverable={false}>
          <h3 className="text-h3 text-ink mb-6">Cảnh báo gần đây</h3>
          <div className="space-y-3">
            {recentNotifs.map((n) => (
              <div key={n.id} className="flex items-start gap-3 pb-3 border-b border-line last:border-0">
                <div
                  className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                    n.read ? 'bg-line' : 'bg-sage'
                  }`}
                />
                <div className="flex-1">
                  <p className="text-body text-ink">{n.title}</p>
                  <p className="text-caption text-ink-soft mt-1">{n.message}</p>
                  <p className="text-caption text-ink-soft mt-1">{timeAgo(n.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/staff/notifications"
            className="text-caption text-sage hover:underline mt-4 inline-flex items-center gap-1"
          >
            Xem tất cả <ArrowRight size={12} />
          </Link>
        </Card>
      </section>

      <section>
        <h3 className="text-h3 text-ink mb-6">Hoạt động hôm nay</h3>
        <StatStrip
          stats={[
            { number: '47', label: 'Đơn xử lý' },
            { number: '12', label: 'Đơn kê đơn duyệt' },
            { number: '3', label: 'Tư vấn đã trả lời' },
            { number: '2h', label: 'Thời gian xử lý TB' },
          ]}
        />
      </section>

      <Pill className="mt-8">
        <MessageCircle size={14} /> Bạn có 1 cuộc tư vấn mới chờ phản hồi
      </Pill>
    </>
  );
}
