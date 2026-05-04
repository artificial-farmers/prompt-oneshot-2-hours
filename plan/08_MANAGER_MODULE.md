# Phase 08 — Manager Module (5 screens)

> **Goal:** Build 5 màn cho Quản lý nhà thuốc. Manager Dashboard là **wow factor #2** sau Homepage — biểu đồ Recharts với palette sage tạo ấn tượng cho buổi báo cáo.
> **Prerequisites:** Phase 07 hoàn thành
> **Estimated time:** 0.5 ngày

> **Tham chiếu PDF:** UC 5.3.11 (Quản lý sản phẩm), 5.3.12 (Quản lý đơn hàng), 5.3.13 (Quản lý tồn kho), 5.3.14 (Báo cáo thống kê), FR18-FR20, BR03, BR04, BR12

---

## Screens

| # | Screen | Route | Use Case |
|---|---|---|---|
| 1 | Manager Dashboard | `/manager` | (overview) |
| 2 | Product Management | `/manager/products` | UC 5.3.11 |
| 3 | Order Management | `/manager/orders` | UC 5.3.12 |
| 4 | Inventory Management | `/manager/inventory` | UC 5.3.13, BR03, BR04, BR12 |
| 5 | Reports | `/manager/reports` | UC 5.3.14, FR20 |

---

## 1. Manager Dashboard (`/manager`) — WOW FACTOR

### Layout

```
[Header section]
  Eyebrow: TỔNG QUAN
  H2 (serif): Chào *anh Long*.
  Lead: Doanh thu hôm nay 12.450.000 ₫ — tăng 8% so với hôm qua

  [Filter bar]:
    Date range: [Hôm nay ▼] / [7 ngày qua] / [30 ngày qua] / [Tùy chọn]
    Branch: [Tất cả chi nhánh ▼] / dropdown 15 chi nhánh

[KPI cards — 4 cols]:
  Card 1: Doanh thu hôm nay
    Stat: 12.450.000 ₫ (serif)
    Caption: ↑ 8% so với hôm qua
    Mini sparkline (recharts AreaChart 30px tall)
  Card 2: Đơn hàng
    Stat: 47
    Caption: ↑ 5 đơn so với hôm qua
  Card 3: Đơn kê đơn duyệt
    Stat: 12 / 16
    Caption: 75% tỷ lệ duyệt
  Card 4: Khách hàng mới
    Stat: 8
    Caption: ↑ 2 so với hôm qua

[Section: Doanh thu — large chart]
  H3: Doanh thu 14 ngày gần nhất
  [Recharts LineChart hoặc AreaChart full width 400px tall]:
    X axis: ngày 21/04 → 04/05
    Y axis: VNĐ (format 1M = 1 triệu)
    Stroke: var(--sage)
    Fill: gradient sage → transparent (AreaChart)
    Tooltip: format VNĐ + số đơn
  Legend: Doanh thu · Số đơn (kép trục)

[2 cols]:
  [Left 60%]: Top sản phẩm bán chạy
    H3: Top 5 sản phẩm
    [Recharts BarChart horizontal, 300px tall]:
      Bars: name = product name, value = sold count
      Color: var(--sage), hover sage-light
    Hoặc: List with bars (mini progress)

  [Right 40%]: Hiệu suất chi nhánh
    H3: Top 5 chi nhánh
    List of branches:
      Tên + Doanh thu + tỷ lệ %
      Bar (visual mini progress)
      ★ rating mini

[Section: Cảnh báo]
  H3: Cảnh báo cần xử lý
  Grid 3 cols:
    Card warning: 6 sản phẩm tồn kho thấp (BR03)
      [Button link]: Xem chi tiết → /manager/inventory
    Card warning: 3 sản phẩm sắp hết hạn (BR04)
      [Button link]: Xem chi tiết → /manager/inventory
    Card info: 4 đơn kê đơn chờ duyệt
      [Button link]: Sang duyệt → /staff/prescriptions
```

### Chart implementation notes

```jsx
// Sử dụng Recharts với palette sage thay vì default colors
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { revenueByDay } from '../../data';

<ResponsiveContainer width="100%" height={400}>
  <AreaChart data={revenueByDay}>
    <defs>
      <linearGradient id="sageGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2d5a3d" stopOpacity={0.3} />
        <stop offset="100%" stopColor="#2d5a3d" stopOpacity={0} />
      </linearGradient>
    </defs>
    <CartesianGrid stroke="#e4e6e0" strokeDasharray="3 3" />
    <XAxis dataKey="date" stroke="#5a6862" />
    <YAxis stroke="#5a6862" />
    <Tooltip
      contentStyle={{
        backgroundColor: '#fff',
        border: '1px solid #e4e6e0',
        borderRadius: '20px',
        fontFamily: 'Geist',
      }}
    />
    <Area type="monotone" dataKey="revenue" stroke="#2d5a3d" strokeWidth={2} fill="url(#sageGradient)" />
  </AreaChart>
</ResponsiveContainer>
```

