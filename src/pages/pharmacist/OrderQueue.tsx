import { Link } from 'react-router-dom';
import { useState } from 'react';
import { FileText, Search } from 'lucide-react';
import {
  Badge,
  Table,
  THead,
  TH,
  TBody,
  TR,
  TD,
  Input,
  Select,
  type BadgeTone,
} from '../../components/primitives';
import {
  orders,
  ORDER_STATUSES,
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
];

export default function OrderQueue() {
  const [activeTab, setActiveTab] = useState<'ALL' | OrderStatus>('ALL');
  const filtered = activeTab === 'ALL' ? orders : orders.filter((o) => o.status === activeTab);

  return (
    <>
      <header className="mb-8">
        <h2 className="font-serif text-h3-lg text-ink">Hàng đợi đơn hàng</h2>
        <p className="text-body text-ink-soft mt-2">
          {orders.length} đơn · cập nhật mới nhất 5 phút trước
        </p>
      </header>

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
              ({t === 'ALL' ? orders.length : orders.filter((o) => o.status === t).length})
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[1fr_200px] gap-4 mb-6">
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
          <Input id="search" placeholder="Tìm theo mã đơn, khách hàng..." className="[&>input]:!pl-10" />
        </div>
        <Select
          id="sort"
          options={[
            { value: 'newest', label: 'Mới nhất' },
            { value: 'oldest', label: 'Cũ nhất' },
            { value: 'totalDesc', label: 'Tổng tiền cao nhất' },
          ]}
        />
      </div>

      <Table>
        <THead>
          <TH>Mã đơn</TH>
          <TH>Khách hàng</TH>
          <TH>Sản phẩm</TH>
          <TH>Tổng tiền</TH>
          <TH>Phương thức</TH>
          <TH>Đặt lúc</TH>
          <TH>Trạng thái</TH>
        </THead>
        <TBody>
          {filtered.map((o) => (
            <TR key={o.id} onClick={() => (window.location.href = `/staff/orders/${o.id}`)}>
              <TD>
                <Link to={`/staff/orders/${o.id}`} className="text-ink hover:text-sage">
                  <span className="flex items-center gap-2">
                    {o.requiresPrescription && <FileText size={14} className="text-sage" />}
                    {o.id}
                  </span>
                </Link>
              </TD>
              <TD>
                <p>{o.customerName}</p>
                <p className="text-caption text-ink-soft">{o.customerPhone}</p>
              </TD>
              <TD className="text-caption">
                {o.items.length} sản phẩm
              </TD>
              <TD>{formatVND(o.total)}</TD>
              <TD className="text-caption text-ink-soft">{o.paymentMethod}</TD>
              <TD className="text-caption text-ink-soft">{formatVNDateTime(o.createdAt)}</TD>
              <TD>
                <Badge tone={STATUS_TO_TONE[o.status]}>{ORDER_STATUSES[o.status]}</Badge>
              </TD>
            </TR>
          ))}
        </TBody>
      </Table>
    </>
  );
}
