# Phase 06 — Customer Module (9 screens + 3 shared auth)

> **Goal:** Build customer-facing screens. Trang Homepage sẽ thiết lập "brand bar" — Meridian aesthetic ở mức cao nhất. Các trang còn lại reuse primitives với content từ mock data.
> **Prerequisites:** Phase 05 hoàn thành
> **Estimated time:** 1.5 ngày

> **Tham chiếu PDF:** Use cases 5.3.1 (Đặt thuốc), 5.3.2 (Thanh toán), 5.3.3 (Tìm kiếm), 5.3.4 (Đăng nhập), 5.3.5 (Đăng ký), 5.3.6 (Theo dõi đơn), 5.3.7 (Lịch sử mua), 5.3.8 (Tư vấn)

---

## Screens covered

| # | Screen | Route | Use Case | Priority |
|---|---|---|---|---|
| 1 | Homepage | `/` | (entry) | Cao |
| 2 | Login | `/login` | UC 5.3.4 | Cao |
| 3 | Register | `/register` | UC 5.3.5 | Cao |
| 4 | Forgot Password | `/forgot-password` | (alt 5.3.4) | TB |
| 5 | Product Listing | `/products` | UC 5.3.3 | Cao |
| 6 | Product Detail | `/products/:id` | UC 5.3.3 | Cao |
| 7 | Cart | `/cart` | UC 5.3.1 | Cao |
| 8 | Checkout | `/checkout` | UC 5.3.1, 5.3.2 | Cao |
| 9 | Prescription Upload | `/checkout/prescription` | BR01, FR06 | Cao |
| 10 | Order Tracking | `/orders/:id` | UC 5.3.6 | Cao |
| 11 | Order History | `/orders` | UC 5.3.7 | TB |
| 12 | Consultation Chat | `/consultation` | UC 5.3.8 | TB |

**Build order khuyến nghị:** 1 → 5 → 6 → 7 → 8 → 9 → 10 → 11 → 12 → 2 → 3 → 4. (Homepage đầu tiên, auth cuối — auth đơn giản, không cần thiết lập brand.)

---

## 1. Homepage (`/`)

**Mục đích:** Brand showcase. Đây là màn hình "wow" cho buổi demo — nếu reviewer thấy trang này đẹp, họ sẽ tin các trang còn lại.

### Layout (top to bottom)

```
[Sticky nav]

[HERO SECTION]
  Pill: ● Đang giao tại 15 thành phố
  H1 (italic sage trên 1 từ key): "Nhà thuốc trực tuyến, đáng tin cậy."
  Lead: "Tìm thuốc, đặt hàng, giao tận nơi trong 2 giờ."
  Search card (placeholder: "Tìm thuốc, hoạt chất, công dụng...")
  CTA: [Đặt thuốc ngay] [Tư vấn dược sĩ →]

[STATS STRIP]
  2h Giao hàng tận nơi | 98% Khách hài lòng | 24/7 Dược sĩ trực tuyến | 15+ Chi nhánh

[SECTION: "Mọi thứ nhà thuốc nên có"]
  Eyebrow: VÌ SAO CHỌN CHÚNG TÔI
  H2: Mọi thứ nhà thuốc *nên có*.
  Grid 3 cols:
    - [DARK CARD spans 2 cols]: "Đặt thuốc kê đơn — duyệt trong 15 phút"
       Mô tả ngắn về upload đơn, dược sĩ duyệt
       Link: Tải đơn ngay →
    - [Default card]: "Tư vấn dược sĩ 24/7"
       Mô tả: Chat realtime với dược sĩ
       Link: Bắt đầu chat →
  Grid 3 cols (row 2):
    - [Card]: "Giao trong 2 giờ" (BR06)
    - [Card]: "Thanh toán linh hoạt" (BR05 — COD/MoMo/ZaloPay/CK/Thẻ)
    - [Card]: "Đánh giá từ khách hàng" (BR07)

[DARK SLAB SECTION: "Quy trình hoạt động"]
  Eyebrow (sage-light): CÁCH HOẠT ĐỘNG
  H2 (white + italic sage-light): Đơn giản như *ba bước*.
  3 cols numbered (01 / 02 / 03):
    01 / Tìm hoặc tải đơn — Nhập tên thuốc hoặc tải ảnh đơn kê đơn
    02 / Dược sĩ duyệt — Trong 15 phút với đơn kê đơn
    03 / Giao tận nơi — Trong 2 giờ nội thành (BR06)

[SECTION: Featured products]
  H2: Sản phẩm *được tin dùng*.
  Grid 4 cols: 4 sản phẩm từ mock data
  Mỗi card: ảnh, tên, giá, rating, [→ Xem chi tiết]

[SECTION: Trust]
  H2: Cam kết *về dược phẩm*.
  Grid 3 cols:
    - 100% thuốc chính hãng
    - Dược sĩ có chứng chỉ hành nghề
    - Tuân thủ Luật Dược Việt Nam (NFR11)

[Footer]
```

