# Requirements Mapping

> Mapping từ requirements (PDF mục 5) → màn hình UI thể hiện. Dùng cho:
> 1. Verify "100% PDF coverage" trước demo
> 2. Trả lời câu hỏi reviewer kiểu "BR03 thể hiện ở đâu trong UI?"

---

## 1. Use Cases (PDF mục 5.3) — 14 use cases

| UC | Tên use case | Actor chính | Màn hình demo |
|---|---|---|---|
| 5.3.1 | Đặt thuốc | Khách hàng | Cart, Checkout |
| 5.3.2 | Thanh toán | Khách hàng | Checkout (BR05 5 phương thức) |
| 5.3.3 | Tìm kiếm thuốc | Khách hàng | Product Listing, Product Detail |
| 5.3.4 | Đăng nhập | Tất cả | Login, RoleSwitcher |
| 5.3.5 | Đăng ký | Khách hàng | Register |
| 5.3.6 | Theo dõi đơn hàng | Khách hàng | Order Tracking (timeline) |
| 5.3.7 | Xem lịch sử mua hàng | Khách hàng | Order History |
| 5.3.8 | Tư vấn mua thuốc | Khách hàng + Dược sĩ | Consultation Chat |
| 5.3.9 | Xác nhận đơn thuốc | Dược sĩ | Order Queue + Detail |
| 5.3.10 | Quản lý kê đơn | Dược sĩ | Prescription Review |
| 5.3.11 | Quản lý sản phẩm | Quản lý | Product Management |
| 5.3.12 | Quản lý đơn hàng | Quản lý | Order Management |
| 5.3.13 | Quản lý tồn kho | Quản lý | Inventory Management |
| 5.3.14 | Báo cáo thống kê | Quản lý | Manager Dashboard, Reports |

**Coverage: 14/14 ✓**

---

## 2. Functional Requirements (PDF mục 5.4.1) — 23 FR

| FR | Tên | Actor | Màn hình demo |
|---|---|---|---|
| FR01 | Đăng ký tài khoản | Khách hàng | Register |
| FR02 | Đăng nhập | Tất cả | Login |
| FR03 | Khôi phục mật khẩu | Tất cả | Forgot Password |
| FR04 | Tìm kiếm thuốc | Khách hàng | Product Listing, Homepage search |
| FR05 | Thêm vào giỏ hàng | Khách hàng | Product Detail, Cart |
| FR06 | Tải đơn thuốc kê đơn | Khách hàng | Prescription Upload |
| FR07 | Thanh toán đa phương thức | Khách hàng | Checkout (BR05 5 methods) |
| FR08 | Theo dõi trạng thái đơn | Khách hàng | Order Tracking (timeline) |
| FR09 | Xem lịch sử đơn hàng | Khách hàng | Order History |
| FR10 | Tư vấn dược sĩ realtime | Khách hàng + Dược sĩ | Consultation Chat |
| FR11 | Quản lý hàng đợi đơn | Dược sĩ | Order Queue + Detail |
| FR12 | Duyệt đơn thuốc kê đơn | Dược sĩ | Prescription Review |
| FR13 | CRUD sản phẩm | Quản lý | Product Management |
| FR14 | Theo dõi tồn kho đa chi nhánh | Quản lý | Inventory Management |
| FR15 | Quản lý đơn hàng (cancel, refund) | Quản lý | Order Management |
| FR16 | Đánh giá sản phẩm | Khách hàng | Order Tracking (post-delivery), Product Detail (display) |
| FR17 | Thông báo realtime | Tất cả | Notifications Panel, RoleSwitcher badge |
| FR18 | Dashboard quản lý | Quản lý | Manager Dashboard |
| FR19 | Khuyến mãi / mã giảm giá | Khách hàng + Quản lý | (nice-to-have — có thể skip) |
| FR20 | Báo cáo + xuất file | Quản lý | Reports (Excel/PDF buttons) |
| FR21 | Quản lý người dùng | Admin | User Management, Roles & Permissions |
| FR22 | Giám sát + nhật ký hệ thống | Admin | System Logs |
| FR23 | Cấu hình hệ thống | Admin | (referenced in Admin layout) |

**Coverage: 22/23 ✓** (FR19 khuyến mãi optional, có thể skip)

> **Lưu ý FR19:** Nếu muốn cover, thêm "Mã giảm giá" input ở Checkout với 1-2 sample codes (vd "WELCOME10", "VITC50K"). Quản lý có thể có tab nhỏ trong Product Management để CRUD codes. Skip nếu thời gian eo hẹp.

---

## 3. Non-Functional Requirements (PDF mục 5.4.2) — 12 NFR

