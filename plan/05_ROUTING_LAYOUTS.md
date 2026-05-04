# Phase 05 — Routing & Layouts

> **Goal:** Cài React Router, dựng 4 layout theo role (Customer / Pharmacist / Manager / Admin), tạo Role Switcher để demo có thể nhảy giữa các vai trò chỉ bằng 1 click.
> **Prerequisites:** Phase 04 hoàn thành
> **Estimated time:** 0.5 ngày

---

## Deliverables

- `src/App.jsx` chứa toàn bộ route table
- 4 layout components: `CustomerLayout`, `PharmacistLayout`, `ManagerLayout`, `AdminLayout`
- 1 shared layout `AuthLayout` cho login/register/forgot-password
- `RoleSwitcher` component — dev tool nhảy giữa role
- Tất cả 24 màn hình có route — chỉ cần là placeholder `<div>Coming soon</div>` để test navigation

## Route Map

```
/                         → CustomerLayout > Homepage
/login                    → AuthLayout > Login
/register                 → AuthLayout > Register
/forgot-password          → AuthLayout > ForgotPassword

# Customer
/products                 → CustomerLayout > ProductListing
/products/:id             → CustomerLayout > ProductDetail
/cart                     → CustomerLayout > Cart
/checkout                 → CustomerLayout > Checkout
/checkout/prescription    → CustomerLayout > PrescriptionUpload
/orders                   → CustomerLayout > OrderHistory
/orders/:id               → CustomerLayout > OrderTracking
/consultation             → CustomerLayout > ConsultationChat

# Pharmacist
/staff                    → PharmacistLayout > StaffDashboard
/staff/orders             → PharmacistLayout > OrderQueue
/staff/orders/:id         → PharmacistLayout > OrderQueueDetail
/staff/prescriptions      → PharmacistLayout > PrescriptionReview
/staff/notifications      → PharmacistLayout > NotificationsPanel

# Manager
/manager                  → ManagerLayout > ManagerDashboard
/manager/products         → ManagerLayout > ProductManagement
/manager/orders           → ManagerLayout > OrderManagement
/manager/inventory        → ManagerLayout > InventoryManagement
/manager/reports          → ManagerLayout > Reports

# Admin
/admin                    → AdminLayout > UserManagement
/admin/roles              → AdminLayout > RolesPermissions
/admin/logs               → AdminLayout > SystemLogs
```

**Tổng:** 24 routes (3 shared + 9 customer + 5 pharmacist + 5 manager + 3 admin = 25, nhưng `/` và homepage trùng nên thực = 24 unique screens).

---

## Steps

### Step 5.1 — `App.jsx` với Routes

```jsx
// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RoleSwitcher from './components/shared/RoleSwitcher';

// Layouts
import CustomerLayout from './components/layouts/CustomerLayout';
import PharmacistLayout from './components/layouts/PharmacistLayout';
import ManagerLayout from './components/layouts/ManagerLayout';
import AdminLayout from './components/layouts/AdminLayout';
import AuthLayout from './components/layouts/AuthLayout';

// Shared pages
import Login from './pages/shared/Login';
import Register from './pages/shared/Register';
import ForgotPassword from './pages/shared/ForgotPassword';

// Customer pages
import Homepage from './pages/customer/Homepage';
import ProductListing from './pages/customer/ProductListing';
import ProductDetail from './pages/customer/ProductDetail';
import Cart from './pages/customer/Cart';
import Checkout from './pages/customer/Checkout';
import PrescriptionUpload from './pages/customer/PrescriptionUpload';
import OrderHistory from './pages/customer/OrderHistory';
import OrderTracking from './pages/customer/OrderTracking';
import ConsultationChat from './pages/customer/ConsultationChat';

// Pharmacist pages
import StaffDashboard from './pages/pharmacist/StaffDashboard';
import OrderQueue from './pages/pharmacist/OrderQueue';
import OrderQueueDetail from './pages/pharmacist/OrderQueueDetail';
import PrescriptionReview from './pages/pharmacist/PrescriptionReview';
import NotificationsPanel from './pages/pharmacist/NotificationsPanel';

// Manager pages
import ManagerDashboard from './pages/manager/ManagerDashboard';
import ProductManagement from './pages/manager/ProductManagement';
import OrderManagement from './pages/manager/OrderManagement';
import InventoryManagement from './pages/manager/InventoryManagement';
import Reports from './pages/manager/Reports';

// Admin pages
import UserManagement from './pages/admin/UserManagement';
import RolesPermissions from './pages/admin/RolesPermissions';
import SystemLogs from './pages/admin/SystemLogs';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        {/* Customer */}
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/checkout/prescription" element={<PrescriptionUpload />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/orders/:id" element={<OrderTracking />} />
          <Route path="/consultation" element={<ConsultationChat />} />
        </Route>

        {/* Pharmacist */}
        <Route element={<PharmacistLayout />}>
          <Route path="/staff" element={<StaffDashboard />} />
          <Route path="/staff/orders" element={<OrderQueue />} />
          <Route path="/staff/orders/:id" element={<OrderQueueDetail />} />
          <Route path="/staff/prescriptions" element={<PrescriptionReview />} />
          <Route path="/staff/notifications" element={<NotificationsPanel />} />
        </Route>

        {/* Manager */}
        <Route element={<ManagerLayout />}>
          <Route path="/manager" element={<ManagerDashboard />} />
          <Route path="/manager/products" element={<ProductManagement />} />
          <Route path="/manager/orders" element={<OrderManagement />} />
          <Route path="/manager/inventory" element={<InventoryManagement />} />
          <Route path="/manager/reports" element={<Reports />} />
        </Route>

        {/* Admin */}
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<UserManagement />} />
          <Route path="/admin/roles" element={<RolesPermissions />} />
          <Route path="/admin/logs" element={<SystemLogs />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {/* Dev tool — visible at all times */}
      <RoleSwitcher />
    </BrowserRouter>
  );
}
```