### Content sources

- "15 chi nhánh" — PDF mục 5.1
- "Giao trong 2 giờ" — BR06
- "Thanh toán linh hoạt" — BR05
- 3-step process — Custom narrative dựa vào BR01 + BR06
- "Tuân thủ Luật Dược Việt Nam" — NFR11

### Italic-headline test

Test các pattern trong tiếng Việt:
- *"Mọi thứ nhà thuốc **nên có**"*
- *"Đơn giản như **ba bước**"*
- *"Sản phẩm **được tin dùng**"*
- *"Cam kết **về dược phẩm**"*

Nếu Instrument Serif italic Việt nhìn không đẹp → fallback sang sage color only (no italic). Áp dụng nhất quán toàn bộ 24 màn.

### Navigation hooks

- Search card → `/products?q=...`
- "Đặt thuốc ngay" → `/products`
- "Tư vấn dược sĩ" → `/consultation`
- "Tải đơn ngay" → `/checkout/prescription`
- Featured product card → `/products/:id`

---

## 2-4. Auth screens (Login, Register, Forgot Password)

**Layout:** AuthLayout (split 2 cols, form trái, brand panel phải).

### Login (`/login`)

```
H2 (serif): Chào mừng trở lại.
Lead: Đăng nhập để theo dõi đơn hàng và nhận tư vấn dược sĩ.

[Form]
  Email hoặc số điện thoại
  Mật khẩu
  [Quên mật khẩu?] (link to /forgot-password)
  [Button primary]: Đăng nhập

  ─── hoặc ───

  Chưa có tài khoản? [Đăng ký ngay] (link to /register)
```

**BR02 reference:** Hiển thị note nhỏ "Sau 3 lần nhập sai, tài khoản sẽ bị khóa 15 phút" dưới form (dùng Pill tone neutral hoặc text caption).

### Register (`/register`)

```
H2: Tạo tài khoản miễn phí.
Lead: Đặt thuốc nhanh hơn với tài khoản PharmacyOnline.

[Form]
  Họ và tên
  Email
  Số điện thoại
  Mật khẩu
  Xác nhận mật khẩu
  [☐] Tôi đồng ý với Điều khoản sử dụng và Chính sách bảo mật
  [Button primary]: Đăng ký

  Đã có tài khoản? [Đăng nhập]
```

Sau khi click Đăng ký → navigate tới `/login` (mock — không có flow OTP thực tế, ghi note "Sẽ có OTP xác thực trong production").

### Forgot Password (`/forgot-password`)

```
H2: Khôi phục mật khẩu.
Lead: Nhập email — chúng tôi sẽ gửi link đặt lại.

[Form]
  Email
  [Button primary]: Gửi link khôi phục

  [← Quay lại đăng nhập]
```

Sau click → toast/alert "Đã gửi link tới email" → navigate `/login`.

---

## 5. Product Listing (`/products`)

### Layout

```
[Sticky nav]

[Section breadcrumb + H2]
  Trang chủ / Sản phẩm
  H2 (serif): Tìm thuốc *bạn cần*.
  Search card (full width)

[Layout: sidebar trái + grid phải]
  [Sidebar 280px]:
    Pill: 12 sản phẩm
    Filter group "Danh mục":
      ☐ Giảm đau, hạ sốt
      ☐ Kháng sinh
      ☐ Vitamin & khoáng chất
      ☐ Tiêu hóa
      ☐ Hô hấp
      ☐ Da liễu
    Filter "Loại thuốc":
      ☐ Không cần kê đơn
      ☐ Cần kê đơn
    Filter "Khoảng giá":
      Slider 0-500.000 ₫
    Sort:
      [Select] Mới nhất / Giá tăng dần / Giá giảm dần / Bán chạy / Đánh giá

  [Grid 3 cols, 12 products]:
    Mỗi card:
      Image (placeholder bg-mint với icon Pill)
      Brand · Category caption
      H3: Tên thuốc
      Rating ★★★★★ (count)
      Price (ink, serif h3-lg)
      [Badge] Cần kê đơn (nếu prescription:true)
      [Button] Thêm vào giỏ

[Pagination]
```

