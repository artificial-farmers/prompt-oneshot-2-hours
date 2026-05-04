import { Outlet, Link, NavLink } from 'react-router-dom';
import { LogOut, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export type SidebarNavItem = {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
};

type SidebarLayoutProps = {
  homePath: string;
  roleLabel: string;
  navItems: SidebarNavItem[];
  userName: string;
  userMeta: ReactNode;
};

export default function SidebarLayout({
  homePath,
  roleLabel,
  navItems,
  userName,
  userMeta,
}: SidebarLayoutProps) {
  return (
    <div className="min-h-screen bg-bg flex">
      <aside className="w-64 bg-surface border-r border-line flex flex-col py-6 sticky top-0 h-screen">
        <Link to={homePath} className="flex items-center gap-3 px-6 mb-12">
          <div className="w-7 h-7 rounded-full bg-sage flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-bg" />
          </div>
          <span className="font-serif text-lg text-ink">PharmacyOnline</span>
        </Link>

        <p className="text-eyebrow uppercase text-ink-soft px-6 mb-3">{roleLabel}</p>

        <nav className="flex-1 px-3 flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-card text-body transition-colors ${
                    isActive
                      ? 'bg-mint text-sage'
                      : 'text-ink-soft hover:text-ink hover:bg-mint/40'
                  }`
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="px-6 pt-6 border-t border-line">
          <div className="text-caption text-ink-soft mb-1">{userMeta}</div>
          <p className="text-body text-ink mb-4">{userName}</p>
          <Link
            to="/login"
            className="flex items-center gap-2 text-caption text-ink-soft hover:text-sage transition-colors"
          >
            <LogOut size={14} />
            Đăng xuất
          </Link>
        </div>
      </aside>

      <main className="flex-1 px-12 py-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
