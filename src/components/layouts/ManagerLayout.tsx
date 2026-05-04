import { LayoutDashboard, Package, ShoppingBag, Boxes, BarChart3 } from 'lucide-react';
import { currentUser } from '../../data';
import SidebarLayout, { type SidebarNavItem } from './SidebarLayout';

const NAV: SidebarNavItem[] = [
  { to: '/manager', label: 'Tổng quan', icon: LayoutDashboard, end: true },
  { to: '/manager/products', label: 'Sản phẩm', icon: Package },
  { to: '/manager/orders', label: 'Đơn hàng', icon: ShoppingBag },
  { to: '/manager/inventory', label: 'Kho hàng', icon: Boxes },
  { to: '/manager/reports', label: 'Báo cáo', icon: BarChart3 },
];

export default function ManagerLayout() {
  const user = currentUser.manager;
  return (
    <SidebarLayout
      homePath="/manager"
      roleLabel="Quản lý"
      navItems={NAV}
      userName={user.name}
      userMeta={user.branchId ? `Chi nhánh ${user.branchId}` : 'Toàn hệ thống'}
    />
  );
}