### Vietnamese content sources

- 12 sản phẩm từ `data/products.js`
- 6 danh mục từ `PRODUCT_CATEGORIES`

### Navigation

- Click card → `/products/:id`
- "Thêm vào giỏ" → toast "Đã thêm vào giỏ" + navigate `/cart` (or stay)

---

## 6. Product Detail (`/products/:id`)

### Layout

```
[Sticky nav]

[Section: 2 cols]
  [Left col 50%]: Product image (placeholder bg-mint, icon)
  [Right col 50%]:
    Eyebrow: <Brand> · <Category>
    H1 (serif): <Tên thuốc>
    Rating ★★★★★ 4.7 (128 đánh giá)

    [If prescription]: Badge tone="warning" "Yêu cầu đơn thuốc kê đơn"

    Price (serif h1-large): 320.000 ₫
    Caption: <unit> — vd "hộp 30 viên sủi"

    Stock status: 156 sản phẩm còn hàng (text-sage)
                  HOẶC 8 sản phẩm — Sắp hết (text-amber-600)
    Expiry: HSD: 31/12/2027 (text-ink-soft)

    Quantity selector: [- 1 +]
    [Button primary full]: Thêm vào giỏ
    [Button ghost full]: Mua ngay

    Section info chi tiết (tab hoặc accordion):
      - Thành phần
      - Công dụng
      - Liều dùng
      - Tác dụng phụ

[Section: Đánh giá từ khách hàng] (BR07)
  H2: Đánh giá *từ khách hàng*.
  3-5 reviews mock:
    Avatar + Tên (có dấu)
    Rating ★★★★★
    Date
    Comment

[Section: Sản phẩm tương tự]
  Grid 4 cols: 4 sản phẩm khác
```

### Conditional logic (visual only)

- If `product.prescription === true`:
  - Hiển thị Badge "Cần đơn kê đơn"
  - "Mua ngay" → `/checkout/prescription` thay vì `/checkout`
  - Note: "Sản phẩm này yêu cầu đơn thuốc hợp lệ — bạn sẽ tải lên ở bước thanh toán" (BR01)

- If `product.stock <= 10`:
  - Stock indicator dùng amber color
  - Pill "Sắp hết hàng — đặt sớm"

- If `product.expiryDate` < 30 ngày:
  - Hiển thị warning Pill (BR04)

---

## 7. Cart (`/cart`)

### Layout

```
[Section]
  H2: Giỏ hàng (3 sản phẩm)

  [If empty]:
    Empty state với icon ShoppingCart, text "Giỏ hàng trống"
    [Button] Tiếp tục mua sắm → /products

  [If items]:
    [Layout 2 cols]:
      [Left 65%]:
        Cards cho mỗi item:
          [Image] Tên thuốc
                   Brand · Unit
                   [Badge] Cần kê đơn (nếu có)
                   Quantity [- 2 +]
                   [Xóa]
                   Price item

      [Right 35% sticky]:
        Card "Tóm tắt đơn hàng":
          Tạm tính: 370.000 ₫
          Phí giao hàng: 25.000 ₫
          ──────────────────
          Tổng cộng: 395.000 ₫ (serif h3-lg)
          [Button primary full]: Tiến hành thanh toán

          Caption note: BR05 ghi chú thanh toán COD ≤ 5.000.000 ₫
          Caption note: BR06 ghi chú "Đặt trước 14:00 — giao trong ngày"
```

### Navigation

- "Tiến hành thanh toán" → `/checkout`
- Nếu có item kê đơn → `/checkout` vẫn vào trước, kiểm tra prescription ở step trong checkout
- "Xóa" → static, just visual remove (no real logic)

---

## 8. Checkout (`/checkout`)

### Layout — multi-step (visual only, all on one page or stepper)