### Step 5.2 — Tạo placeholder cho 24 page files

Mỗi file ban đầu chỉ là:

```jsx
// src/pages/customer/Homepage.jsx
export default function Homepage() {
  return (
    <div className="p-section">
      <h1 className="font-serif text-h1 text-ink">Homepage — Coming soon</h1>
      <p className="text-ink-soft mt-4">Sẽ build ở Phase 06</p>
    </div>
  );
}
```

**Mẹo:** Dùng script bash để tạo nhanh 24 files placeholder. Nội dung sẽ replace ở các phase sau.

### Step 5.3 — Layouts

#### `AuthLayout.jsx` — đơn giản nhất

```jsx
// src/components/layouts/AuthLayout.jsx
// Màn login/register: nửa trái form, nửa phải brand image/illustration

import { Outlet, Link } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-bg grid grid-cols-2">
      {/* Left: form */}
      <div className="flex flex-col justify-center px-20 py-12">
        <Link to="/" className="flex items-center gap-3 mb-section">
          <div className="w-7 h-7 rounded-full bg-sage flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-bg" />
          </div>
          <span className="font-serif text-2xl text-ink">PharmacyOnline</span>
        </Link>
        <Outlet />
      </div>

      {/* Right: brand panel */}
      <div className="bg-ink relative overflow-hidden bg-sage-radial flex items-center justify-center p-20">
        <div className="max-w-md">
          <p className="text-eyebrow uppercase text-sage-light mb-6">Nhà thuốc trực tuyến</p>
          <h2 className="font-serif text-h2 text-bg leading-tight">
            Thuốc đến với bạn, <i className="text-sage-light">khi cần.</i>
          </h2>
          <p className="mt-6 text-bg/70 text-lead">
            15 chi nhánh trên toàn quốc · giao hàng trong 2 giờ · dược sĩ tư vấn 24/7.
          </p>
        </div>
      </div>
    </div>
  );
}
```

#### `CustomerLayout.jsx` — top nav + footer

