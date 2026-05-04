# Phase 07 — Pharmacist / Nhân Viên Module (4 screens)

> **Goal:** Build 4 màn cho dược sĩ / nhân viên nhà thuốc — internal tools với sidebar layout, density vừa phải, brand-adjacent (cùng colors/fonts nhưng tighter spacing so với customer pages).
> **Prerequisites:** Phase 06 hoàn thành (đã có Homepage để demo brand)
> **Estimated time:** 0.5 ngày

> **Tham chiếu PDF:** UC 5.3.9 (Xác nhận đơn thuốc), 5.3.10 (Quản lý kê đơn), FR11-FR17, BR01, BR03, BR04

---

## Screens

| # | Screen | Route | Use Case / FR |
|---|---|---|---|
| 1 | Staff Dashboard | `/staff` | (overview) |
| 2 | Order Queue | `/staff/orders` | UC 5.3.9, FR11 |
| 3 | Order Queue Detail | `/staff/orders/:id` | UC 5.3.9, FR11 |
| 4 | Prescription Review | `/staff/prescriptions` | UC 5.3.10, FR12 |
| 5 | Notifications Panel | `/staff/notifications` | FR17 |

---

## 1. Staff Dashboard (`/staff`)

### Layout

```
[Header section]
  Eyebrow: TỔNG QUAN
  H2 (serif, smaller — text-h3-lg): Chào buổi sáng, *Bình*.
  Lead: 8 đơn cần xử lý · 4 đơn kê đơn chờ duyệt

[KPI cards row — 4 cols]
  Card 1: ★ Đơn mới hôm nay
    Stat: 12
    Caption: ↑ 3 so với hôm qua
  Card 2: ⏱ Đang chờ xác nhận
    Stat: 8 (sage)
    [Button link]: Xem hàng đợi →
  Card 3: 📋 Đơn kê đơn chờ duyệt
    Stat: 4 (amber)
    [Button link]: Duyệt ngay →
  Card 4: ⚠ Cảnh báo tồn kho
    Stat: 6
    Caption: BR03 — dưới 10 đơn vị

[2 cols]
  [Left 60%]: "Đơn hàng cần xử lý gấp"
    Mini list of 3-4 most urgent orders:
      Mã đơn · Khách hàng · Tổng tiền · [Badge status] · [→]
    [Button link]: Xem toàn bộ →

  [Right 40%]: "Cảnh báo gần đây"
    List of recent notifications (last 5):
      Icon + title + time + read/unread state
    [Button link]: Xem tất cả →

[Section "Hoạt động hôm nay"]
  H3: Hoạt động hôm nay
  Stat strip 4 cols (smaller):
    47 Đơn xử lý | 12 Đơn kê đơn duyệt | 3 Tư vấn | 2h Thời gian xử lý TB
```

### Vietnamese content

- Greeting: "Chào buổi sáng, *Bình*" — nhân viên hiện tại Lê Văn Bình từ `currentUser.pharmacist`
- KPI numbers từ `dashboardKPIs` trong `data/reports.js`

---

## 2. Order Queue (`/staff/orders`)

### Layout

```
[Header]
  H2: Hàng đợi đơn hàng

  [Filter tabs]:
    Tất cả (47) · Chờ xác nhận (8) · Đang xử lý (12) · Đang giao (15) · Đã giao (12)

  [Search + sort]:
    Search input (mã đơn, tên khách)
    Sort: Mới nhất · Cũ nhất · Tổng tiền

[Table]:
  Columns:
    | Mã đơn | Khách hàng | Sản phẩm | Tổng tiền | Phương thức | Đặt lúc | Trạng thái | |
  Rows: 10 đơn từ data/orders.js
  Mỗi row clickable → /staff/orders/:id

  Special markers:
  - [Icon] cho đơn có prescription (kê đơn)
  - [Highlight row] nếu pending > 30 phút
```

### Vietnamese content

- 10 orders từ `data/orders.js`
- Customer names: Trần Minh Hoàng, Nguyễn Thị Lan, Phạm Quốc Huy, ...
- Statuses tiếng Việt nguyên vẹn từ enum `ORDER_STATUSES`

---

## 3. Order Queue Detail (`/staff/orders/:id`)

### Layout

```
[Breadcrumb]: Hàng đợi / PO-2026-0001

[Header]
  H2: PO-2026-0001
  Pill (badge): Chờ xác nhận
  Caption: Đặt lúc 09:15 · 04/05/2026

[Layout 2 cols]
  [Left 60%]:
    Card "Sản phẩm trong đơn":
      Table với items: Tên · SKU · SL · Đơn giá · Thành tiền
      Note: nếu có sản phẩm prescription, đánh dấu icon

    Card "Đơn thuốc kê đơn" (if applicable):
      [Image preview large]
      Doctor: BS. Lê Hồng Phong
      Hospital: Bệnh viện Nhân Dân 115
      Diagnosis: Viêm họng cấp
      Status badge

      [Button primary]: Duyệt đơn thuốc
      [Button ghost]: Từ chối đơn

    Card "Lịch sử thao tác":
      Timeline:
        ✓ 09:15 — Khách hàng đặt đơn
        ○ Chờ dược sĩ xác nhận

  [Right 40%]:
    Card "Khách hàng":
      Trần Minh Hoàng · 0901234567
      Email: hoangtm@gmail.com
      Lịch sử: 12 đơn hàng (5.0 ★)

    Card "Giao hàng":
      123 Lê Lợi, Q1, TP.HCM
      Note: Giao giờ hành chính
      Dự kiến: 17:00 · 04/05 (BR06)

    Card "Thanh toán":
      Phương thức: COD
      Tạm tính / Phí ship / Tổng

    Card actions:
      [Button primary full]: Xác nhận đơn
      [Button ghost full]: Từ chối — yêu cầu lý do
      Caption: Thao tác sẽ thông báo cho khách hàng
```

