import { Users, ShieldCheck, ScrollText } from 'lucide-react';
import { currentUser } from '../../data';
import SidebarLayout, { type SidebarNavItem } from './SidebarLayout';

const NAV: SidebarNavItem[] = [
  { to: '/admin', label: 'Người dùng', icon: Users, end: true },
  { to: '/admin/roles', label: 'Phân quyền', icon: ShieldCheck },
  { to: '/admin/logs', label: 'Nhật ký hệ thống', icon: ScrollText },
];

export default function AdminLayout() {
  const user = currentUser.admin;
  return (
    <SidebarLayout
      homePath="/admin"
      roleLabel="Quản trị hệ thống"
      navItems={NAV}
      userName={user.name}
      userMeta="Quyền cao nhất"
    />
  );
}