```
[Section]
  H2: Thanh toán

  Stepper: [1 Thông tin giao] — [2 Đơn kê đơn] — [3 Thanh toán] — [4 Xác nhận]

  [Layout 2 cols]:
    [Left 60%]:
      Section "Thông tin giao hàng":
        Họ và tên (prefilled: Trần Minh Hoàng)
        Số điện thoại
        Địa chỉ chi tiết (textarea)
        Tỉnh/TP, Quận/Huyện, Phường/Xã (selects mock)
        Note đơn hàng (textarea optional)

      Section "Thời gian giao":
        Radio:
          ○ Giao ngay (trong 2 giờ) — recommended
          ○ Giao sáng mai (đặt sau 14:00 hôm nay)
        Caption: Theo BR06

      Section "Phương thức thanh toán" (BR05):
        Radio cards:
          ○ [icon] Tiền mặt khi nhận hàng (COD)
            Caption: Áp dụng đơn ≤ 5.000.000 ₫
          ○ [icon] Ví MoMo
          ○ [icon] Ví ZaloPay
          ○ [icon] Chuyển khoản ngân hàng
          ○ [icon] Thẻ tín dụng / ghi nợ

      [Button primary]: Đặt hàng

    [Right 40% sticky]:
      Card "Đơn hàng" (mini list of items + totals)
      [Note]: Nếu có sản phẩm kê đơn → hiển thị warning Pill:
        "Đơn hàng có sản phẩm kê đơn — bạn cần tải đơn thuốc"
        [Button ghost]: Tải đơn thuốc → /checkout/prescription
```

### Navigation

- "Đặt hàng" → `/orders/:newId` (use existing PO-2026-0008 từ mock)
- Nếu có item kê đơn và chưa upload → block, redirect `/checkout/prescription`

---

## 9. Prescription Upload (`/checkout/prescription`) (FR06, BR01)

### Layout

```
[Section]
  H2: Tải đơn thuốc *kê đơn*.
  Lead: Dược sĩ sẽ duyệt trong 15 phút làm việc.

  [Card large]:
    Drop zone:
      [Icon Upload large]
      "Kéo thả ảnh đơn thuốc vào đây"
      "hoặc"
      [Button] Chọn file
      Caption: PNG, JPG · tối đa 10MB

    [Sau khi "upload" — visual only]:
      Preview ảnh placeholder
      [Xóa] [Tải ảnh khác]

  [Section info]:
    H3: Lưu ý về đơn thuốc kê đơn (BR01)
    - Đơn phải có chữ ký bác sĩ và dấu cơ sở y tế
    - Đơn còn thời hạn (thường 5 ngày)
    - Ảnh rõ nét, đầy đủ thông tin
    - Một đơn thuốc sử dụng cho một lần mua

  [Form bổ sung]:
    Tên bác sĩ kê đơn (optional)
    Cơ sở y tế (optional)
    Chẩn đoán (optional)

  [Button primary]: Gửi đơn cho dược sĩ duyệt
```

### Navigation

- "Gửi đơn" → `/orders/:id` với prescription status "Chờ duyệt"

---

## 10. Order Tracking (`/orders/:id`)

### Layout

```
[Section breadcrumb]
  Đơn hàng / PO-2026-0002

  H2: Đơn hàng #PO-2026-0002
  Pill (status badge): Đang giao
  Caption: Đặt lúc 14:30 ngày 03/05/2026

  [Section Timeline]:
    Vertical timeline với 4-5 bước:
      ✓ 14:30 03/05 — Đã đặt hàng
      ✓ 15:00 03/05 — Dược sĩ Lê Văn Bình đã duyệt đơn
      ✓ 08:30 04/05 — Đang giao — Shipper đã lấy hàng
      ○ Dự kiến 11:00 04/05 — Giao đến địa chỉ của bạn

    Mỗi step: dot sage (done) hoặc line (pending), label, timestamp

  [Layout 2 cols]:
    [Left 60%]:
      Card "Sản phẩm" — list items với image + name + qty + price
      Card "Đơn thuốc kê đơn" (nếu có): preview ảnh + status badge "Đã duyệt"
        Reviewed by: Lê Văn Bình
        Reviewed at: 15:00 03/05

    [Right 40%]:
      Card "Thông tin giao hàng":
        Trần Minh Hoàng · 0901234567
        45 Nguyễn Huệ, Q1, TP.HCM

      Card "Thanh toán":
        Phương thức: Ví MoMo
        Trạng thái: Đã thanh toán
        Tạm tính / Phí ship / Tổng

      Card actions:
        [If status = PENDING]: [Button ghost] Hủy đơn (BR09 — chỉ cho phép ở trạng thái Chờ xác nhận)
        [If status = DELIVERED, no review yet]: [Button] Đánh giá sản phẩm (BR07)
        [Button ghost]: Liên hệ hỗ trợ
```

### Conditional logic

- `BR09`: Chỉ hiện "Hủy đơn" khi status = Chờ xác nhận. Sau đó hiển thị note "Liên hệ dược sĩ để hủy"
- `BR07`: "Đánh giá" chỉ hiện khi status = Đã giao và chưa có review

---

## 11. Order History (`/orders`)

### Layout