**Quan trọng:** Tooltip background, font, border phải khớp design system. Don't use Recharts defaults.

### Vietnamese content

- Greeting: "Chào *anh Long*" — currentUser.manager Phạm Văn Long
- KPIs từ `data/reports.js` dashboardKPIs
- Chart data từ `revenueByDay` (14 ngày), `topProducts`, `branchPerformance`

---

## 2. Product Management (`/manager/products`) — UC 5.3.11

### Layout

```
[Header]
  H2: Quản lý sản phẩm
  Lead: 12 sản phẩm trên hệ thống

  [Toolbar]:
    [Button primary]: + Thêm sản phẩm
    [Search]: Tìm theo tên, SKU
    [Filter]: Danh mục / Loại thuốc / Tồn kho

[Table]:
  Columns:
    | ☐ | Ảnh | Tên thuốc | SKU | Danh mục | Giá | Tồn kho | HSD | Trạng thái | Hành động |

  Rows: 12 sản phẩm
  Mỗi row:
    Tên + brand caption
    SKU
    Danh mục badge
    Price (number Vietnamese format)
    Stock: số + warning icon nếu < 10 (BR03)
    HSD: date + warning icon nếu < 30 ngày (BR04)
    Status: Pill (Đang bán / Hết hàng / Ngưng kinh doanh)
    Actions: [✎ Sửa] [🗑 Xóa]

[Pagination]
```

### Add/Edit modal hoặc page

Khi click "Thêm" hoặc "Sửa":
- Open modal large hoặc navigate to `/manager/products/new` (or edit)
- Form fields:
  - Tên thuốc *
  - SKU *
  - Brand (Hãng sản xuất)
  - Danh mục (Select)
  - Loại thuốc: Radio "Không kê đơn" / "Kê đơn" (BR01)
  - Giá bán *
  - Đơn vị (vd "hộp 10 vỉ x 10 viên")
  - Tồn kho ban đầu
  - HSD
  - Hình ảnh upload
  - Mô tả: Thành phần, Công dụng, Liều dùng, Tác dụng phụ (textareas)
  - [Button primary]: Lưu
  - [Button ghost]: Hủy

---

## 3. Order Management (`/manager/orders`) — UC 5.3.12

Tương tự `/staff/orders` nhưng có quyền cao hơn:

### Layout

```
[Header]
  H2: Quản lý đơn hàng
  Lead: 47 đơn hôm nay · 8 chờ xác nhận

  [Stats summary mini]:
    Hôm nay 47 · Tuần này 312 · Tháng này 1.245

  [Filter tabs status]
  [Search + date range + branch filter]

[Table — same as pharmacist's but extra columns]:
  | Mã | Khách | SP | Tổng | TT | Đặt lúc | Chi nhánh | Dược sĩ duyệt | Trạng thái | Hành động |

  Manager actions trên mỗi row:
    [Xem] [Hủy đơn (lý do)] [Hoàn tiền] [Khiếu nại]
```

### Special Manager-only actions

- Hủy đơn ở mọi status (không chỉ Chờ xác nhận như BR09)
- Hoàn tiền sau khi hủy
- Xem khiếu nại / phản ánh từ khách
- Override quyết định của dược sĩ (vd ghi đè reject prescription)

---

## 4. Inventory Management (`/manager/inventory`) — UC 5.3.13, BR12

### Layout

```
[Header]
  H2: Quản lý kho hàng
  Lead: 12 sản phẩm · 15 chi nhánh

  [Filter bar]:
    Branch: [Chi nhánh] dropdown (15 chi nhánh)
    Status: [Tất cả] / [Tồn kho thấp] / [Sắp hết hạn] / [Hết hàng]
    Search

[Alert banner — top]:
  Pill warning: ⚠ 6 sản phẩm dưới ngưỡng (BR03) · 3 sản phẩm sắp hết hạn (BR04)

[Tab view]:
  Tab 1: "Theo sản phẩm" (default)
    Table columns:
      | Sản phẩm | Tổng tồn | Q1 | Q3 | Tân Bình | Bình Thạnh | ... | HSD gần nhất | Status |

    Mỗi cell tồn kho:
      - Bình thường: số đen
      - Thấp: số amber với icon ⚠ (BR03)
      - 0: số đỏ với icon ✗

    Click row → modal chi tiết (history nhập/xuất, theo dõi BR12 multi-branch)

  Tab 2: "Theo chi nhánh"
    Cards 15 chi nhánh:
      Tên + city
      Stat: tổng SKU · tổng giá trị tồn
      Mini chart bar: top 3 sản phẩm tồn nhiều nhất
      [Link]: Xem chi tiết

  Tab 3: "Cảnh báo BR03 / BR04"
    List:
      Mỗi item: sản phẩm + chi nhánh + lý do cảnh báo + [Button] Đặt nhập

[Toolbar bottom]:
  [Button primary]: + Tạo phiếu nhập kho
  [Button ghost]: Chuyển hàng giữa chi nhánh (BR12)
  [Button ghost]: Xuất Excel báo cáo tồn
```