NFR khó "demo" trực tiếp vì là yêu cầu kỹ thuật. Cách thể hiện:

| NFR | Tên | Cách thể hiện trên UI |
|---|---|---|
| NFR01 | Hiệu năng (< 2s response) | Reports tab "Hệ thống" + System Logs cảnh báo nếu vượt |
| NFR02 | Sẵn sàng 24/7 | Homepage stat "24/7 Dược sĩ trực tuyến" + Admin Logs uptime |
| NFR03 | Bảo mật (mã hóa, lockout) | Admin Logs (BR02 lockout events), card "Mã hóa" (BR11) |
| NFR04 | Khả dụng (responsive) | (Skip — desktop-only theo quyết định) |
| NFR05 | Khả năng mở rộng (15 chi nhánh) | Inventory + Reports lọc theo branch |
| NFR06 | Truy cập (a11y) | Focus rings sage, label htmlFor, prefers-reduced-motion |
| NFR07 | Khả dụng đa nền tảng (browser) | Phase 10 browser test |
| NFR08 | Hỗ trợ nhiều browser | Phase 10 cross-browser checklist |
| NFR09 | Khả năng bảo trì | Code structure (primitives + data layer) — không demo UI |
| NFR10 | Backup & recovery | Admin Logs card "Sao lưu" (BR10) |
| NFR11 | Tuân thủ Luật Dược VN | Homepage trust section, Admin Logs card "Tuân thủ" |
| NFR12 | Bảo mật giao dịch | Checkout SSL indicator (Pill "Thanh toán bảo mật") |

**Coverage UI: 11/12 ✓** (NFR04 responsive skip do desktop-only, NFR09 không có UI)

> **Pro tip cho demo:** Nếu reviewer hỏi "NFR06 a11y demo ở đâu?", mở DevTools, Tab qua các element, chỉ vào focus ring sage. Đó là minh chứng.

---

## 4. Business Rules (PDF mục 5.1) — 12 BR

BR phải hiển thị **rõ ràng trên UI** tại điểm áp dụng — đây là phần chấm điểm cao trong môn Phân tích Yêu cầu.

| BR | Tóm tắt | Hiển thị trên UI |
|---|---|---|
| BR01 | Thuốc kê đơn cần đơn hợp lệ | Product Detail badge "Cần kê đơn"; Checkout warning; Prescription Upload page; Pharmacist Order Detail block confirm if no prescription |
| BR02 | 3 lần sai → khóa 15 phút | Login note dưới form; System Logs entries "Đăng nhập thất bại" |
| BR03 | Cảnh báo tồn < 10 đơn vị | Inventory cảnh báo banner; Pharmacist Notifications; Manager Dashboard alert card; Product Management warning icon |
| BR04 | Cảnh báo HSD < 30 ngày | Product Detail expiry warning; Inventory cảnh báo banner; Pharmacist Notifications; Product Management warning icon |
| BR05 | COD ≤ 5 triệu, đa phương thức | Checkout 5 radio cards; Cart caption note |
| BR06 | Đặt < 14:00 → giao trong ngày | Cart note; Checkout time selection radios; Order Tracking estimated delivery |
| BR07 | Đánh giá sau khi nhận | Order Tracking "Đánh giá sản phẩm" button (DELIVERED only); Product Detail reviews section |
| BR08 | Phân quyền theo vai trò | Roles & Permissions matrix (4 roles × 10 functions); RoleSwitcher 4 lựa chọn |
| BR09 | Hủy đơn chỉ ở "Chờ xác nhận" | Order Tracking "Hủy đơn" button conditional; Order Management note |
| BR10 | Backup hàng ngày | Admin Logs card "Sao lưu" với timestamp |
| BR11 | Mã hóa dữ liệu nhạy cảm | Admin Logs card "Mã hóa" với AES-256 + SSL info |
| BR12 | Tồn kho theo chi nhánh | Inventory matrix product × 15 branch; Manager Dashboard branch performance |

**Coverage: 12/12 ✓**

---

## 5. Stakeholders (PDF mục 4.1) — 4 nhóm

| Nhóm | PDF section | Đại diện trên UI |
|---|---|---|
| Khách hàng | 4.1 — 3 người được phỏng vấn | Trần Minh Hoàng (C001), Nguyễn Thị Lan (C002), Phạm Quốc Huy (C003) — xuất hiện trong orders, RoleSwitcher |
| Dược sĩ / Nhân viên | 4.1 — 3 người | Lê Văn Bình (S001), Trần Thị Hoa (S002), Nguyễn Quốc Dũng (S003) — Pharmacist module |
| Quản lý | 4.1 — 3 người | Phạm Văn Long (M001), Nguyễn Thị Mai (M002), Trần Quốc Bảo (M003) — Manager module |
| Admin | 4.1 — 3 người | Nguyễn Văn Hùng (A001), Trần Minh Khoa (A002), Lê Hoàng Nam (A003) — Admin module |