```jsx
// src/components/layouts/CustomerLayout.jsx
import { Outlet, Link, NavLink } from 'react-router-dom';
import { ShoppingCart, User } from 'lucide-react';
import { Button } from '../primitives';

export default function CustomerLayout() {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Sticky nav §5.1 */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-bg/85 border-b border-line">
        <div className="max-w-container mx-auto px-12 py-[18px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-sage flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-bg" />
            </div>
            <span className="font-serif text-xl text-ink">PharmacyOnline</span>
          </Link>

          <nav className="flex items-center gap-8 text-sm text-ink-soft">
            <NavLink to="/products" className={({ isActive }) =>
              isActive ? 'text-ink' : 'hover:text-ink transition-colors'
            }>Sản phẩm</NavLink>
            <NavLink to="/consultation" className={({ isActive }) =>
              isActive ? 'text-ink' : 'hover:text-ink transition-colors'
            }>Tư vấn dược sĩ</NavLink>
            <NavLink to="/orders" className={({ isActive }) =>
              isActive ? 'text-ink' : 'hover:text-ink transition-colors'
            }>Đơn hàng</NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/cart" className="p-2 text-ink-soft hover:text-ink transition-colors">
              <ShoppingCart size={20} />
            </Link>
            <Link to="/login">
              <Button variant="ghost" className="text-sm py-2.5 px-4">Đăng nhập</Button>
            </Link>
            <Link to="/register">
              <Button variant="nav">Đăng ký</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer §5.8 */}
      <footer className="border-t border-line mt-section">
        <div className="max-w-container mx-auto px-12 py-20 grid grid-cols-[2fr_1fr_1fr_1fr] gap-12">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-7 h-7 rounded-full bg-sage flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-bg" />
              </div>
              <span className="font-serif text-xl text-ink">PharmacyOnline</span>
            </Link>
            <p className="text-body text-ink-soft max-w-xs">
              Nhà thuốc trực tuyến — giao hàng tận nơi, dược sĩ tư vấn 24/7.
            </p>
          </div>
          <FooterColumn title="Sản phẩm" links={[
            { label: 'Tìm thuốc', to: '/products' },
            { label: 'Đơn kê đơn', to: '/checkout/prescription' },
            { label: 'Tư vấn dược sĩ', to: '/consultation' },
          ]} />
          <FooterColumn title="Công ty" links={[
            { label: 'Về chúng tôi', to: '#' },
            { label: '15 chi nhánh', to: '#' },
            { label: 'Tuyển dụng', to: '#' },
          ]} />
          <FooterColumn title="Hỗ trợ" links={[
            { label: 'Câu hỏi thường gặp', to: '#' },
            { label: 'Chính sách giao hàng', to: '#' },
            { label: 'Liên hệ', to: '#' },
          ]} />
        </div>
        <div className="border-t border-line">
          <div className="max-w-container mx-auto px-12 py-8 flex justify-between text-caption text-ink-soft">
            <p>© 2026 PharmacyOnline. Đã đăng ký với Bộ Y tế.</p>
            <p>Giấy phép kinh doanh dược: GPKD-HCM-2024-0451</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="text-eyebrow uppercase text-ink-soft mb-4">{title}</p>
      <ul className="space-y-3">
        {links.map(l => (
          <li key={l.label}>
            <Link to={l.to} className="text-body text-ink hover:text-sage transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

#### `PharmacistLayout.jsx` / `ManagerLayout.jsx` / `AdminLayout.jsx` — sidebar layout

Internal tools dùng layout sidebar trái + main content, density vừa phải. Tất cả 3 layouts theo cùng template, chỉ khác nav items.

```jsx
// src/components/layouts/PharmacistLayout.jsx (mẫu — Manager/Admin clone với data khác)
import { Outlet, Link, NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, FileText, Bell, LogOut } from 'lucide-react';
import { currentUser } from '../../data';

const NAV_ITEMS = [
  { to: '/staff', label: 'Tổng quan', icon: LayoutDashboard, end: true },
  { to: '/staff/orders', label: 'Đơn hàng', icon: ShoppingBag },
  { to: '/staff/prescriptions', label: 'Đơn kê đơn', icon: FileText },
  { to: '/staff/notifications', label: 'Thông báo', icon: Bell },
];

export default function PharmacistLayout() {
  const user = currentUser.pharmacist;

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Sidebar */}
      <aside className="w-64 bg-surface border-r border-line flex flex-col py-6">
        <Link to="/staff" className="flex items-center gap-3 px-6 mb-12">
          <div className="w-7 h-7 rounded-full bg-sage flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-bg" />
          </div>
          <span className="font-serif text-lg text-ink">PharmacyOnline</span>
        </Link>

        <p className="text-eyebrow uppercase text-ink-soft px-6 mb-3">Dược sĩ</p>

        <nav className="flex-1 px-3">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-3 rounded-card text-body transition-colors
                  ${isActive ? 'bg-mint text-sage' : 'text-ink-soft hover:text-ink hover:bg-mint/40'}
                `}
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="px-6 pt-6 border-t border-line">
          <p className="text-caption text-ink-soft mb-1">{user.shift} · {user.branchName}</p>
          <p className="text-body text-ink mb-4">{user.name}</p>
          <Link to="/login" className="flex items-center gap-2 text-caption text-ink-soft hover:text-sage transition-colors">
            <LogOut size={14} />
            Đăng xuất
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 px-12 py-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
```

