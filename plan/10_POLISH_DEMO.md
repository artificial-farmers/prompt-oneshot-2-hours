# Phase 10 — Polish & Demo Preparation

> **Goal:** Phase cuối — tinh chỉnh, audit dead links, viết demo script cho buổi báo cáo, kiểm tra accessibility, browser test.
> **Prerequisites:** Phase 09 hoàn thành (đủ 24 màn)
> **Estimated time:** 0.25 ngày (~2 giờ)

---

## 1. Dead-link audit (must)

Yêu cầu chính: **mọi nút bấm và link đều navigate đến đâu đó** — không có dead clicks.

### Checklist mọi screen

Đi qua từng màn theo thứ tự build, click MỌI button + link:

#### Customer flow
- [ ] Homepage → mọi CTA navigate đúng (Search → /products, Featured product → /products/:id)
- [ ] Product Listing → click sản phẩm → /products/:id; "Thêm vào giỏ" → /cart; filter checkboxes có visual feedback
- [ ] Product Detail → "Thêm vào giỏ" → /cart; "Mua ngay" → /checkout (hoặc /checkout/prescription nếu kê đơn)
- [ ] Cart → "Tiến hành thanh toán" → /checkout; "Tiếp tục mua sắm" → /products
- [ ] Checkout → "Đặt hàng" → /orders/:id (use mock newId); link "Tải đơn thuốc" → /checkout/prescription
- [ ] Prescription Upload → "Gửi đơn" → /orders/:id
- [ ] Order Tracking → "Hủy đơn" (chỉ ở status PENDING) → confirm modal hoặc back to /orders; "Đánh giá" (chỉ DELIVERED) → modal mock
- [ ] Order History → click row → /orders/:id; filter tabs có visual feedback
- [ ] Consultation → "Tư vấn mới" → mở chat empty; click message item → switch chat
- [ ] Login → "Đăng nhập" → /; "Quên mật khẩu" → /forgot-password; "Đăng ký ngay" → /register
- [ ] Register → "Đăng ký" → /login (mock)
- [ ] Forgot Password → "Gửi link" → toast + /login

#### Pharmacist flow
- [ ] Staff Dashboard → KPI cards link → corresponding screens
- [ ] Order Queue → row → /staff/orders/:id; filter tabs; search
- [ ] Order Queue Detail → "Xác nhận đơn" → back to /staff/orders với status changed visual; "Từ chối" → modal
- [ ] Prescription Review → click prescription → load right panel; "Duyệt"/"Từ chối" → next prescription hoặc back to list
- [ ] Notifications Panel → click notification → navigate (đơn → /staff/orders/:id, kê đơn → /staff/prescriptions)

#### Manager flow
- [ ] Manager Dashboard → KPI links → corresponding screens; date range/branch filter có visual update (mock data có thể giữ nguyên, chỉ cần dropdown hoạt động)
- [ ] Product Management → "+ Thêm" → modal; "Sửa" row → modal prefilled; "Xóa" → confirm modal
- [ ] Order Management → row → detail (có thể reuse `/staff/orders/:id` hoặc tạo `/manager/orders/:id`); filter tabs
- [ ] Inventory → tabs hoạt động; click sản phẩm row → modal chi tiết; "Tạo phiếu nhập" → modal
- [ ] Reports → loại báo cáo dropdown đổi nội dung; date range; "Xuất PDF/Excel" → toast hoặc no-op nhưng visual

#### Admin flow
- [ ] User Management → "+ Thêm" → modal; row action menu mở dropdown; filter
- [ ] Roles & Permissions → 3 tabs hoạt động; "Chỉnh sửa quyền" → modal
- [ ] System Logs → filters; click log row → modal chi tiết; "Sao lưu thủ công" → toast

#### Cross-cutting
- [ ] Role Switcher visible trên mọi 24 màn
- [ ] Role Switcher dropdown 4 vai trò → navigate đúng
- [ ] Logo (mọi layout) → / (customer) hoặc dashboard role
- [ ] Footer links (CustomerLayout) → có thể là `#` placeholder, không phải dead button
- [ ] Logout link → /login

---

## 2. Demo Flow Script (cho buổi báo cáo IUH)

Đây là kịch bản demo ~15 phút cho buổi pitch. In ra giấy hoặc mở trên màn 2 khi demo.

### Phần 1: Brand & Khách hàng (4 phút)

