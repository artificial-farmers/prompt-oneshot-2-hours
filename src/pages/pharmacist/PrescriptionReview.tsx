import { useState } from 'react';
import { FileImage } from 'lucide-react';
import {
  Button,
  Card,
  Badge,
  Input,
  Textarea,
} from '../../components/primitives';
import { prescriptions, PRESCRIPTION_STATUSES, type PrescriptionStatus } from '../../data';
import { formatVNDateTime } from '../../lib/format';

const TABS: ('ALL' | PrescriptionStatus)[] = ['PENDING', 'APPROVED', 'REJECTED', 'ALL'];

const TONE_FOR: Record<PrescriptionStatus, 'pending' | 'delivered' | 'rejected'> = {
  PENDING: 'pending',
  APPROVED: 'delivered',
  REJECTED: 'rejected',
};

export default function PrescriptionReview() {
  const [activeTab, setActiveTab] = useState<'ALL' | PrescriptionStatus>('PENDING');
  const filtered =
    activeTab === 'ALL' ? prescriptions : prescriptions.filter((p) => p.status === activeTab);
  const [activeId, setActiveId] = useState(filtered[0]?.id ?? prescriptions[0].id);
  const active = prescriptions.find((p) => p.id === activeId) ?? prescriptions[0];

  return (
    <>
      <header className="mb-8">
        <h2 className="font-serif text-h3-lg text-ink">
          Đơn kê đơn <i className="text-sage">cần duyệt.</i>
        </h2>
        <p className="text-body text-ink-soft mt-2">
          {prescriptions.filter((p) => p.status === 'PENDING').length} đơn thuốc đang chờ xác nhận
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
            {t === 'ALL' ? 'Tất cả' : PRESCRIPTION_STATUSES[t]}
            <span className="ml-2 opacity-60">
              ({t === 'ALL' ? prescriptions.length : prescriptions.filter((p) => p.status === t).length})
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[2fr_3fr] gap-6">
        {/* List */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <Card hoverable={false} className="text-center !min-h-0 items-center">
              <p className="text-body text-ink-soft">Không có đơn nào ở trạng thái này.</p>
            </Card>
          ) : (
            filtered.map((p) => (
              <button
                type="button"
                key={p.id}
                onClick={() => setActiveId(p.id)}
                className={`w-full text-left p-5 rounded-card border transition-colors ${
                  p.id === activeId
                    ? 'border-sage bg-mint'
                    : 'border-line bg-surface hover:bg-mint/40'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-body text-ink font-medium">{p.id}</p>
                  <Badge tone={TONE_FOR[p.status]}>{PRESCRIPTION_STATUSES[p.status]}</Badge>
                </div>
                <p className="text-caption text-ink">Khách: {p.customerName}</p>
                {p.orderId && <p className="text-caption text-ink-soft">Đơn: {p.orderId}</p>}
                <p className="text-caption text-ink-soft mt-2">
                  Tải lên {formatVNDateTime(p.uploadedAt)}
                </p>
              </button>
            ))
          )}
        </div>

        {/* Detail */}
        <Card hoverable={false}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-h3 text-ink">{active.id}</h3>
              <p className="text-caption text-ink-soft mt-1">
                Khách hàng: {active.customerName}
              </p>
            </div>
            <Badge tone={TONE_FOR[active.status]}>{PRESCRIPTION_STATUSES[active.status]}</Badge>
          </div>

          <div className="aspect-[4/3] bg-mint rounded-card flex items-center justify-center text-sage mb-6">
            <FileImage size={96} strokeWidth={1} />
          </div>

          <h4 className="text-eyebrow uppercase text-sage mb-3">Thông tin đơn thuốc</h4>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <Input id="doctor" label="Tên bác sĩ" defaultValue={active.doctorName} />
            <Input id="hosp" label="Cơ sở y tế" defaultValue={active.hospital} />
            <Input id="diag" label="Chẩn đoán" defaultValue={active.diagnosis} className="col-span-2" />
            <Input id="date" label="Ngày kê đơn" defaultValue={active.uploadedAt.slice(0, 10)} />
            <Input id="valid" label="Còn hiệu lực (ngày)" defaultValue="5" />
          </div>

          {active.medications.length > 0 && (
            <>
              <h4 className="text-eyebrow uppercase text-sage mb-3">Thuốc trong đơn</h4>
              <div className="space-y-2 mb-6">
                {active.medications.map((m, i) => (
                  <div key={i} className="p-3 border border-line rounded-card">
                    <p className="text-body text-ink">{m.name}</p>
                    <p className="text-caption text-ink-soft mt-1">
                      {m.dosage} · {m.duration}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          <Textarea
            id="note"
            label="Ghi chú duyệt / lý do từ chối"
            placeholder={
              active.notes || active.rejectReason || 'Vd: Đơn hợp lệ, chữ ký rõ.'
            }
            rows={3}
          />

          {active.status === 'PENDING' && (
            <div className="flex gap-3 mt-6">
              <Button className="flex-1">Duyệt đơn</Button>
              <Button variant="ghost" className="flex-1">
                Từ chối đơn
              </Button>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}
