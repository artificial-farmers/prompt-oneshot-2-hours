import { AlertTriangle, Database, Lock, ShieldCheck, FileSpreadsheet } from 'lucide-react';
import {
  Button,
  Card,
  Pill,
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
} from '../../components/primitives';
import { ROLES, type RoleId } from '../../data';

type LogEntry = {
  time: string;
  user: string;
  role: RoleId | null;
  action: string;
  target: string;
  ip: string;
  ok: boolean;
};

const ANOMALIES = [
  {
    title: 'Đăng nhập sai 3 lần liên tiếp',
    detail: 'IP 113.161.45.22 — username: testxxx · BR02 trigger',
    time: '14:23 · 04/05',
    tone: 'warning' as const,
  },
  {
    title: 'Cố gắng truy cập trái phép tới /admin',
    detail: 'User C001 (Trần Minh Hoàng) — đã từ chối · BR08',
    time: '11:00 · 04/05',
    tone: 'warning' as const,
  },
  {
    title: 'Sao lưu DB hoàn thành',
    detail: 'BR10 · 12.4 GB · S3 backup-2026-05-04.sql.gz',
    time: '02:00 · 04/05',
    tone: 'info' as const,
  },
];

const LOGS: LogEntry[] = [
  { time: '11:30 · 04/05', user: 'Lê Văn Bình', role: 'PHARMACIST', action: 'Duyệt đơn thuốc', target: 'RX-001', ip: '192.168.1.10', ok: true },
  { time: '11:15 · 04/05', user: 'Trần Minh Hoàng', role: 'CUSTOMER', action: 'Đặt đơn hàng', target: 'PO-2026-0008', ip: '113.161.45.22', ok: true },
  { time: '10:45 · 04/05', user: 'Nguyễn Văn Hùng', role: 'ADMIN', action: 'Cập nhật vai trò', target: 'M001', ip: '192.168.1.5', ok: true },
  { time: '10:30 · 04/05', user: 'Phạm Văn Long', role: 'MANAGER', action: 'Xem báo cáo doanh thu', target: 'Tháng 4/2026', ip: '192.168.1.20', ok: true },
  { time: '09:20 · 04/05', user: '(chưa xác thực)', role: null, action: 'Đăng nhập thất bại', target: 'account: testxxx', ip: '113.161.45.22', ok: false },
  { time: '09:15 · 04/05', user: 'Trần Minh Hoàng', role: 'CUSTOMER', action: 'Đăng nhập', target: '—', ip: '113.161.45.22', ok: true },
  { time: '08:50 · 04/05', user: 'Trần Thị Hoa', role: 'PHARMACIST', action: 'Cập nhật trạng thái đơn', target: 'PO-2026-0009 → Đang giao', ip: '192.168.1.11', ok: true },
  { time: '08:21 · 04/05', user: 'Phạm Quốc Huy', role: 'CUSTOMER', action: 'Tải đơn thuốc', target: 'RX-002', ip: '14.241.x.x', ok: true },
  { time: '08:00 · 04/05', user: 'Phạm Quốc Huy', role: 'CUSTOMER', action: 'Đặt đơn hàng', target: 'PO-2026-0003', ip: '14.241.x.x', ok: true },
  { time: '02:00 · 04/05', user: 'system', role: null, action: 'Sao lưu cơ sở dữ liệu (BR10)', target: 'backup-2026-05-04.sql.gz', ip: 'system', ok: true },
  { time: '20:30 · 03/05', user: 'Nguyễn Văn Hùng', role: 'ADMIN', action: 'Thay đổi quyền', target: 'role:MANAGER · +Báo cáo', ip: '192.168.1.5', ok: true },
  { time: '15:00 · 03/05', user: 'Lê Văn Bình', role: 'PHARMACIST', action: 'Duyệt đơn thuốc', target: 'RX-001', ip: '192.168.1.10', ok: true },
  { time: '14:30 · 03/05', user: 'Nguyễn Thị Lan', role: 'CUSTOMER', action: 'Đặt đơn hàng', target: 'PO-2026-0002', ip: '171.231.x.x', ok: true },
  { time: '11:20 · 02/05', user: 'Trần Minh Hoàng', role: 'CUSTOMER', action: 'Hủy đơn hàng', target: 'PO-2026-0007', ip: '113.161.45.22', ok: true },
  { time: '10:15 · 02/05', user: 'Lê Văn Bình', role: 'PHARMACIST', action: 'Từ chối đơn thuốc', target: 'RX-003 · không rõ chữ ký', ip: '192.168.1.10', ok: true },
];