### Vietnamese content

- 15 chi nhánh từ `data/branches.js`
- BR03 ngưỡng = 10
- BR04 ngưỡng = 30 ngày
- BR12: theo dõi tồn nhiều chi nhánh

---

## 5. Reports (`/manager/reports`) — UC 5.3.14, FR20

### Layout

```
[Header]
  H2: Báo cáo *thống kê*.
  Lead: Phân tích doanh thu, sản phẩm, hiệu suất

  [Filter top]:
    Loại báo cáo: [Doanh thu ▼] / [Sản phẩm] / [Khách hàng] / [Nhân viên] / [Tồn kho]
    Khoảng thời gian: Date range picker
    Chi nhánh: dropdown
    [Button]: Xuất PDF · Xuất Excel · In

[Section "Tổng quan"]:
  Stat strip 4 cols:
    Tổng doanh thu: 365.000.000 ₫
    Tổng đơn: 1.245
    Đơn TB: 293.000 ₫
    Khách hàng mới: 87

[Section "Doanh thu theo tháng"]:
  H3: Doanh thu 5 tháng gần đây
  [Recharts BarChart] vertical bars
  Data: revenueByMonth từ data/reports.js
  Bars: var(--sage)

[Section "Phân bổ doanh thu"]:
  Grid 2 cols:
    [Left]: PieChart phân loại doanh thu theo danh mục
      Colors: sage palette gradients (#2d5a3d, #5a8a6a, #8fc8a4, ...)
    [Right]: List tỷ lệ
      Giảm đau, hạ sốt — 28%
      Vitamin & khoáng chất — 25%
      Kháng sinh — 18%
      ...

[Section "Top 10 sản phẩm"]:
  Table:
    | # | Sản phẩm | Số lượng bán | Doanh thu | % so với tổng |

[Section "Hiệu suất nhân viên"]:
  Table:
    | Nhân viên | Đơn xử lý | Đơn kê đơn duyệt | Tỷ lệ duyệt | Tư vấn |

  Sample data:
    Lê Văn Bình — 142 đơn — 38 đơn KĐ — 95% — 12 tư vấn
    Trần Thị Hoa — 128 đơn — 32 đơn KĐ — 88% — 18 tư vấn
    Nguyễn Quốc Dũng — 95 đơn — 21 đơn KĐ — 92% — 6 tư vấn
```

### Charts to include

1. **Doanh thu 14 ngày** — AreaChart (đã có ở Dashboard)
2. **Doanh thu theo tháng** — BarChart vertical
3. **Phân bổ danh mục** — PieChart hoặc DonutChart
4. **Top sản phẩm** — BarChart horizontal
5. **Hiệu suất chi nhánh** — Mixed (BarChart + LineChart cho tăng trưởng)

Tất cả dùng palette sage gradient, font Geist trong tooltip, border-radius card.

---

## Vietnamese Content Sources Recap

| Screen | PDF reference / Mock |
|---|---|
| Dashboard greeting | currentUser.manager (Phạm Văn Long) |
| Dashboard KPIs | data/reports.js dashboardKPIs |
| Revenue chart | data/reports.js revenueByDay |
| Top products | data/reports.js topProducts |
| Branch performance | data/reports.js branchPerformance + data/branches.js |
| Product management | data/products.js (12 sản phẩm) |
| Order management | data/orders.js |
| Inventory BR03/BR04 | products with low stock + expiry < 30 |
| Inventory branches | 15 chi nhánh BR12 |
| Reports staff perf | Mock data 3 dược sĩ |

## Verification Checklist

- [ ] 5 page files trong `src/pages/manager/` có content
- [ ] Dashboard render Recharts AreaChart đầy đủ palette sage
- [ ] Tooltip Recharts dùng font Geist + border-radius 20px
- [ ] KPI cards với numbers từ mock
- [ ] Top products bar chart hiển thị đúng top 5
- [ ] Product management table 12 rows với warning icons cho BR03/BR04
- [ ] Order management filter tabs với count đúng
- [ ] Inventory tab "Theo sản phẩm": matrix product × branch
- [ ] Inventory tab "Theo chi nhánh": 15 cards
- [ ] Inventory cảnh báo banner BR03/BR04
- [ ] Reports có ít nhất 3 charts (line/area, bar, pie)
- [ ] Tất cả number format Việt (vd 12.450.000 ₫)
- [ ] Tiếng Việt render đúng trong chart labels và tooltips

## Output sau Phase 08

```
src/pages/manager/
├── ManagerDashboard.jsx     ← wow factor charts
├── ProductManagement.jsx
├── OrderManagement.jsx
├── InventoryManagement.jsx
└── Reports.jsx
```

→ Sang **Phase 09 — Admin Module**.
