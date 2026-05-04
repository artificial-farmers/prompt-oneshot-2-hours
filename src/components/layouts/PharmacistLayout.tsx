import { LayoutDashboard, ShoppingBag, FileText, Bell } from 'lucide-react';
import { currentUser } from '../../data';
import SidebarLayout, { type SidebarNavItem } from './SidebarLayout';

const NAV: SidebarNavItem[] = [
  { to: '/staff', label: 'Tổng quan', icon: LayoutDashboard, end: true },
  { to: '/staff/orders', label: 'Đơn hàng', icon: ShoppingBag },
  { to: '/staff/prescriptions', label: 'Đơn kê đơn', icon: FileText },
  { to: '/staff/notifications', label: 'Thông báo', icon: Bell },
];

export default function PharmacistLayout() {
  const user = currentUser.pharmacist;
  return (
    <SidebarLayout
      homePath="/staff"
      roleLabel="Dược sĩ"
      navItems={NAV}
      userName={user.name}
      userMeta={`Ca ${user.shift} · ${user.branchName}`}
    />
  );
}
