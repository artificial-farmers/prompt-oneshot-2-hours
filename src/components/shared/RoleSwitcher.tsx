import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { ChevronDown, Users } from 'lucide-react';

type RoleEntry = { key: string; label: string; path: string; user: string };

const ROLES: RoleEntry[] = [
  { key: 'customer', label: 'Khách hàng', path: '/', user: 'Trần Minh Hoàng' },
  { key: 'pharmacist', label: 'Dược sĩ', path: '/staff', user: 'Lê Văn Bình' },
  { key: 'manager', label: 'Quản lý', path: '/manager', user: 'Phạm Văn Long' },
  { key: 'admin', label: 'Admin', path: '/admin', user: 'Nguyễn Văn Hùng' },
];

export default function RoleSwitcher() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const currentRole = location.pathname.startsWith('/admin')
    ? ROLES[3]
    : location.pathname.startsWith('/manager')
      ? ROLES[2]
      : location.pathname.startsWith('/staff')
        ? ROLES[1]
        : ROLES[0];

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {open && (
        <div className="mb-2 bg-surface border border-line rounded-card shadow-card-hover p-2 w-64">
          <p className="text-eyebrow uppercase text-ink-soft px-3 py-2">Đổi vai trò (demo)</p>
          {ROLES.map((role) => (
            <Link
              key={role.key}
              to={role.path}
              onClick={() => setOpen(false)}
              className={`block px-3 py-3 rounded-card transition-colors ${
                role.key === currentRole.key ? 'bg-mint' : 'hover:bg-mint/40'
              }`}
            >
              <p className="text-body text-ink">{role.label}</p>
              <p className="text-caption text-ink-soft">{role.user}</p>
            </Link>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="bg-ink text-bg rounded-pill px-5 py-3 flex items-center gap-2 shadow-card-hover hover:bg-sage transition-colors"
      >
        <Users size={16} />
        <span className="text-sm">{currentRole.label}</span>
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
}
