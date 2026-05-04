# Phase 09 — Admin Module (3 screens)

> **Goal:** Build 3 màn cho Quản trị hệ thống. Đây là lớp cao nhất — quản lý người dùng, phân quyền, xem nhật ký toàn hệ thống. Phase này cũng nơi hiển thị toàn bộ FR/NFR/BR như "minh chứng requirements coverage" cho buổi báo cáo.
> **Prerequisites:** Phase 08 hoàn thành
> **Estimated time:** 0.25 ngày

> **Tham chiếu PDF:** FR21 (Quản lý người dùng), FR22 (Giám sát), BR08 (Phân quyền), BR10/BR11 (Backup, Bảo mật), NFR01-NFR12

---

## Screens

| # | Screen | Route | FR / BR |
|---|---|---|---|
| 1 | User Management | `/admin` | FR21 |
| 2 | Roles & Permissions | `/admin/roles` | BR08, FR21 |
| 3 | System Logs | `/admin/logs` | FR22, BR10, BR11 |

---

## 1. User Management (`/admin`) — FR21

### Layout

```
[Header]
  H2: Quản lý người dùng
  Lead: 12 người dùng · 4 vai trò

  [Stat strip mini]:
    Khách hàng: 3 | Dược sĩ: 3 | Quản lý: 3 | Admin: 3

  [Toolbar]:
    [Button primary]: + Thêm người dùng
    [Search]: Tìm theo tên, email, SĐT
    [Filter]:
      Vai trò: Tất cả / Khách hàng / Dược sĩ / Quản lý / Admin
      Trạng thái: Hoạt động / Tạm khóa / Đã xóa

[Table]:
  Columns:
    | Avatar | Tên | Email | SĐT | Vai trò | Chi nhánh | Tạo lúc | Trạng thái | Hành động |

  Rows: 12 users từ data/users.js (allUsers)
    Trần Minh Hoàng — Khách hàng
    Nguyễn Thị Lan — Khách hàng
    Phạm Quốc Huy — Khách hàng
    Lê Văn Bình — Dược sĩ — PharmacyOnline Q1
    Trần Thị Hoa — Dược sĩ — PharmacyOnline Q1
    Nguyễn Quốc Dũng — Dược sĩ — PharmacyOnline Q3
    Phạm Văn Long — Quản lý — PharmacyOnline Q1
    Nguyễn Thị Mai — Quản lý — PharmacyOnline Q3
    Trần Quốc Bảo — Quản lý — Toàn hệ thống
    Nguyễn Văn Hùng — Admin
    Trần Minh Khoa — Admin
    Lê Hoàng Nam — Admin

  Vai trò column: Pill với tone tương ứng (sage cho Admin, mint cho Quản lý, neutral cho Dược sĩ và Khách)

  Actions menu (3 dots):
    Xem chi tiết
    Chỉnh sửa
    Đặt lại mật khẩu
    Tạm khóa / Mở khóa
    Xóa

[Pagination]
```

### Add/Edit User modal

```
[Modal]:
  H3: Thêm người dùng mới (hoặc Chỉnh sửa)

  Form:
    Họ và tên *
    Email *
    Số điện thoại *
    Vai trò: [Select] Khách hàng / Dược sĩ / Quản lý / Admin
    Chi nhánh (nếu Dược sĩ/Quản lý): [Select] 15 chi nhánh
    Mật khẩu tạm thời (sẽ gửi qua email)
    [☑] Yêu cầu đổi mật khẩu lần đăng nhập đầu

  [Button primary]: Lưu
  [Button ghost]: Hủy
```

---

## 2. Roles & Permissions (`/admin/roles`) — BR08

### Layout