export default function SystemLogs() {
  return (
    <>
      <header className="mb-8">
        <h2 className="font-serif text-h3-lg text-ink">
          Nhật ký <i className="text-sage">hệ thống.</i>
        </h2>
        <p className="text-body text-ink-soft mt-2">
          Theo dõi hoạt động và phát hiện bất thường (FR22).
        </p>

        <div className="flex flex-wrap gap-2 mt-6">
          <Pill tone="neutral">BR10 · Sao lưu hàng ngày 02:00</Pill>
          <Pill tone="neutral">BR11 · Mã hóa AES-256</Pill>
          <Pill tone="neutral">NFR03 · Bảo mật OWASP Top 10</Pill>
        </div>
      </header>

      <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 mb-8">
        <Select
          id="event"
          options={[
            { value: 'all', label: 'Tất cả sự kiện' },
            { value: 'login', label: 'Đăng nhập' },
            { value: 'order', label: 'Đặt hàng' },
            { value: 'rx', label: 'Duyệt đơn thuốc' },
            { value: 'update', label: 'Cập nhật' },
            { value: 'error', label: 'Lỗi hệ thống' },
            { value: 'anomaly', label: 'Bất thường' },
          ]}
        />
        <Input id="user" placeholder="Người dùng..." />
        <Input id="date" type="date" />
        <Select
          id="level"
          options={[
            { value: 'all', label: 'Mọi mức độ' },
            { value: 'info', label: 'Info' },
            { value: 'warn', label: 'Warning' },
            { value: 'error', label: 'Error' },
            { value: 'critical', label: 'Critical' },
          ]}
        />
      </div>

      <div className="mb-12">
        <StatStrip
          stats={[
            { number: '1.245', label: 'Logs hôm nay' },
            { number: '12', label: 'Cảnh báo' },
            { number: '0', label: 'Lỗi nghiêm trọng' },
            { number: '99.7', unit: '%', label: 'Uptime tháng' },
          ]}
        />
      </div>

      <h3 className="text-h3 text-ink mb-6">Bất thường gần đây</h3>
      <div className="space-y-3 mb-12">
        {ANOMALIES.map((a, i) => (
          <Card
            key={i}
            hoverable={false}
            className={`!min-h-0 !flex-row gap-4 items-center ${
              a.tone === 'warning' ? 'border-amber-200 bg-amber-50/40' : ''
            }`}
          >
            <div
              className={`w-11 h-11 rounded-card flex items-center justify-center ${
                a.tone === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-mint text-sage'
              }`}
            >
              <AlertTriangle size={20} />
            </div>
            <div className="flex-1">
              <p className="text-body text-ink font-medium">{a.title}</p>
              <p className="text-caption text-ink-soft mt-1">{a.detail}</p>
            </div>
            <p className="text-caption text-ink-soft whitespace-nowrap">{a.time}</p>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between mb-6">
        <h3 className="text-h3 text-ink">Toàn bộ nhật ký</h3>
        <Button variant="ghost" className="text-sm">
          <FileSpreadsheet size={16} /> Xuất Excel
        </Button>
      </div>

      <Table className="mb-12">
        <THead>
          <TH>Thời gian</TH>
          <TH>Người dùng</TH>
          <TH>Vai trò</TH>
          <TH>Hành động</TH>
          <TH>Đối tượng</TH>
          <TH>IP</TH>
          <TH>TT</TH>
        </THead>
        <TBody>
          {LOGS.map((l, i) => (
            <TR key={i}>
              <TD className="text-caption text-ink-soft whitespace-nowrap">{l.time}</TD>
              <TD>{l.user}</TD>
              <TD className="text-caption text-ink-soft">{l.role ? ROLES[l.role] : '—'}</TD>
              <TD>{l.action}</TD>
              <TD className="text-caption">{l.target}</TD>
              <TD className="text-caption text-ink-soft">{l.ip}</TD>
              <TD>
                <Badge tone={l.ok ? 'delivered' : 'rejected'}>{l.ok ? '✓' : '✗ BR02'}</Badge>
              </TD>
            </TR>
          ))}
        </TBody>
      </Table>

      <h3 className="text-h3 text-ink mb-6">Cấu hình bảo mật & sao lưu</h3>
      <div className="grid grid-cols-3 gap-4">
        <Card hoverable={false} icon={<Database size={20} />}>
          <h3 className="text-h3 text-ink">Sao lưu</h3>
          <Pill tone="neutral" className="self-start mt-1 mb-4 text-caption">
            BR10
          </Pill>
          <ul className="space-y-2 text-body text-ink-soft">
            <li>Tần suất: <span className="text-ink">Hàng ngày 02:00</span></li>
            <li>Lưu trữ: <span className="text-ink">30 ngày</span></li>
            <li>Lần cuối: <span className="text-ink">02:00 · 04/05 · 12.4 GB</span></li>
            <li className="text-sage">✓ Thành công</li>
          </ul>
          <Button variant="ghost" className="mt-6">
            Sao lưu thủ công
          </Button>
        </Card>

        <Card hoverable={false} icon={<Lock size={20} />}>
          <h3 className="text-h3 text-ink">Mã hóa</h3>
          <Pill tone="neutral" className="self-start mt-1 mb-4 text-caption">
            BR11
          </Pill>
          <ul className="space-y-2 text-body text-ink-soft">
            <li>Algorithm: <span className="text-ink">AES-256</span></li>
            <li>Phạm vi: <span className="text-ink">Mật khẩu, thanh toán, đơn thuốc</span></li>
            <li>SSL: <span className="text-ink">Hợp lệ đến 31/12/2026</span></li>
            <li className="text-sage">✓ Đang áp dụng</li>
          </ul>
          <Button variant="ghost" className="mt-6">
            Quay vòng khóa
          </Button>
        </Card>

        <Card hoverable={false} icon={<ShieldCheck size={20} />}>
          <h3 className="text-h3 text-ink">Tuân thủ</h3>
          <Pill tone="neutral" className="self-start mt-1 mb-4 text-caption">
            NFR12
          </Pill>
          <ul className="space-y-2 text-body text-ink-soft">
            <li className="text-sage">✓ Luật Dược 2016</li>
            <li className="text-sage">✓ Nghị định 54/2017/NĐ-CP</li>
            <li className="text-sage">✓ Quy chuẩn ATTT</li>
            <li className="text-sage">✓ OWASP Top 10</li>
          </ul>
          <Button variant="link" className="mt-6">
            Xem báo cáo audit
          </Button>
        </Card>
      </div>
    </>
  );
}
