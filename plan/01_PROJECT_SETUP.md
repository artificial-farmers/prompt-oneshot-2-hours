# Phase 01 — Project Setup

> **Goal:** Khởi tạo dự án Vite + React, cài Tailwind, dựng cấu trúc thư mục, đảm bảo dev server chạy được.
> **Prerequisites:** Không
> **Estimated time:** 0.25 ngày (~2 giờ)

---

## Deliverables

- Project Vite + React chạy được trên `localhost:5173`
- Tailwind CSS đã cài và hoạt động
- React Router v6 đã cài
- Recharts đã cài
- Cấu trúc thư mục đầy đủ
- Font Geist + Instrument Serif đã link

## Steps

### Step 1.1 — Khởi tạo Vite project

```bash
npm create vite@latest pharmacyonline -- --template react
cd pharmacyonline
npm install
```

**Lưu ý:** Dùng template `react`, không phải `react-ts`. Demo tĩnh không cần TypeScript — sẽ làm chậm tiến độ mà không thêm value cho PoC.

### Step 1.2 — Cài Tailwind CSS

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Cập nhật `tailwind.config.js` (config chi tiết sẽ làm ở Phase 02 — bây giờ chỉ cần `content` paths đúng).

Cập nhật `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Verify: Chạy `npm run dev`, thêm class `bg-red-500` vào `<div>` để test, thấy đỏ là OK.

### Step 1.3 — Cài thư viện cần thiết

```bash
npm install react-router-dom@^6 recharts lucide-react
```

- `react-router-dom` — routing
- `recharts` — biểu đồ trong Manager dashboard
- `lucide-react` — icon library (Meridian design system §6 quy định)

### Step 1.4 — Link fonts trong `index.html`

Thêm vào `<head>` của `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&display=swap" rel="stylesheet">
```

Đổi `<title>` thành `PharmacyOnline`.

### Step 1.5 — Tạo cấu trúc thư mục

```
src/
├── assets/                 # ảnh, logo
├── components/
│   ├── primitives/        # 8 component cơ sở (Phase 03)
│   ├── layouts/           # 4 layout theo role (Phase 05)
│   └── shared/            # Header, Footer, RoleSwitcher
├── data/                  # mock data tiếng Việt (Phase 04)
│   ├── products.js
│   ├── orders.js
│   ├── users.js
│   ├── prescriptions.js
│   ├── consultations.js
│   ├── reports.js
│   └── index.js
├── pages/
│   ├── shared/            # Login, Register, ForgotPassword
│   ├── customer/          # 9 màn khách hàng
│   ├── pharmacist/        # 4 màn dược sĩ
│   ├── manager/           # 5 màn quản lý
│   └── admin/             # 3 màn admin
├── styles/
│   └── globals.css        # bổ sung styles ngoài Tailwind
├── App.jsx                # Routes
├── main.jsx
└── index.css              # Tailwind directives
```

Tạo các thư mục trống bằng `.gitkeep` nếu cần.

### Step 1.6 — Sửa `App.jsx` thành placeholder

Tạm thời `App.jsx` chỉ render một màn welcome:

```jsx
export default function App() {
  return (
    <div className="min-h-screen bg-[#fafaf7] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl" style={{ fontFamily: "'Instrument Serif', serif" }}>
          PharmacyOnline
        </h1>
        <p className="mt-4 text-[#5a6862]" style={{ fontFamily: "'Geist', sans-serif" }}>
          Dự án đang được khởi tạo
        </p>
      </div>
    </div>
  );
}
```

Đây là sanity check rằng fonts load được, màu sage palette hiển thị đúng trên `--bg`. Nếu chữ Instrument Serif không hiện đúng → fix font link trước khi đi tiếp.

### Step 1.7 — Cấu hình `package.json` scripts

Verify scripts có sẵn:
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```

## Vietnamese Content (PDF references)

Phase này chưa làm content — chỉ setup. Nhưng đảm bảo:

- Title `<title>PharmacyOnline</title>` (theo PDF mục 1)
- `lang="vi"` trên thẻ `<html>` trong `index.html`
- Welcome text "Dự án đang được khởi tạo" — chỉ là placeholder, sẽ thay ở Phase 06

## Verification Checklist

Trước khi sang Phase 02, verify:

- [ ] `npm run dev` mở `localhost:5173` không lỗi
- [ ] Trang welcome hiển thị "PharmacyOnline" với font Instrument Serif (chữ có nét chân, italic-able)
- [ ] Body text hiển thị với font Geist (sans-serif, hơi geometric)
- [ ] Tailwind classes hoạt động (test với `bg-red-500`)
- [ ] React Router đã import được không lỗi (test: `import { BrowserRouter } from 'react-router-dom'`)
- [ ] Recharts đã import được (test: `import { LineChart } from 'recharts'`)
- [ ] Lucide icons hiển thị (test: `<Search size={24} />` từ `lucide-react`)
- [ ] Cấu trúc thư mục đầy đủ theo Step 1.5
- [ ] Page background là `#fafaf7` (warm off-white), không pure white
- [ ] `<html lang="vi">` đã set
- [ ] Tiếng Việt có dấu render đúng trong cả Instrument Serif và Geist (test với "Nhà thuốc trực tuyến — đáng tin cậy")

## Common Issues

**Font không load:**
- Kiểm tra network tab trong DevTools — `fonts.googleapis.com` request có 200 OK?
- Thử thay `&display=swap` bằng `&display=block` để force load trước khi render
- Verify URL không bị typo (Geist phải có cap G, Instrument+Serif không phải Instrument-Serif)

**Tailwind không hoạt động:**
- Verify `content: ["./index.html", "./src/**/*.{js,jsx}"]` trong `tailwind.config.js`
- Verify 3 directive `@tailwind` trong `index.css`
- Verify `index.css` được import trong `main.jsx`

**Tiếng Việt bị lỗi font:**
- Geist hỗ trợ Latin Extended (đầy đủ dấu Việt) — verify
- Instrument Serif cũng hỗ trợ — nhưng test thực tế với câu "Bạn cần thuốc gì?"
- Nếu thiếu glyph, fallback bằng `font-family: 'Instrument Serif', 'Times New Roman', serif`

## Output cần có sau Phase 01

```
pharmacyonline/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── components/{primitives,layouts,shared}/
│   ├── data/
│   ├── pages/{shared,customer,pharmacist,manager,admin}/
│   ├── styles/
│   ├── App.jsx           ← welcome placeholder
│   ├── main.jsx
│   └── index.css         ← Tailwind directives
├── index.html            ← fonts linked, lang="vi", title set
├── package.json          ← all deps installed
├── tailwind.config.js    ← basic content paths
└── postcss.config.js
```

→ Sang **Phase 02 — Design Tokens**.
