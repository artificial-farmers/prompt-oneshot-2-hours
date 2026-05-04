import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  Badge,
  Input,
  Select,
  Table,
  THead,
  TH,
  TBody,
  TR,
  TD,
  StatStrip,
  type BadgeTone,
} from '../../components/primitives';
import {
  orders,
  ORDER_STATUSES,
  branches,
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
  'REJECTED',
];

export default function OrderManagement() {
  const [activeTab, setActiveTab] = useState<'ALL' | OrderStatus>('ALL');
  const filtered = activeTab === 'ALL' ? orders : orders.filter((o) => o.status === activeTab);

  return (
    <>
      <header className="mb-8">
        <h2 className="font-serif text-h3-lg text-ink">Quản lý đơn hàng</h2>
        <p className="text-body text-ink-soft mt-2">
          47 đơn hôm nay · 8 chờ xác nhận · {orders.length} đang theo dõi
        </p>
      </header>

      <div className="mb-8">
        <StatStrip
          stats={[
            { number: '47', label: 'Hôm nay' },
            { number: '312', label: 'Tuần này' },
            { number: '1.245', label: 'Tháng này' },
            { number: '95', unit: '%', label: 'Tỷ lệ giao thành công' },
          ]}
        />
      </div>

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

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Input id="search" placeholder="Tìm mã đơn, khách hàng..." />
        <Input id="date" type="date" />
        <Select
          id="branch"
          options={[
            { value: 'all', label: 'Tất cả chi nhánh' },
            ...branches.slice(0, 6).map((b) => ({ value: b.id, label: b.name })),
          ]}
        />
      </div>

      <Table>
        <THead>
          <TH>Mã</TH>
          <TH>Khách</TH>
          <TH>Tổng</TH>
          <TH>TT</TH>
          <TH>Đặt lúc</TH>
          <TH>Chi nhánh</TH>
          <TH>Dược sĩ duyệt</TH>
          <TH>Trạng thái</TH>
        </THead>
        <TBody>
          {filtered.map((o) => (
            <TR key={o.id} onClick={() => (window.location.href = `/staff/orders/${o.id}`)}>
              <TD>
                <Link to={`/staff/orders/${o.id}`} className="text-ink hover:text-sage">
                  {o.id}
                </Link>
              </TD>
              <TD>
                <p>{o.customerName}</p>
                <p className="text-caption text-ink-soft">{o.customerPhone}</p>
              </TD>
              <TD>{formatVND(o.total)}</TD>
              <TD className="text-caption text-ink-soft">{o.paymentStatus}</TD>
              <TD className="text-caption text-ink-soft">{formatVNDateTime(o.createdAt)}</TD>
              <TD className="text-caption">{branches.find((b) => b.id === o.branchId)?.name}</TD>
              <TD className="text-caption">{o.pharmacistName ?? '—'}</TD>
              <TD>
                <Badge tone={STATUS_TO_TONE[o.status]}>{ORDER_STATUSES[o.status]}</Badge>
              </TD>
            </TR>
          ))}
        </TBody>
      </Table>

      <p className="text-caption text-ink-soft mt-6">
        Quản lý có quyền hủy đơn ở mọi trạng thái, hoàn tiền và override quyết định của dược sĩ
        (BR07, BR08).
      </p>
    </>
  );
}
