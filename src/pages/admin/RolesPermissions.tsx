import { useState } from 'react';
import { Check, Minus, FileSpreadsheet } from 'lucide-react';
import {
  Button,
  Card,
  Pill,
  Table,
  THead,
  TH,
  TBody,
  TR,
  TD,
} from '../../components/primitives';
import { customers, staff, managers, admins, ROLES, type RoleId } from '../../data';

const TABS = ['ROLES', 'MATRIX', 'AUDIT'] as const;
type Tab = (typeof TABS)[number];

const TAB_LABELS: Record<Tab, string> = {
  ROLES: 'Vai trò',
  MATRIX: 'Ma trận quyền',
  AUDIT: 'Lịch sử thay đổi',
};

const ROLE_PERMISSIONS: Record<RoleId, string[]> = {
  CUSTOMER: [
    'Xem sản phẩm',
    'Đặt hàng',
    'Theo dõi đơn của mình',
    'Hủy đơn (BR07)',
    'Tải đơn thuốc',
    'Tư vấn dược sĩ',
    'Đánh giá sản phẩm',
    'Quản lý hồ sơ cá nhân',
  ],
  PHARMACIST: [
    'Xem hàng đợi đơn',
    'Xác nhận đơn hàng',
    'Từ chối đơn (kèm lý do)',
    'Duyệt đơn thuốc kê đơn (BR01)',
    'Trả lời tư vấn',
    'Cập nhật trạng thái giao hàng',
    'Xem cảnh báo tồn kho (BR03)',
    'Xem cảnh báo HSD (BR04)',
  ],
  MANAGER: [
    'Toàn bộ quyền dược sĩ',
    'Quản lý sản phẩm',
    'Quản lý tồn kho đa chi nhánh (BR12)',
    'Hủy / hoàn tiền đơn ở mọi trạng thái',
    'Xem báo cáo doanh thu',
    'Xem báo cáo nhân viên',
    'Xuất file Excel/PDF',
    'Quản lý nhân viên trong chi nhánh',
  ],
  ADMIN: [
    'Toàn bộ quyền quản lý',
    'Quản lý người dùng (FR21)',
    'Cấu hình phân quyền (BR08)',
    'Xem nhật ký hệ thống (FR22)',
    'Cấu hình bảo mật (BR11)',
    'Quản lý sao lưu (BR10)',
    'Truy cập mọi chi nhánh',
    'Xóa người dùng',
  ],
};

const ROLE_COUNT: Record<RoleId, number> = {
  CUSTOMER: customers.length,
  PHARMACIST: staff.length,
  MANAGER: managers.length,
  ADMIN: admins.length,
};

const PERMISSION_MATRIX: { fn: string; perms: Record<RoleId, boolean> }[] = [
  { fn: 'Xem sản phẩm', perms: { CUSTOMER: true, PHARMACIST: true, MANAGER: true, ADMIN: true } },
  { fn: 'Đặt hàng', perms: { CUSTOMER: true, PHARMACIST: false, MANAGER: false, ADMIN: false } },
  { fn: 'Xác nhận đơn', perms: { CUSTOMER: false, PHARMACIST: true, MANAGER: true, ADMIN: true } },
  { fn: 'Duyệt đơn kê đơn', perms: { CUSTOMER: false, PHARMACIST: true, MANAGER: true, ADMIN: true } },
  { fn: 'Hủy đơn (mọi trạng thái)', perms: { CUSTOMER: false, PHARMACIST: false, MANAGER: true, ADMIN: true } },
  { fn: 'Quản lý sản phẩm', perms: { CUSTOMER: false, PHARMACIST: false, MANAGER: true, ADMIN: true } },
  { fn: 'Quản lý tồn kho', perms: { CUSTOMER: false, PHARMACIST: false, MANAGER: true, ADMIN: true } },
  { fn: 'Báo cáo doanh thu', perms: { CUSTOMER: false, PHARMACIST: false, MANAGER: true, ADMIN: true } },
  { fn: 'Quản lý người dùng', perms: { CUSTOMER: false, PHARMACIST: false, MANAGER: false, ADMIN: true } },
  { fn: 'Phân quyền', perms: { CUSTOMER: false, PHARMACIST: false, MANAGER: false, ADMIN: true } },
  { fn: 'Cấu hình hệ thống', perms: { CUSTOMER: false, PHARMACIST: false, MANAGER: false, ADMIN: true } },
  { fn: 'Xem nhật ký', perms: { CUSTOMER: false, PHARMACIST: false, MANAGER: true, ADMIN: true } },
];