```
0:00 — Mở /
   "Đây là PharmacyOnline — nhà thuốc trực tuyến của Nhóm 23."
   [Scroll homepage chậm — show hero, stats, dark slab]

0:30 — Click Search "Vitamin C" → /products
   "Khách hàng có thể tìm thuốc theo tên, hoạt chất, hoặc danh mục."
   [Show filters, 12 sản phẩm]

1:00 — Click sản phẩm có badge "Cần kê đơn" (vd Amoxicillin)
   "Theo BR01, thuốc kê đơn yêu cầu đơn thuốc hợp lệ — chúng tôi đánh dấu rõ."
   "BR04 cảnh báo nếu thuốc sắp hết hạn dưới 30 ngày."
   [Show prescription badge, expiry warning]

1:30 — Click "Mua ngay" → /checkout/prescription
   "Khách phải tải ảnh đơn thuốc trước khi tiếp tục."
   [Show drop zone, BR01 instructions]

2:00 — Click "Gửi đơn" → /orders/PO-2026-0002
   "Theo dõi đơn hàng với timeline rõ ràng — 4 trạng thái từ Chờ xác nhận đến Đã giao."
   [Show timeline, BR06 estimated time, prescription approval card]
```

### Phần 2: Dược sĩ (3 phút)

```
4:00 — Click Role Switcher → "Dược sĩ Lê Văn Bình" → /staff
   "Đây là dashboard của dược sĩ. 8 đơn chờ xác nhận, 4 đơn kê đơn cần duyệt."

4:30 — /staff/prescriptions
   "Dược sĩ duyệt đơn thuốc kê đơn — đối chiếu với thuốc trong order."
   [Show 2-pane layout, prescription image, decision area]
   "BR01 đảm bảo: thuốc kê đơn không bao giờ giao thiếu xác nhận dược sĩ."

5:30 — /staff/orders/PO-2026-0001 → Click "Xác nhận đơn"
   "Sau khi duyệt, đơn chuyển sang Đang xử lý — khách hàng nhận thông báo realtime (FR17)."

6:30 — /staff/notifications
   "BR03 cảnh báo tồn kho dưới 10. BR04 cảnh báo thuốc sắp hết hạn."
```

### Phần 3: Quản lý (4 phút) — CHẤT LƯỢNG NHẤT

```
7:00 — Role Switcher → "Quản lý Phạm Văn Long" → /manager

   *Đây là phần thuyết phục nhất — biểu đồ.*

   "Quản lý theo dõi doanh thu, đơn hàng, hiệu suất chi nhánh."
   [Scroll qua charts từ từ — Recharts area chart with sage gradient]
   "Doanh thu 14 ngày qua, top 5 sản phẩm, hiệu suất 5 chi nhánh top."

8:00 — /manager/inventory
   "Quản lý tồn kho đa chi nhánh (BR12) — 12 sản phẩm × 15 chi nhánh."
   [Switch tab "Theo chi nhánh"]
   "Cảnh báo BR03 và BR04 nổi bật trên top."

9:30 — /manager/reports
   "Báo cáo theo doanh thu, sản phẩm, nhân viên — xuất Excel/PDF (FR20)."
   [Click loại báo cáo dropdown để show variety]
```

### Phần 4: Admin (2 phút)

```
11:00 — Role Switcher → "Admin Nguyễn Văn Hùng" → /admin
   "Quản trị hệ thống ở mức cao nhất — quản lý 12 người dùng × 4 vai trò."

11:30 — /admin/roles → Tab "Ma trận quyền"
   "BR08 — phân quyền theo vai trò. Khách hàng không bao giờ truy cập admin panel."

12:30 — /admin/logs
   "Nhật ký hệ thống (FR22) phát hiện bất thường."
   "BR10 sao lưu hàng ngày, BR11 mã hóa AES-256."
   [Show audit log entries]
```

### Phần 5: Wrap-up (2 phút)

```
13:30 — Quay lại / (Homepage)
   "Tóm lại: 24 màn hình, 4 vai trò, đáp ứng 14 use case + 23 FR + 12 NFR + 12 BR từ tài liệu phân tích."
   "Demo này là PoC UI tĩnh — production sẽ tích hợp backend Node.js + PostgreSQL."

14:30 — Q&A ready
```

---

## 3. README.md cho dự án

Tạo `README.md` ở root của project (KHÔNG phải file plan này — file này nằm trong `pharmacyonline/`):

```md
# PharmacyOnline — UI PoC Demo

> Đồ án môn Phân tích & Quản lý Yêu cầu — IUH — Nhóm 23
> Đinh Ngọc Dĩ Hào · Trần Huỳnh Sỹ Đạt · Phan Nhật Đăng

## Bắt đầu

\`\`\`bash
npm install
npm run dev
\`\`\`

Mở http://localhost:5173

## Tổng quan

- 24 màn hình UI tĩnh, 4 vai trò người dùng
- Vite + React + Tailwind + React Router + Recharts
- Design system: Meridian Pharmacy "Clinical Trust"
- Toàn bộ UI tiếng Việt

## Demo

Sử dụng **Role Switcher** ở góc dưới-phải để nhảy giữa 4 vai trò:
- Khách hàng (Trần Minh Hoàng)
- Dược sĩ (Lê Văn Bình)
- Quản lý (Phạm Văn Long)
- Admin (Nguyễn Văn Hùng)

## Cấu trúc

\`\`\`
src/
├── components/   # 8 primitives + 5 layouts + RoleSwitcher
├── data/         # Mock data tiếng Việt
├── pages/        # 24 màn hình theo vai trò
└── styles/       # Design tokens
\`\`\`

## Lưu ý

Đây là **UI tĩnh** — không có backend, không có business logic thực tế.
Mock data hard-coded trong `src/data/`. Mọi CRUD đều visual-only.
```