**`ManagerLayout.jsx`:** Same template, nav items:
- `/manager` → Tổng quan
- `/manager/products` → Sản phẩm
- `/manager/orders` → Đơn hàng
- `/manager/inventory` → Kho hàng
- `/manager/reports` → Báo cáo

**`AdminLayout.jsx`:** Same template, nav items:
- `/admin` → Người dùng
- `/admin/roles` → Phân quyền
- `/admin/logs` → Nhật ký hệ thống

### Step 5.4 — `RoleSwitcher` (dev tool)

Cố định ở góc dưới-phải, luôn visible. Cho phép demo nhảy giữa 4 vai trò.

```jsx
// src/components/shared/RoleSwitcher.jsx
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { ChevronDown, Users } from 'lucide-react';

const ROLES = [
  { key: 'customer', label: 'Khách hàng', path: '/', user: 'Trần Minh Hoàng' },
  { key: 'pharmacist', label: 'Dược sĩ', path: '/staff', user: 'Lê Văn Bình' },
  { key: 'manager', label: 'Quản lý', path: '/manager', user: 'Phạm Văn Long' },
  { key: 'admin', label: 'Admin', path: '/admin', user: 'Nguyễn Văn Hùng' },
];

export default function RoleSwitcher() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Detect current role from path
  const currentRole =
    location.pathname.startsWith('/admin') ? ROLES[3] :
    location.pathname.startsWith('/manager') ? ROLES[2] :
    location.pathname.startsWith('/staff') ? ROLES[1] :
    ROLES[0];

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {open && (
        <div className="mb-2 bg-surface border border-line rounded-card shadow-card-hover p-2 w-64">
          <p className="text-eyebrow uppercase text-ink-soft px-3 py-2">Đổi vai trò (demo)</p>
          {ROLES.map(role => (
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
```

**Behavior:**
- Bottom-right pill, luôn visible trên mọi màn
- Click → mở dropdown 4 vai trò
- Click vai trò → navigate tới landing page của role đó
- Highlight vai trò hiện tại

---

## Vietnamese Content

| Trang | Vietnamese label |
|---|---|
| Customer nav | Sản phẩm, Tư vấn dược sĩ, Đơn hàng |
| Pharmacist nav | Tổng quan, Đơn hàng, Đơn kê đơn, Thông báo |
| Manager nav | Tổng quan, Sản phẩm, Đơn hàng, Kho hàng, Báo cáo |
| Admin nav | Người dùng, Phân quyền, Nhật ký hệ thống |
| Footer | Sản phẩm, Công ty, Hỗ trợ |
| Auth panel | "Thuốc đến với bạn, khi cần" |

## Verification Checklist

- [ ] `npm run dev` mở `/` → CustomerLayout với Homepage placeholder
- [ ] Navigate đến `/products`, `/cart`, `/orders` → cùng layout, content khác
- [ ] Navigate đến `/staff` → PharmacistLayout (sidebar trái khác)
- [ ] Navigate đến `/manager` → ManagerLayout (sidebar khác)
- [ ] Navigate đến `/admin` → AdminLayout (sidebar khác)
- [ ] Navigate đến `/login` → AuthLayout (split 2 columns)
- [ ] RoleSwitcher hiện ở góc dưới phải mọi màn
- [ ] Click RoleSwitcher → dropdown hiện, click "Quản lý" → nhảy `/manager`
- [ ] Active nav item highlight đúng (bg mint, text sage)
- [ ] Logo + footer hiển thị đúng trên mọi customer page
- [ ] 24 routes đều render placeholder không lỗi 404
- [ ] Sticky nav backdrop blur hoạt động khi scroll
- [ ] Tiếng Việt nav labels render đúng dấu

## Output sau Phase 05

```
src/
├── App.jsx                            ← full route table
├── components/
│   ├── layouts/
│   │   ├── AuthLayout.jsx
│   │   ├── CustomerLayout.jsx
│   │   ├── PharmacistLayout.jsx
│   │   ├── ManagerLayout.jsx
│   │   └── AdminLayout.jsx
│   └── shared/
│       └── RoleSwitcher.jsx
└── pages/
    ├── shared/         ← 3 placeholder
    ├── customer/       ← 9 placeholder
    ├── pharmacist/     ← 5 placeholder
    ├── manager/        ← 5 placeholder
    └── admin/          ← 3 placeholder
```

Tổng 25 page files (3+9+5+5+3 — note: customer có 9, pharmacist có 5 vì OrderQueueDetail dùng cùng `/staff/orders/:id`).

→ Sang **Phase 06 — Customer Module**.
