import { useState } from 'react';
import { Plus, MoreVertical } from 'lucide-react';
import {
  Button,
  Card,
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
  customers,
  staff,
  managers,
  admins,
  branches,
  ROLES,
  type RoleId,
} from '../../data';
import { formatVNDate } from '../../lib/format';

type AnyUserRow = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: RoleId;
  branch?: string;
  createdAt: string;
};

const ROLE_TONE: Record<RoleId, BadgeTone> = {
  CUSTOMER: 'neutral',
  PHARMACIST: 'pending',
  MANAGER: 'shipping',
  ADMIN: 'delivered',
};

export default function UserManagement() {
  const [showModal, setShowModal] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const allRows: AnyUserRow[] = [
    ...customers.map((c) => ({
      id: c.id,
      name: c.name,
      email: c.email,
      phone: c.phone,
      role: c.role,
      createdAt: c.createdAt,
    })),
    ...staff.map((s) => ({
      id: s.id,
      name: s.name,
      email: s.email,
      role: s.role,
      branch: s.branchName,
      createdAt: s.createdAt,
    })),
    ...managers.map((m) => ({
      id: m.id,
      name: m.name,
      email: m.email,
      role: m.role,
      branch: m.branchId
        ? branches.find((b) => b.id === m.branchId)?.name
        : 'Toàn hệ thống',
      createdAt: '2024-01-01',
    })),
    ...admins.map((a) => ({
      id: a.id,
      name: a.name,
      email: a.email,
      role: a.role,
      createdAt: '2024-01-01',
    })),
  ];

  return (
    <>
      <header className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="font-serif text-h3-lg text-ink">Quản lý người dùng</h2>
          <p className="text-body text-ink-soft mt-2">
            {allRows.length} người dùng · 4 vai trò (FR21)
          </p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus size={16} /> Thêm người dùng
        </Button>
      </header>

      <div className="mb-8">
        <StatStrip
          stats={[
            { number: customers.length.toString(), label: 'Khách hàng' },
            { number: staff.length.toString(), label: 'Dược sĩ / Nhân viên' },
            { number: managers.length.toString(), label: 'Quản lý' },
            { number: admins.length.toString(), label: 'Admin' },
          ]}
        />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Input id="search" placeholder="Tìm theo tên, email, SĐT..." />
        <Select
          id="role"
          options={[
            { value: 'all', label: 'Tất cả vai trò' },
            { value: 'CUSTOMER', label: 'Khách hàng' },
            { value: 'PHARMACIST', label: 'Dược sĩ' },
            { value: 'MANAGER', label: 'Quản lý' },
            { value: 'ADMIN', label: 'Admin' },
          ]}
        />
        <Select
          id="status"
          options={[
            { value: 'active', label: 'Hoạt động' },
            { value: 'locked', label: 'Tạm khóa' },
            { value: 'deleted', label: 'Đã xóa' },
          ]}
        />
      </div>

      <Table>
        <THead>
          <TH>Tên</TH>
          <TH>Email</TH>
          <TH>SĐT</TH>
          <TH>Vai trò</TH>
          <TH>Chi nhánh</TH>
          <TH>Tạo lúc</TH>
          <TH>Trạng thái</TH>
          <TH></TH>
        </THead>
        <TBody>
          {allRows.map((u) => (
            <TR key={u.id}>
              <TD>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-mint flex items-center justify-center text-sage font-medium text-sm">
                    {u.name.charAt(0)}
                  </div>
                  <div>
                    <p>{u.name}</p>
                    <p className="text-caption text-ink-soft">{u.id}</p>
                  </div>
                </div>
              </TD>
              <TD className="text-caption text-ink-soft">{u.email}</TD>
              <TD className="text-caption text-ink-soft">{u.phone ?? '—'}</TD>
              <TD>
                <Badge tone={ROLE_TONE[u.role]}>{ROLES[u.role]}</Badge>
              </TD>
              <TD className="text-caption">{u.branch ?? '—'}</TD>
              <TD className="text-caption text-ink-soft">{formatVNDate(u.createdAt)}</TD>
              <TD>
                <Badge tone="delivered">Hoạt động</Badge>
              </TD>
              <TD>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenMenu(openMenu === u.id ? null : u.id)}
                    className="p-2 text-ink-soft hover:text-sage transition-colors"
                  >
                    <MoreVertical size={16} />
                  </button>
                  {openMenu === u.id && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-surface border border-line rounded-card shadow-card-hover z-10 p-1">
                      <button className="w-full text-left px-3 py-2 rounded text-caption text-ink hover:bg-mint/40">
                        Xem chi tiết
                      </button>
                      <button className="w-full text-left px-3 py-2 rounded text-caption text-ink hover:bg-mint/40">
                        Chỉnh sửa
                      </button>
                      <button className="w-full text-left px-3 py-2 rounded text-caption text-ink hover:bg-mint/40">
                        Đặt lại mật khẩu
                      </button>
                      <button className="w-full text-left px-3 py-2 rounded text-caption text-ink hover:bg-mint/40">
                        Tạm khóa tài khoản
                      </button>
                      <div className="h-px bg-line my-1" />
                      <button className="w-full text-left px-3 py-2 rounded text-caption text-red-500 hover:bg-red-50">
                        Xóa
                      </button>
                    </div>
                  )}
                </div>
              </TD>
            </TR>
          ))}
        </TBody>
      </Table>

      {showModal && (
        <div
          className="fixed inset-0 bg-ink/40 flex items-center justify-center z-[200] p-8"
          onClick={() => setShowModal(false)}
        >
          <Card hoverable={false} className="!min-h-0 max-w-2xl w-full">
            <div onClick={(e) => e.stopPropagation()}>
              <h3 className="font-serif text-h3-lg text-ink mb-6">Thêm người dùng mới</h3>
              <div className="grid grid-cols-2 gap-4">
                <Input id="n" label="Họ và tên" placeholder="Nguyễn Văn A" />
                <Input id="e" label="Email" placeholder="email@pharmacyonline.vn" />
                <Input id="p" label="Số điện thoại" placeholder="0901234567" />
                <Select
                  id="r"
                  label="Vai trò"
                  options={[
                    { value: 'CUSTOMER', label: 'Khách hàng' },
                    { value: 'PHARMACIST', label: 'Dược sĩ' },
                    { value: 'MANAGER', label: 'Quản lý' },
                    { value: 'ADMIN', label: 'Admin' },
                  ]}
                />
                <Select
                  id="b"
                  label="Chi nhánh (nếu Dược sĩ / Quản lý)"
                  options={branches.map((b) => ({ value: b.id, label: b.name }))}
                  className="col-span-2"
                />
                <Input
                  id="pwd"
                  label="Mật khẩu tạm thời"
                  placeholder="Sẽ gửi qua email"
                  className="col-span-2"
                />
                <label className="col-span-2 flex items-center gap-2 text-caption text-ink-soft mt-2">
                  <input type="checkbox" defaultChecked className="accent-sage" />
                  Yêu cầu đổi mật khẩu lần đăng nhập đầu (BR02)
                </label>
              </div>
              <div className="flex gap-3 mt-8">
                <Button onClick={() => setShowModal(false)} className="flex-1">
                  Lưu người dùng
                </Button>
                <Button variant="ghost" onClick={() => setShowModal(false)} className="flex-1">
                  Hủy
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