---

## 4. Cleanup tasks

### Xóa các file showcase không cần

- `src/pages/TokenShowcase.jsx` (Phase 02 test page)
- `src/pages/PrimitivesShowcase.jsx` (Phase 03 test page)

Nếu giữ — thêm route `/dev/tokens` và `/dev/primitives` để team có thể xem khi cần.

### Verify imports

Run `npm run build` — nếu có lỗi import (file thiếu, typo) sẽ báo. Fix tất cả error.

### Console clean

Mở DevTools console khi click qua các màn — không có:
- Red errors
- React keys missing warnings
- "Failed prop type" warnings (dù không TypeScript, React vẫn cảnh báo nếu dùng PropTypes)
- 404 cho ảnh (placeholder all images bằng `bg-mint` + Lucide icon nếu chưa có ảnh thực)

---

## 5. Browser & Accessibility quick check

### Browser test

Test trên (theo NFR08):
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Edge (latest)
- [ ] Safari (nếu có macOS)

Verify:
- Fonts load đúng (Geist + Instrument Serif)
- Sage radial gradient render
- Tailwind classes work
- React Router navigation không reload page

### Accessibility quick check (NFR06)

- [ ] Tab qua mọi interactive element — focus ring sage hiển thị
- [ ] Mọi button có text hoặc aria-label
- [ ] Mọi input có `<label htmlFor>` paired
- [ ] Form submit không reload page
- [ ] Color contrast: text trên bg đạt WCAG AA (Meridian §9 đã đảm bảo)
- [ ] `prefers-reduced-motion` disable pulse + hover transforms

---

## 6. Performance quick check

Không cần optimize sâu (đây là demo) nhưng:

- [ ] `npm run build` < 30 giây
- [ ] Bundle size hiện thị < 500KB gzipped (chỉ là tham khảo, không quan trọng cho demo)
- [ ] Initial page load < 2 giây trên localhost (NFR01)

---

## 7. Final Verification — Definition of Done

Đây là checklist cuối cùng — pass hết 100% mới gọi là xong:

### Functional coverage
- [ ] 24 màn hình build và navigate được
- [ ] 4 layouts hoạt động (Auth, Customer, Pharmacist, Manager, Admin)
- [ ] Role Switcher chuyển 4 vai trò không lỗi
- [ ] Mọi route trong route table render correct
- [ ] Không có dead button / dead link

### Content coverage (PDF requirements)
- [ ] 14 use cases (5.3) — mỗi cái có ít nhất 1 màn đại diện
- [ ] 23 FR (5.4.1) — kiểm tra qua REQUIREMENTS_MAPPING.md
- [ ] 12 NFR (5.4.2) — referenced ở Admin module + design system
- [ ] 12 BR (5.1) — visible trên UI tại các điểm áp dụng
- [ ] 4 stakeholder groups (4.1) — đại diện qua 4 vai trò

### Vietnamese content
- [ ] Mọi label / button / message tiếng Việt
- [ ] Tên người từ phỏng vấn PDF nguyên vẹn
- [ ] Trạng thái đơn hàng đúng spelling
- [ ] BR/FR/NFR codes hiển thị
- [ ] Render Instrument Serif italic Việt — đẹp hoặc fallback nhất quán

### Design system fidelity
- [ ] Pure white nền: 0 (chỉ surface --surface có #fff)
- [ ] Pill buttons (100px radius): 100% buttons
- [ ] Card radius 20px: 100% cards
- [ ] Sage rationing: ≤ 2 sage elements per viewport (kiểm tra Homepage cẩn thận)
- [ ] Instrument Serif chỉ trên display + stat: không body
- [ ] Lucide icons stroke 2: 100%
- [ ] Không Inter / Roboto / system fonts: 100%
- [ ] Dark slab section: ít nhất 1 trên Homepage

### Quality
- [ ] Console không có red errors
- [ ] `npm run build` thành công
- [ ] Test trên Chrome + Firefox + Edge

---

## Output cuối

```
pharmacyonline/
├── README.md                  ← project README
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── styles/globals.css
    ├── components/
    │   ├── primitives/       (8 files + index)
    │   ├── layouts/          (5 files)
    │   └── shared/           (RoleSwitcher)
    ├── data/                 (11 files)
    └── pages/
        ├── shared/           (3 files)
        ├── customer/         (9 files)
        ├── pharmacist/       (5 files)
        ├── manager/          (5 files)
        └── admin/            (3 files)
```

**Done. Sẵn sàng demo.**

→ Tham khảo `SCREEN_INVENTORY.md` và `REQUIREMENTS_MAPPING.md` để verify coverage cuối cùng.