```
[Header]
  H2: Phân quyền hệ thống
  Lead: 4 vai trò · BR08 quản lý phân quyền theo vai trò

  Pill (info): BR08 — Hệ thống áp dụng RBAC (Role-Based Access Control)

[Tabs]:
  Tab 1: "Vai trò" (default)
  Tab 2: "Ma trận quyền"
  Tab 3: "Lịch sử thay đổi"

[Tab 1 content — 4 role cards]:
  Card mỗi vai trò (Khách hàng / Dược sĩ / Quản lý / Admin):
    Eyebrow + H3 (sage): Tên vai trò
    Caption: Số người dùng có vai trò này
    List quyền (max 5 dòng đầu, "Xem thêm 12 quyền"):
      ✓ Xem sản phẩm
      ✓ Đặt hàng
      ✓ Quản lý đơn của mình
      ...
    [Button link]: Chỉnh sửa quyền →

[Tab 2 — Permission Matrix]:
  Table:
    | Chức năng | Khách hàng | Dược sĩ | Quản lý | Admin |
    | Xem sản phẩm | ✓ | ✓ | ✓ | ✓ |
    | Đặt hàng | ✓ | — | — | — |
    | Xác nhận đơn | — | ✓ | ✓ | ✓ |
    | Duyệt đơn kê đơn | — | ✓ | ✓ | ✓ |
    | Quản lý sản phẩm | — | — | ✓ | ✓ |
    | Báo cáo doanh thu | — | — | ✓ | ✓ |
    | Quản lý người dùng | — | — | — | ✓ |
    | Phân quyền | — | — | — | ✓ |
    | Cấu hình hệ thống | — | — | — | ✓ |
    | Xem nhật ký | — | — | ✓ | ✓ |

  Cells: ✓ (sage) hoặc — (ink-soft)
  [Button]: Xuất Excel ma trận quyền

[Tab 3 — Audit log thay đổi quyền]:
  Mini list (5-10 entries):
    "20:30 03/05/2026 — Nguyễn Văn Hùng đã thêm quyền 'Báo cáo' cho vai trò Quản lý"
    "14:15 02/05/2026 — Trần Minh Khoa đã tạo người dùng mới: Lê Hoàng Nam (Admin)"
```

---

## 3. System Logs (`/admin/logs`) — FR22, BR10, BR11

### Layout

```
[Header]
  H2: Nhật ký *hệ thống*.
  Lead: Theo dõi hoạt động và phát hiện bất thường (FR22)

  [Pills info row]:
    Pill: BR10 — Sao lưu hàng ngày 02:00
    Pill: BR11 — Mã hóa dữ liệu nhạy cảm
    Pill: NFR03 — Bảo mật

  [Filter top]:
    Loại sự kiện: [Tất cả ▼] / Đăng nhập / Đăng ký / Đặt hàng / Duyệt đơn / Cập nhật / Xóa / Lỗi hệ thống / Bất thường
    Người dùng: search
    Khoảng thời gian: Date range picker
    Mức độ: Info / Warning / Error / Critical

[Stat strip]:
  Hôm nay: 1.245 logs · 12 cảnh báo · 0 lỗi nghiêm trọng

[Section "Cảnh báo bất thường"]:
  H3: Bất thường gần đây (FR22)
  Cards 2-3:
    [Warning icon] Đăng nhập sai 3 lần — IP 113.161.x.x — 14:23 04/05 — BR02 trigger
    [Warning] Cố gắng truy cập trái phép tới /admin — User C001 — 11:00 04/05
    [Info] Sao lưu DB hoàn thành — 02:00 04/05 — BR10

[Section "Toàn bộ nhật ký"]:
  H3: Toàn bộ nhật ký
  [Table]:
    | Thời gian | Người dùng | Vai trò | Hành động | Đối tượng | IP | Trạng thái |

  Sample rows (15-20):
    11:30 04/05 | Lê Văn Bình | Dược sĩ | Duyệt đơn thuốc | RX-001 | 192.168.1.10 | ✓
    11:15 04/05 | Trần Minh Hoàng | Khách hàng | Đặt đơn hàng | PO-2026-0008 | 113.161.x.x | ✓
    10:45 04/05 | Nguyễn Văn Hùng | Admin | Cập nhật vai trò | M001 | 192.168.1.5 | ✓
    10:30 04/05 | Phạm Văn Long | Quản lý | Xem báo cáo doanh thu | Tháng 4/2026 | 192.168.1.20 | ✓
    09:20 04/05 | (chưa xác thực) | — | Đăng nhập thất bại | account: testxxx | 113.161.x.x | ✗ (BR02)
    09:15 04/05 | Trần Minh Hoàng | Khách hàng | Đăng nhập | — | 113.161.x.x | ✓
    ...

  [Button]: Xuất Excel · Xem chi tiết log
  [Pagination]

[Section "Cấu hình bảo mật & sao lưu"]:
  Grid 3 cols:
    Card "Sao lưu" (BR10):
      Tần suất: Hàng ngày 02:00
      Lưu trữ: 30 ngày
      Lần cuối: 02:00 · 04/05 · 12.4 GB
      Trạng thái: ✓ Thành công
      [Button ghost]: Sao lưu thủ công

    Card "Mã hóa" (BR11):
      Algorithm: AES-256
      Phạm vi: Mật khẩu, thông tin thanh toán, đơn thuốc
      Chứng chỉ SSL: Hợp lệ đến 31/12/2026
      [Button ghost]: Quay vòng khóa

    Card "Tuân thủ" (NFR11):
      Luật Dược Việt Nam 2016: ✓
      Nghị định 54/2017: ✓
      Quy chuẩn ATTT NN: ✓
      [Button link]: Xem báo cáo audit
```

