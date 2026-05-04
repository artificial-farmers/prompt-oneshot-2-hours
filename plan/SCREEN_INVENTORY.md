# Screen Inventory — 24 màn hình

> Tham chiếu nhanh khi build. In ra hoặc mở trên màn 2 trong lúc làm.

---

## Tổng quan

- **Tổng màn:** 24
- **Shared (Auth):** 3
- **Customer:** 9
- **Pharmacist:** 5
- **Manager:** 5
- **Admin:** 3 (+ 1 optional "Giới thiệu hệ thống")

## Bảng đầy đủ

| # | Module | Screen | Route | Layout | Use Case | FR | BR liên quan | Wow factor |
|---|---|---|---|---|---|---|---|---|
| 01 | Auth | Login | `/login` | AuthLayout | UC 5.3.4 | FR02 | BR02 | — |
| 02 | Auth | Register | `/register` | AuthLayout | UC 5.3.5 | FR01 | — | — |
| 03 | Auth | Forgot Password | `/forgot-password` | AuthLayout | (alt 5.3.4) | FR03 | — | — |
| 04 | Customer | Homepage | `/` | CustomerLayout | (entry) | — | BR06 | ★★★ |
| 05 | Customer | Product Listing | `/products` | CustomerLayout | UC 5.3.3 | FR04 | — | ★ |
| 06 | Customer | Product Detail | `/products/:id` | CustomerLayout | UC 5.3.3 | FR04, FR05 | BR01, BR04, BR07 | ★ |
| 07 | Customer | Cart | `/cart` | CustomerLayout | UC 5.3.1 | FR05 | BR05, BR06 | — |
| 08 | Customer | Checkout | `/checkout` | CustomerLayout | UC 5.3.1, 5.3.2 | FR05, FR07 | BR05, BR06 | ★ |
| 09 | Customer | Prescription Upload | `/checkout/prescription` | CustomerLayout | (sub 5.3.1) | FR06 | BR01 | ★ |
| 10 | Customer | Order Tracking | `/orders/:id` | CustomerLayout | UC 5.3.6 | FR08 | BR07, BR09 | ★★ |
| 11 | Customer | Order History | `/orders` | CustomerLayout | UC 5.3.7 | FR09 | — | — |
| 12 | Customer | Consultation Chat | `/consultation` | CustomerLayout | UC 5.3.8 | FR10 | — | ★ |
| 13 | Pharmacist | Staff Dashboard | `/staff` | PharmacistLayout | (overview) | FR11 | — | ★ |
| 14 | Pharmacist | Order Queue | `/staff/orders` | PharmacistLayout | UC 5.3.9 | FR11 | — | — |
| 15 | Pharmacist | Order Queue Detail | `/staff/orders/:id` | PharmacistLayout | UC 5.3.9 | FR11 | BR01 | ★ |
| 16 | Pharmacist | Prescription Review | `/staff/prescriptions` | PharmacistLayout | UC 5.3.10 | FR12 | BR01 | ★★ |
| 17 | Pharmacist | Notifications Panel | `/staff/notifications` | PharmacistLayout | (sub 5.3.10) | FR17 | BR03, BR04 | — |
| 18 | Manager | Manager Dashboard | `/manager` | ManagerLayout | (overview) | FR18 | — | ★★★ |
| 19 | Manager | Product Management | `/manager/products` | ManagerLayout | UC 5.3.11 | FR13 | BR01 | ★ |
| 20 | Manager | Order Management | `/manager/orders` | ManagerLayout | UC 5.3.12 | FR15 | BR09 | — |
| 21 | Manager | Inventory Management | `/manager/inventory` | ManagerLayout | UC 5.3.13 | FR14 | BR03, BR04, BR12 | ★★ |
| 22 | Manager | Reports | `/manager/reports` | ManagerLayout | UC 5.3.14 | FR20 | — | ★★★ |
| 23 | Admin | User Management | `/admin` | AdminLayout | (sub 5.3.4) | FR21 | BR08 | ★ |
| 24 | Admin | Roles & Permissions | `/admin/roles` | AdminLayout | (extension) | FR21 | BR08 | ★★ |
| 25 | Admin | System Logs | `/admin/logs` | AdminLayout | (extension) | FR22 | BR10, BR11 | ★ |

