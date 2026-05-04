# PharmacyOnline — Static UI Demo Plan

> **Project:** PharmacyOnline (UI-only PoC for IUH report — Nhóm 23)
> **Stack:** Vite + React + Tailwind CSS + React Router v6 + Recharts
> **Design system:** Meridian Pharmacy "Clinical Trust" (sage palette, Instrument Serif + Geist)
> **Language:** Tiếng Việt (toàn bộ UI)
> **Viewport:** Desktop-only (1280px container, no mobile breakpoint)
> **Estimated time:** ~5 days of focused work

---

## Mục tiêu của bộ plan này

Bộ markdown plans này hướng dẫn xây dựng một bản demo UI **tĩnh** (không có business logic) cho hệ thống PharmacyOnline. Mục tiêu là:

1. **Demo trực quan** cho buổi báo cáo môn Phân Tích & Quản Lý Yêu Cầu
2. **Bảo toàn 100%** nội dung tiếng Việt và các requirements từ PDF gốc
3. **Có thể điều hướng** giữa các màn hình và giữa 4 vai trò người dùng
4. **Tuân thủ chặt chẽ** Meridian Design System (sage palette, typography, spacing)

## Nguyên tắc thiết kế UI

- **Whitespace > content density.** Khoảng trắng rộng rãi, content vẫn đủ — không nhồi nhét.
- **Tĩnh nhưng "có vẻ thật".** Mọi nút bấm điều hướng tới màn tiếp theo một cách hợp lý.
- **Mock data nhất quán.** Cùng một sản phẩm, cùng một đơn hàng xuất hiện xuyên suốt các màn.
- **Tiếng Việt đầy đủ dấu.** Test rendering với Instrument Serif italic ở các headline tiếng Việt.

---

## Cách đọc plan

Các file được đánh số theo thứ tự thực thi. **Không skip phase.** Mỗi phase có:

- **Goal** — phase này đạt được gì
- **Prerequisites** — các phase cần hoàn thành trước
- **Deliverables** — file/component cụ thể cần tạo
- **Steps** — task có thứ tự
- **Vietnamese content** — tham chiếu đến mục PDF gốc
- **Verification** — checklist xác nhận hoàn thành

## Thứ tự thực thi

| # | File | Phase | Thời gian |
|---|---|---|---|
| 01 | `01_PROJECT_SETUP.md` | Khởi tạo Vite + React + cấu trúc thư mục | 0.25 ngày |
| 02 | `02_DESIGN_TOKENS.md` | Tailwind config + design tokens | 0.25 ngày |
| 03 | `03_PRIMITIVES.md` | 8 component cơ sở | 1 ngày |
| 04 | `04_MOCK_DATA.md` | Mock data tiếng Việt từ PDF | 0.5 ngày |
| 05 | `05_ROUTING_LAYOUTS.md` | Router + 4 layout theo vai trò + role switcher | 0.5 ngày |
| 06 | `06_CUSTOMER_MODULE.md` | 9 màn cho Khách hàng | 1.5 ngày |
| 07 | `07_PHARMACIST_MODULE.md` | 4 màn cho Dược sĩ / Nhân viên | 0.5 ngày |
| 08 | `08_MANAGER_MODULE.md` | 5 màn cho Quản lý | 0.5 ngày |
| 09 | `09_ADMIN_MODULE.md` | 3 màn cho Admin | 0.25 ngày |
| 10 | `10_POLISH_DEMO.md` | Polish, navigation flows, demo prep | 0.25 ngày |

**Tài liệu tham chiếu:**

- `SCREEN_INVENTORY.md` — Danh sách toàn bộ màn hình + route paths
- `REQUIREMENTS_MAPPING.md` — Mapping FR/NFR/BR/Use Case → màn hình

## Tổng số màn hình

**24 màn hình:**
- Shared: 3 (Đăng nhập, Đăng ký, Quên mật khẩu)
- Khách hàng: 9
- Dược sĩ / Nhân viên: 4
- Quản lý: 5
- Admin: 3

## Definition of Done (cho toàn bộ demo)

Trước khi gọi là "xong", verify:

- [ ] Toàn bộ 24 màn hình đã build và navigate được
- [ ] Role switcher chuyển đổi giữa 4 vai trò không lỗi
- [ ] Mỗi màn hình có ít nhất 1 link/button dẫn sang màn khác (no dead ends)
- [ ] Tất cả 23 FR (5.4.1) có đại diện trên ít nhất 1 màn
- [ ] Tất cả 14 use case (5.3) có đại diện
- [ ] Tất cả status đơn hàng tiếng Việt được hiển thị (Chờ xác nhận, Đang xử lý, Đang giao, Đã giao, Đã hủy, Đã từ chối)
- [ ] Toàn bộ chữ tiếng Việt render đúng dấu trong cả Geist và Instrument Serif
- [ ] Sage chỉ xuất hiện 1-2 lần per viewport (theo design system §2.2)
- [ ] Không có pure white (#fff) làm page background
- [ ] Không có Inter / Roboto / system fonts

## Lưu ý quan trọng về tiếng Việt + Instrument Serif

Italic-in-headline pattern của Meridian: *"Pharmacy that **shows up**"*. Khi làm tiếng Việt, italic trên dấu thanh trong Instrument Serif có thể trông kỳ. **Quy tắc:**

- Vẫn dùng pattern italic-sage cho headline
- Test sớm với câu thực tế (vd: *"Nhà thuốc **luôn sẵn sàng** khi bạn cần"*)
- Nếu trông không ổn, fallback: dùng sage color cho từ key, **không** italic
- Không bao giờ italic cả câu

Pattern test ở Phase 06 (Homepage). Nếu cần điều chỉnh, ghi chú vào `02_DESIGN_TOKENS.md` để áp dụng nhất quán.