const AUDIT_LOG = [
  { time: '20:30 · 03/05/2026', actor: 'Nguyễn Văn Hùng', action: "Thêm quyền 'Báo cáo' cho vai trò Quản lý" },
  { time: '14:15 · 02/05/2026', actor: 'Trần Minh Khoa', action: 'Tạo người dùng mới: Lê Hoàng Nam (Admin)' },
  { time: '11:00 · 01/05/2026', actor: 'Nguyễn Văn Hùng', action: "Gỡ quyền 'Xóa sản phẩm' khỏi vai trò Dược sĩ" },
  { time: '09:45 · 30/04/2026', actor: 'Trần Minh Khoa', action: 'Tạm khóa tài khoản test sau 3 lần đăng nhập sai (BR02)' },
  { time: '15:20 · 29/04/2026', actor: 'Nguyễn Văn Hùng', action: 'Cập nhật mô tả vai trò Quản lý' },
];

const ROLE_ORDER: RoleId[] = ['CUSTOMER', 'PHARMACIST', 'MANAGER', 'ADMIN'];

export default function RolesPermissions() {
  const [activeTab, setActiveTab] = useState<Tab>('ROLES');

  return (
    <>
      <header className="mb-8">
        <h2 className="font-serif text-h3-lg text-ink">Phân quyền hệ thống</h2>
        <p className="text-body text-ink-soft mt-2">4 vai trò · BR08 áp dụng RBAC (Role-Based Access Control).</p>
      </header>

      <Pill className="mb-8">BR08 · Hệ thống áp dụng RBAC theo 4 vai trò chuẩn</Pill>

      <div className="flex gap-2 mb-8">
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
          </button>
        ))}
      </div>

      {activeTab === 'ROLES' && (
        <div className="grid grid-cols-2 gap-4">
          {ROLE_ORDER.map((r) => (
            <Card key={r} hoverable={false}>
              <p className="text-eyebrow uppercase text-sage mb-2">Vai trò</p>
              <h3 className="font-serif text-h3-lg text-ink">{ROLES[r]}</h3>
              <p className="text-caption text-ink-soft mt-2 mb-6">
                {ROLE_COUNT[r]} người dùng có vai trò này
              </p>
              <ul className="space-y-2">
                {ROLE_PERMISSIONS[r].slice(0, 5).map((perm) => (
                  <li key={perm} className="flex items-start gap-2 text-body text-ink">
                    <Check size={16} className="text-sage mt-1 shrink-0" />
                    {perm}
                  </li>
                ))}
                {ROLE_PERMISSIONS[r].length > 5 && (
                  <li className="text-caption text-ink-soft pl-6">
                    Xem thêm {ROLE_PERMISSIONS[r].length - 5} quyền...
                  </li>
                )}
              </ul>
              <Button variant="link" className="mt-6">
                Chỉnh sửa quyền
              </Button>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'MATRIX' && (
        <>
          <div className="flex justify-end mb-4">
            <Button variant="ghost">
              <FileSpreadsheet size={16} /> Xuất Excel
            </Button>
          </div>
          <Table>
            <THead>
              <TH>Chức năng</TH>
              {ROLE_ORDER.map((r) => (
                <TH key={r} className="text-center">
                  {ROLES[r]}
                </TH>
              ))}
            </THead>
            <TBody>
              {PERMISSION_MATRIX.map((row) => (
                <TR key={row.fn}>
                  <TD>{row.fn}</TD>
                  {ROLE_ORDER.map((r) => (
                    <TD key={r} className="!text-center">
                      {row.perms[r] ? (
                        <Check size={18} className="text-sage inline-block" />
                      ) : (
                        <Minus size={18} className="text-line inline-block" />
                      )}
                    </TD>
                  ))}
                </TR>
              ))}
            </TBody>
          </Table>
        </>
      )}

      {activeTab === 'AUDIT' && (
        <div className="space-y-3">
          {AUDIT_LOG.map((log, i) => (
            <Card key={i} hoverable={false} className="!min-h-0">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-body text-ink">{log.action}</p>
                  <p className="text-caption text-ink-soft mt-1">
                    Thực hiện bởi <span className="text-ink">{log.actor}</span>
                  </p>
                </div>
                <p className="text-caption text-ink-soft whitespace-nowrap">{log.time}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
