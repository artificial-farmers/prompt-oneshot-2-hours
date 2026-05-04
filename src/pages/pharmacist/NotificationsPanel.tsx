import { useState } from 'react';
import { Bell, AlertTriangle, Package, FileText, CheckCircle2, type LucideIcon } from 'lucide-react';
import { Button, Card } from '../../components/primitives';
import { notifications, type NotificationTone } from '../../data';
import { formatVNDateTime, timeAgo } from '../../lib/format';

const TONE_ICONS: Record<NotificationTone, LucideIcon> = {
  pending: Bell,
  warning: AlertTriangle,
  info: Package,
  success: CheckCircle2,
};

const TONE_BG: Record<NotificationTone, string> = {
  pending: 'bg-mint text-sage',
  warning: 'bg-amber-50 text-amber-700',
  info: 'bg-blue-50 text-blue-700',
  success: 'bg-sage/10 text-sage',
};

const TABS = ['ALL', 'UNREAD', 'ORDER', 'INVENTORY'] as const;
type Tab = (typeof TABS)[number];

const TAB_LABELS: Record<Tab, string> = {
  ALL: 'Tất cả',
  UNREAD: 'Chưa đọc',
  ORDER: 'Đơn hàng',
  INVENTORY: 'Tồn kho',
};

export default function NotificationsPanel() {
  const [activeTab, setActiveTab] = useState<Tab>('ALL');
  const pharmacistNotifs = notifications.filter((n) => n.role === 'PHARMACIST' || n.role === 'MANAGER');

  const filtered = pharmacistNotifs.filter((n) => {
    if (activeTab === 'ALL') return true;
    if (activeTab === 'UNREAD') return !n.read;
    if (activeTab === 'ORDER') return n.title.toLowerCase().includes('đơn');
    if (activeTab === 'INVENTORY')
      return n.title.toLowerCase().includes('tồn') || n.title.toLowerCase().includes('hết hạn');
    return true;
  });

  const tabCounts: Record<Tab, number> = {
    ALL: pharmacistNotifs.length,
    UNREAD: pharmacistNotifs.filter((n) => !n.read).length,
    ORDER: pharmacistNotifs.filter((n) => n.title.toLowerCase().includes('đơn')).length,
    INVENTORY: pharmacistNotifs.filter(
      (n) => n.title.toLowerCase().includes('tồn') || n.title.toLowerCase().includes('hết hạn'),
    ).length,
  };

  return (
    <>
      <header className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="font-serif text-h3-lg text-ink">Thông báo</h2>
          <p className="text-body text-ink-soft mt-2">
            {tabCounts.UNREAD} chưa đọc · cập nhật theo thời gian thực (FR17)
          </p>
        </div>
        <Button variant="ghost" className="text-sm">
          Đánh dấu tất cả đã đọc
        </Button>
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
            {TAB_LABELS[t]}
            <span className="ml-2 opacity-60">({tabCounts[t]})</span>
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((n) => {
          const Icon = TONE_ICONS[n.tone];
          return (
            <Card
              key={n.id}
              hoverable
              className={`!min-h-0 !flex-row gap-4 items-start ${
                n.read ? '' : 'border-sage/30'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-card flex items-center justify-center shrink-0 ${TONE_BG[n.tone]}`}
              >
                <Icon size={20} />
              </div>
              <div className="flex-1">
                <p className={`text-body text-ink ${n.read ? '' : 'font-medium'}`}>{n.title}</p>
                <p className="text-body text-ink-soft mt-1">{n.message}</p>
                <p className="text-caption text-ink-soft mt-2">
                  {timeAgo(n.timestamp)} · {formatVNDateTime(n.timestamp)}
                </p>
              </div>
              {!n.read && <div className="w-2 h-2 rounded-full bg-sage shrink-0 mt-2" />}
            </Card>
          );
        })}
      </div>

      <div className="mt-12 p-6 bg-mint rounded-card">
        <h3 className="text-h3 text-ink mb-3 flex items-center gap-2">
          <FileText size={18} className="text-sage" />
          Cấu hình thông báo
        </h3>
        <p className="text-body text-ink-soft">
          BR03 · Cảnh báo khi tồn kho dưới 10 đơn vị · BR04 · Cảnh báo thuốc còn dưới 30 ngày HSD ·
          FR17 · Realtime push qua WebSocket trong production.
        </p>
      </div>
    </>
  );
}
