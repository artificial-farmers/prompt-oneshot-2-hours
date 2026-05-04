import { Outlet, Link, NavLink } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Button } from '../primitives';

type FooterLink = { label: string; to: string };

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <p className="text-eyebrow uppercase text-ink-soft mb-4">{title}</p>
      <ul className="space-y-3">
        {links.map((l) => (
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

export default function CustomerLayout() {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-bg/85 border-b border-line">
        <div className="max-w-container mx-auto px-12 py-[18px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-sage flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-bg" />
            </div>
            <span className="font-serif text-xl text-ink">PharmacyOnline</span>
          </Link>

          <nav className="flex items-center gap-8 text-sm text-ink-soft">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? 'text-ink' : 'hover:text-ink transition-colors'
              }
            >
              Sản phẩm
            </NavLink>
            <NavLink
              to="/consultation"
              className={({ isActive }) =>
                isActive ? 'text-ink' : 'hover:text-ink transition-colors'
              }
            >
              Tư vấn dược sĩ
            </NavLink>
            <NavLink
              to="/orders"
              className={({ isActive }) =>
                isActive ? 'text-ink' : 'hover:text-ink transition-colors'
              }
            >
              Đơn hàng
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/cart" className="p-2 text-ink-soft hover:text-ink transition-colors">
              <ShoppingCart size={20} />
            </Link>
            <Link to="/login">
              <Button variant="ghost" className="text-sm py-2.5 px-4">
                Đăng nhập
              </Button>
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
          <FooterColumn
            title="Sản phẩm"
            links={[
              { label: 'Tìm thuốc', to: '/products' },
              { label: 'Đơn kê đơn', to: '/checkout/prescription' },
              { label: 'Tư vấn dược sĩ', to: '/consultation' },
            ]}
          />
          <FooterColumn
            title="Công ty"
            links={[
              { label: 'Về chúng tôi', to: '#' },
              { label: '15 chi nhánh', to: '#' },
              { label: 'Tuyển dụng', to: '#' },
            ]}
          />
          <FooterColumn
            title="Hỗ trợ"
            links={[
              { label: 'Câu hỏi thường gặp', to: '#' },
              { label: 'Chính sách giao hàng', to: '#' },
              { label: 'Liên hệ', to: '#' },
            ]}
          />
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