```
[Section]
  H2: Lịch sử mua hàng
  Lead: Tổng 12 đơn hàng

  [Filters bar]:
    [Tab pills]: Tất cả · Chờ xác nhận · Đang xử lý · Đang giao · Đã giao · Đã hủy
    [Search]: Tìm theo mã đơn
    [Date range picker]

  [List of order cards]:
    Card cho mỗi đơn:
      [Top row]: Mã đơn · Date · [Badge status]
      [Items preview]: 3 sản phẩm đầu (ảnh + tên + qty)
      [Bottom row]: Tổng cộng X.XXX ₫ · [Xem chi tiết →]

  [Empty state nếu không có đơn]
  [Pagination]
```

### Navigation

- Click card → `/orders/:id`

---

## 12. Consultation Chat (`/consultation`)

### Layout

```
[Section]
  H2: Tư vấn *dược sĩ*.
  Lead: Đặt câu hỏi về thuốc, triệu chứng — dược sĩ trả lời trong vòng 5 phút.

  [Layout 2 cols]:
    [Left 30%]: Sidebar danh sách cuộc tư vấn
      Card mỗi consultation:
        Avatar dược sĩ
        Tên dược sĩ
        Last message preview
        Time
        Pill "Đang tư vấn" / "Đã hoàn thành"

      [Button] + Tư vấn mới

    [Right 70%]: Chat window
      [Header]:
        Avatar + Tên dược sĩ Lê Văn Bình
        Pill (sage pulse) "Đang trực tuyến"

      [Messages list scrollable]:
        Customer messages: align right, mint bg
        Pharmacist messages: align left, surface bg
        Mỗi message: text + timestamp small

      [Composer]:
        Textarea + [Send button]
        Helper: "Mô tả triệu chứng càng chi tiết, tư vấn càng chính xác"

  [Note section dưới]:
    Caption: Tư vấn online không thay thế khám bác sĩ. Trường hợp khẩn cấp gọi 115.
```

### Vietnamese content

Lấy từ `data/consultations.js` — nội dung chat đầy đủ về paracetamol, đau đầu (consultation CS-001).

---

## Vietnamese Content Sources Recap

| Screen | PDF reference |
|---|---|
| Homepage stats | 5.1 (15 chi nhánh) + BR06 (2h) |
| Homepage trust | NFR11 (Luật Dược) |
| Login note | BR02 (3 lần khóa) |
| Product detail prescription warning | BR01 |
| Product detail expiry warning | BR04 |
| Cart payment notes | BR05, BR06 |
| Checkout payment methods | BR05 |
| Order tracking timeline | UC 5.3.6 statuses |
| Order tracking cancel rule | BR09 |
| Order tracking review | BR07 |
| Prescription upload rules | BR01 |
| Consultation messages | data/consultations.js |

## Verification Checklist

- [ ] 12 page files đã có content (không còn "Coming soon")
- [ ] Homepage có hero, stats strip, services grid (1 dark card), dark slab, featured products, trust section, footer
- [ ] Italic-headline pattern thử và quyết định nhất quán
- [ ] Product listing: 12 sản phẩm hiển thị, filter sidebar đầy đủ
- [ ] Product detail: hiển thị badge "Cần kê đơn" cho P002, P006, P008, P010
- [ ] Cart: tổng tiền tính đúng (visual mock — chỉ cần render ra số đẹp), warning BR05/BR06
- [ ] Checkout: 5 phương thức thanh toán hiển thị
- [ ] Prescription upload: drop zone, instructions BR01
- [ ] Order tracking: timeline đầy đủ với 4-5 bước, conditional cancel button
- [ ] Order history: filter tabs, list view với badges
- [ ] Consultation: 2 col layout, message bubbles trái/phải khác nhau
- [ ] Login/Register/Forgot: AuthLayout với brand panel right
- [ ] Mọi button đều navigate (no dead clicks)
- [ ] RoleSwitcher vẫn visible trên customer pages
- [ ] Tiếng Việt render đẹp trên mọi màn

## Output sau Phase 06

```
src/pages/
├── shared/
│   ├── Login.jsx
│   ├── Register.jsx
│   └── ForgotPassword.jsx
└── customer/
    ├── Homepage.jsx              ← brand showcase
    ├── ProductListing.jsx
    ├── ProductDetail.jsx
    ├── Cart.jsx
    ├── Checkout.jsx
    ├── PrescriptionUpload.jsx
    ├── OrderTracking.jsx
    ├── OrderHistory.jsx
    └── ConsultationChat.jsx
```

→ Sang **Phase 07 — Pharmacist Module**.