> **Note về số đếm:** Bảng có 25 hàng vì login/register/forgot tách 3 màn nhưng chia sẻ AuthLayout. Tổng UI screens = 25 màn render khác nhau, nhưng "tài nguyên" (page files) là 24 vì OrderTracking và Order Queue Detail dùng same template với data khác.

---

## Wow factor ranking — đầu tư công cao nhất

★★★ (3 stars — buổi demo dừng đây lâu nhất):
- **Homepage** — brand showcase
- **Manager Dashboard** — Recharts với palette sage
- **Reports** — multiple charts

★★ (2 stars — đầu tư trung bình):
- **Order Tracking** — timeline đẹp
- **Prescription Review** — 2-pane layout
- **Inventory Management** — multi-branch matrix
- **Roles & Permissions** — permission matrix

★ (1 star — solid nhưng không cần dồn effort):
- Product Listing/Detail
- Checkout
- Prescription Upload
- Consultation
- Staff Dashboard
- Order Queue Detail
- Product Management
- User Management
- System Logs

— (no star — functional only):
- Login/Register/Forgot
- Cart
- Order History
- Order Queue (table-only)
- Notifications Panel
- Order Management (giống pharmacist queue)

---

## Build order theo wow factor

Khi quá hạn, build theo độ ưu tiên này (cut tail nếu cần):

1. Homepage
2. Manager Dashboard
3. Reports
4. Order Tracking
5. Prescription Review
6. Inventory Management
7. Roles & Permissions
8. Product Listing
9. Product Detail
10. Checkout
11. Prescription Upload
12. Consultation
13. Staff Dashboard
14. Order Queue Detail
15. Product Management
16. User Management
17. System Logs
18. Cart
19. Order History
20. Order Queue (table)
21. Order Management
22. Notifications Panel
23. Login
24. Register
25. Forgot Password

Nếu hết thời gian, từ #20 trở xuống có thể là placeholder đơn giản. Demo chính tập trung 1-15.

---

## Cross-screen consistency checklist

Khi build từng màn, verify rằng các yếu tố sau xuất hiện nhất quán:

### Always present
- [ ] Page background `bg-bg` (warm off-white)
- [ ] Sticky header / sidebar phù hợp role
- [ ] Role Switcher visible bottom-right
- [ ] Container max-width 1280px

### Brand consistency
- [ ] Logo "PharmacyOnline" với mark tròn sage
- [ ] Font: serif headlines, sans body
- [ ] Pill buttons (100px radius)
- [ ] Card radius 20px

### Vietnamese consistency
- [ ] Toàn bộ user-facing text tiếng Việt
- [ ] Tên người từ PDF nguyên vẹn
- [ ] Currency format: 245.000 ₫ (dấu chấm ngăn cách, ₫ sau)
- [ ] Date format: DD/MM/YYYY (vd 04/05/2026)
- [ ] Time format: HH:mm (24h)

### Status display consistency
- [ ] Order status: 6 statuses tiếng Việt nguyên vẹn
- [ ] Prescription status: 3 statuses (Chờ duyệt / Đã duyệt / Đã từ chối)
- [ ] Mỗi status có Badge với tone tương ứng

---

## Quick navigation cheatsheet

Khi demo, các phím tắt quan trọng:

| Phím | Chuyển tới |
|---|---|
| `/` | Homepage |
| `/products` | Product listing |
| `/cart` | Cart (testing) |
| `/orders/PO-2026-0002` | Order tracking với prescription |
| `/staff` | Staff dashboard |
| `/staff/prescriptions` | Prescription review |
| `/manager` | Manager dashboard (charts) |
| `/manager/inventory` | Inventory matrix |
| `/admin/roles` | Permission matrix |
| `/admin/logs` | System logs |

Tip: Bookmark các URL quan trọng cho buổi demo trên trình duyệt.