### Conditional logic

- Nếu order có `requiresPrescription: true` và `prescriptionStatus: 'Chờ duyệt'`:
  - Hiển thị Card "Đơn thuốc kê đơn" với image preview
  - Block "Xác nhận đơn" — phải duyệt đơn thuốc trước (BR01)

- Nếu reject:
  - Mở modal yêu cầu chọn lý do (Đơn thuốc không hợp lệ / Hết hàng / Khác)
  - Submit → cập nhật status "Đã từ chối"

---

## 4. Prescription Review (`/staff/prescriptions`)

### Layout

```
[Header]
  H2: Đơn kê đơn *cần duyệt*.
  Lead: 4 đơn thuốc đang chờ xác nhận

  [Filter tabs]:
    Chờ duyệt (4) · Đã duyệt (87) · Đã từ chối (12) · Tất cả

[Layout 2 cols]:
  [Left 35%] — list of prescriptions:
    Card mỗi prescription:
      Mã: RX-002
      Khách: Phạm Quốc Huy
      Đơn: PO-2026-0005
      Uploaded: 08:20 · 04/05
      Status badge

  [Right 65%] — selected prescription review panel:
    Header với mã RX và tên khách
    [Image large] — preview ảnh đơn thuốc

    Grid 2 cols form:
      Tên bác sĩ
      Cơ sở y tế
      Chẩn đoán
      Ngày kê đơn
      Còn hiệu lực: ✓ / ✗

    Section "Thuốc trong đơn":
      List items (nếu có data) hoặc form thêm thủ công

    Section "Đối chiếu sản phẩm trong order":
      Liệt kê sản phẩm trong order matching đơn thuốc

    [Decision area]:
      Textarea: Ghi chú duyệt / lý do từ chối
      [Button primary]: Duyệt đơn
      [Button ghost]: Từ chối đơn
```

### Vietnamese content

- 5 prescriptions từ `data/prescriptions.js`
- Sample data với chẩn đoán "Viêm họng cấp", BS. Lê Hồng Phong, Bệnh viện Nhân Dân 115

---

## 5. Notifications Panel (`/staff/notifications`)

### Layout

```
[Header]
  H2: Thông báo

  [Filter tabs]:
    Tất cả · Chưa đọc (3) · Đơn hàng · Tồn kho · Khiếu nại

  [Toolbar]:
    [Button ghost small]: Đánh dấu tất cả đã đọc
    Sort: Mới nhất

[List of notification cards]:
  Card mỗi notification:
    [Icon tone-based] (Bell / AlertTriangle / Package / FileText)
    Title (bold nếu unread)
    Message
    Timestamp + Time ago
    [Right]: dot sage (unread) / blank (read)
  Hover: bg-mint
  Click: mark as read + navigate to relevant screen

  Examples:
    🔔 Đơn hàng mới — PO-2026-0008 từ Trần Minh Hoàng (5 phút trước)
    ⚠ Tồn kho thấp — Amoxicillin 500mg còn 8 hộp (BR03) (1 giờ trước)
    📋 Đơn kê đơn cần duyệt — RX-002 từ Phạm Quốc Huy (3 giờ trước)
    ⏰ Thuốc sắp hết hạn — Amoxicillin 500mg hết hạn 30/06/2026 (BR04) (sáng nay)
```

### Vietnamese content

- 8-10 notifications từ `data/notifications.js`
- BR codes ghi rõ: BR03 (tồn kho), BR04 (hết hạn)

---

## Vietnamese Content Sources Recap

| Screen | PDF reference / Mock |
|---|---|
| Dashboard greeting | currentUser.pharmacist (Lê Văn Bình) |
| KPIs | data/reports.js dashboardKPIs |
| Order queue | data/orders.js (10 đơn) |
| Order detail BR01 logic | BR01 prescription requirement |
| Order detail BR06 | "Dự kiến giao 17:00" |
| Prescription review | data/prescriptions.js (5 đơn) |
| Notifications | data/notifications.js (10 thông báo) |
| Notification BR refs | BR03 (tồn kho), BR04 (hết hạn) |

## Verification Checklist

- [ ] 5 page files trong `src/pages/pharmacist/` có content
- [ ] PharmacistLayout sidebar active nav highlight đúng
- [ ] Dashboard: 4 KPI cards với numbers từ mock
- [ ] Order Queue table render 10 orders với 6 statuses khác nhau
- [ ] Order Queue Detail: layout 2 cols, prescription card chỉ hiện khi có
- [ ] Prescription Review: 2-pane layout (list + detail)
- [ ] Notifications: 10 items, unread dot, BR03/BR04 references
- [ ] Buttons "Xác nhận đơn", "Duyệt đơn" navigate hợp lý (back to list with status changed visually)
- [ ] User name "Lê Văn Bình" hiển thị đúng dấu trong header
- [ ] Tất cả tiếng Việt render correct

## Output sau Phase 07

```
src/pages/pharmacist/
├── StaffDashboard.jsx
├── OrderQueue.jsx
├── OrderQueueDetail.jsx
├── PrescriptionReview.jsx
└── NotificationsPanel.jsx
```

→ Sang **Phase 08 — Manager Module**.