### Vietnamese content

- BR10/BR11/BR02 content từ `data/businessRules.js`
- NFR03/NFR11 từ `data/requirements.js`
- Tên người dùng từ `data/users.js`

---

## Bonus: Trang "Giới thiệu hệ thống" (optional, dùng cho báo cáo)

Có thể thêm route `/admin/about` (hoặc tab trong Admin Dashboard) hiển thị:

- Mô tả dự án (PDF mục 1.1)
- 4 nhóm stakeholder (PDF 4.1)
- Liệt kê 14 use cases (PDF 5.3)
- Liệt kê 12 BR (data/businessRules.js — render tất cả)
- Liệt kê 23 FR (data/requirements.js)
- Liệt kê 12 NFR

Đây là "demo trick" — buổi báo cáo có thể nhảy vào trang này để chứng minh "hệ thống đáp ứng đủ requirements". Optional nhưng đáng làm nếu còn thời gian.

---

## Vietnamese Content Sources Recap

| Screen | PDF reference / Mock |
|---|---|
| User Management | data/users.js (12 users) |
| Roles permission matrix | BR08 + 4 vai trò PDF 4.1 |
| System logs sample | Mock 15-20 entries |
| BR10 (sao lưu) | data/businessRules.js |
| BR11 (mã hóa) | data/businessRules.js |
| BR02 (lockout 3 lần) | data/businessRules.js |
| NFR03 (bảo mật) | data/requirements.js |
| NFR11 (tuân thủ Luật Dược) | data/requirements.js |

## Verification Checklist

- [ ] 3 page files trong `src/pages/admin/` có content
- [ ] User Management table 12 rows với 4 vai trò
- [ ] Vai trò pill có color tone đúng (Admin sage, Quản lý mint, etc.)
- [ ] Roles & Permissions có 3 tabs hoạt động
- [ ] Permission matrix table 10+ functions × 4 roles
- [ ] System Logs có cảnh báo bất thường section nổi bật
- [ ] Logs table 15+ rows với mix các events
- [ ] BR10/BR11/BR02 references hiển thị
- [ ] Card "Sao lưu" / "Mã hóa" / "Tuân thủ" đầy đủ
- [ ] Tiếng Việt user names + actions render đúng

## Output sau Phase 09

```
src/pages/admin/
├── UserManagement.jsx
├── RolesPermissions.jsx
└── SystemLogs.jsx
```

→ Sang **Phase 10 — Polish & Demo Prep**.
