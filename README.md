# PharmacyOnline — UI PoC Demo

> Đồ án môn Phân tích & Quản lý Yêu cầu — IUH — Nhóm 23

Bản demo UI tĩnh cho hệ thống nhà thuốc trực tuyến PharmacyOnline. 24 màn hình, 4 vai trò người dùng, đáp ứng 14 use case + 23 FR + 12 NFR + 12 BR từ tài liệu phân tích yêu cầu.

## Bắt đầu

```bash
pnpm install
pnpm dev
```

Mở http://localhost:5173

Production build:

```bash
pnpm build
pnpm preview
```

## Tổng quan kỹ thuật

- **Vite 6** + **React 18** + **TypeScript**
- **Tailwind CSS 3** với design tokens theo Meridian "Clinical Trust"
- **React Router v6** — 24 routes
- **Recharts** — biểu đồ Manager Dashboard và Reports
- **Lucide** — icon library (stroke 2)
- **Fonts:** Be Vietnam Pro (sans) + Fraunces (serif) — chọn theo độ thân thiện với dấu tiếng Việt

## Demo

Sử dụng **Role Switcher** ở góc dưới-phải để nhảy giữa 4 vai trò:

| Vai trò | Người dùng | Landing page |
|---|---|---|
| Khách hàng | Trần Minh Hoàng | `/` |
| Dược sĩ | Lê Văn Bình | `/staff` |
| Quản lý | Phạm Văn Long | `/manager` |
| Admin | Nguyễn Văn Hùng | `/admin` |

## Cấu trúc

```
src/
├── components/
│   ├── primitives/   # 8 component cơ sở (Button, Card, Pill, Stat, Input, Badge, Table, Section)
│   ├── layouts/      # 5 layouts (Auth, Customer, Pharmacist, Manager, Admin) + SidebarLayout
│   └── shared/       # RoleSwitcher, ProductImage
├── data/             # 11 file mock data tiếng Việt từ PDF
├── lib/              # format helpers (VND, ngày giờ, time-ago)
├── pages/
│   ├── shared/       # Login, Register, ForgotPassword
│   ├── customer/     # 9 màn (Homepage, Products, Cart, Checkout, Orders, Consultation...)
│   ├── pharmacist/   # 5 màn (Dashboard, OrderQueue, OrderQueueDetail, PrescriptionReview, Notifications)
│   ├── manager/      # 5 màn (Dashboard, Products, Orders, Inventory, Reports)
│   └── admin/        # 3 màn (Users, Roles, Logs)
└── styles/           # globals.css với CSS variables Meridian
```

## Lưu ý

Đây là **UI tĩnh** — không có backend, không có business logic thực tế. Mock data hard-coded trong `src/data/`. Mọi CRUD đều visual-only.

Production sẽ tích hợp:
- Backend Node.js / Express + PostgreSQL
- WebSocket cho thông báo realtime (FR17)
- Object storage cho ảnh đơn thuốc (FR08)
- Cổng thanh toán MoMo / ZaloPay / VNPay (BR05)

## Mapping requirements → màn hình

Xem `plan/SCREEN_INVENTORY.md` và `plan/REQUIREMENTS_MAPPING.md`.
