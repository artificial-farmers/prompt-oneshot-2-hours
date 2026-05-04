import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Card, Badge, Section, Input, type BadgeTone } from '../../components/primitives';
import ProductImage from '../../components/shared/ProductImage';
import {
  orders,
  ORDER_STATUSES,
  currentUser,
  getOrdersByCustomer,
  type OrderStatus,
} from '../../data';
import { formatVND, formatVNDateTime } from '../../lib/format';

const STATUS_TO_TONE: Record<OrderStatus, BadgeTone> = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPING: 'shipping',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REJECTED: 'rejected',
};

const TABS: ('ALL' | OrderStatus)[] = [
  'ALL',
  'PENDING',
  'PROCESSING',
  'SHIPPING',
  'DELIVERED',
  'CANCELLED',
];

export default function OrderHistory() {
  const [activeTab, setActiveTab] = useState<'ALL' | OrderStatus>('ALL');
  const customer = currentUser.customer;
  const allOrders = getOrdersByCustomer(customer.id).length > 0
    ? getOrdersByCustomer(customer.id)
    : orders;

  const filtered = activeTab === 'ALL' ? allOrders : allOrders.filter((o) => o.status === activeTab);

  return (
    <Section>
      <h2 className="font-serif text-h2 text-ink mb-2">Lịch sử mua hàng</h2>
      <p className="text-lead text-ink-soft mb-10">Tổng {allOrders.length} đơn hàng</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-pill border text-sm transition-colors ${
              activeTab === t
                ? 'bg-ink text-bg border-ink'
                : 'bg-surface text-ink-soft border-line hover:border-sage hover:text-sage'
            }`}
          >
            {t === 'ALL' ? 'Tất cả' : ORDER_STATUSES[t]}
            <span className="ml-2 opacity-60">
              ({t === 'ALL' ? allOrders.length : allOrders.filter((o) => o.status === t).length})
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <Input id="search" placeholder="Tìm theo mã đơn..." />
        <Input id="date" type="date" />
      </div>

      {filtered.length === 0 ? (
        <Card hoverable={false} className="items-center text-center !min-h-[300px] justify-center">
          <p className="text-h3 text-ink">Chưa có đơn hàng</p>
          <p className="text-body text-ink-soft mt-2">Chưa có đơn nào ở trạng thái này.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((o) => (
            <Link key={o.id} to={`/orders/${o.id}`} className="block">
              <Card hoverable className="!min-h-0">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-body text-ink font-medium">{o.id}</p>
                    <p className="text-caption text-ink-soft">{formatVNDateTime(o.createdAt)}</p>
                  </div>
                  <Badge tone={STATUS_TO_TONE[o.status]}>{ORDER_STATUSES[o.status]}</Badge>
                </div>

                <div className="flex items-center gap-3 mb-4 overflow-hidden">
                  {o.items.slice(0, 3).map((item) => (
                    <div key={item.productId} className="flex items-center gap-2 min-w-0">
                      <ProductImage size="sm" />
                      <div className="text-caption text-ink truncate">
                        {item.name} <span className="text-ink-soft">×{item.quantity}</span>
                      </div>
                    </div>
                  ))}
                  {o.items.length > 3 && (
                    <span className="text-caption text-ink-soft">+{o.items.length - 3}</span>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-line pt-4">
                  <p className="text-caption text-ink-soft">
                    Tổng cộng:{' '}
                    <span className="font-serif text-h3 text-ink ml-1">{formatVND(o.total)}</span>
                  </p>
                  <span className="text-caption text-sage">Xem chi tiết →</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Section>
  );
}