**Coverage: 4/4 nhóm × 3 người mỗi nhóm = 12/12 ✓**

---

## 6. Tổng kết coverage

| Loại requirement | PDF | Demo | Tỷ lệ |
|---|---|---|---|
| Use Cases | 14 | 14 | 100% |
| Functional Requirements | 23 | 22 | 96% (FR19 optional) |
| Non-Functional Requirements | 12 | 11 | 92% (NFR04 skip do desktop-only) |
| Business Rules | 12 | 12 | 100% |
| Stakeholder representation | 4 nhóm × 3 = 12 | 12 | 100% |

**Tổng coverage: ~96%** — vượt yêu cầu PoC.

---

## 7. Cheatsheet "BR/FR ở màn nào"

Khi reviewer hỏi: "Xin xem BR03 trên UI", mở:

```
BR01 → /products/P002 (badge), /checkout/prescription
BR02 → /login (note), /admin/logs (failed entries)
BR03 → /staff/notifications, /manager/inventory (banner), /manager/products
BR04 → /products/P002 (expiry), /manager/inventory, /manager/products
BR05 → /checkout (radio cards)
BR06 → /checkout (time radio), /orders/PO-2026-0001 (estimated)
BR07 → /orders/PO-2026-XXXX where status=DELIVERED, /products/P003 (reviews)
BR08 → /admin/roles (matrix tab)
BR09 → /orders/PO-2026-0001 (cancel button)
BR10 → /admin/logs (card "Sao lưu")
BR11 → /admin/logs (card "Mã hóa")
BR12 → /manager/inventory (branch matrix)

FR06 → /checkout/prescription
FR12 → /staff/prescriptions
FR14 → /manager/inventory
FR17 → /staff/notifications
FR20 → /manager/reports (xuất Excel/PDF buttons)
FR21 → /admin (user list), /admin/roles (roles)
FR22 → /admin/logs

NFR03 (bảo mật) → /admin/logs (BR11 card)
NFR06 (a11y) → DevTools → Tab key → focus ring
NFR10 (backup) → /admin/logs (BR10 card)
NFR11 (tuân thủ Luật Dược) → / (Homepage trust section), /admin/logs
```

---

## 8. Các requirements PDF KHÔNG cover trong demo này

Để minh bạch, list các điểm skip:

- **FR19 — Khuyến mãi:** Có thể thêm nếu thời gian. Skip default vì PoC tập trung core flow.
- **NFR04 — Responsive:** Đã quyết định desktop-only theo user. Trong báo cáo phải nêu lý do (PoC focus, full responsive sẽ làm trong production).
- **NFR09 — Khả năng bảo trì:** Không có UI thể hiện — chỉ thể hiện qua code architecture (primitives + data layer separation, có thể chỉ vào file structure trong slide).

Khi báo cáo, **nêu chủ động** những điểm skip này để chứng minh team biết yêu cầu nhưng có lý do kỹ thuật/scope.

---

## 9. Câu hỏi reviewer dự kiến + sẵn sàng

**Q: BR03 cảnh báo tồn kho ngưỡng 10 — chỗ nào hiển thị?**
A: Mở `/staff/notifications` (notification dạng warning có "BR03"), hoặc `/manager/inventory` (banner top), hoặc `/manager/products` (icon ⚠ trên row tồn ≤ 10).

**Q: Nếu khách hủy đơn thì sao?**
A: Theo BR09, chỉ hủy được khi status = Chờ xác nhận. Demo: mở `/orders/PO-2026-0001` (status PENDING) → có button "Hủy đơn". Mở đơn status khác → button không hiện.

**Q: Phân quyền hoạt động ra sao?**
A: BR08 — RBAC. Mở `/admin/roles` tab "Ma trận quyền" — bảng 4 vai trò × 10 chức năng. RoleSwitcher chuyển đổi vai trò để demo: vai trò Khách hàng không thấy menu Admin/Manager.

**Q: Tại sao chọn Vite + React thay vì Next.js?**
A: Demo UI tĩnh, không cần SSR/API routes. Vite nhanh hơn cho dev. Nếu lên production và cần SEO + SSR, sẽ migrate Next.js — sẵn React component dùng lại được.

**Q: Tại sao không có database?**
A: PoC scope — chứng minh UI/UX đáp ứng yêu cầu. Mock data dùng để demo flow. Production sẽ có Node.js + PostgreSQL backend (hoặc Firebase/Supabase tùy team).

---

✓ Sẵn sàng cho buổi báo cáo.
