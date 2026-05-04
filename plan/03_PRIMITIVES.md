# Phase 03 — Primitive Components

> **Goal:** Build 8 component cơ sở theo Meridian spec. Mọi màn hình sau này sẽ ráp từ những primitives này.
> **Prerequisites:** Phase 02 hoàn thành
> **Estimated time:** 1 ngày

> **Tham chiếu:** Meridian §5 (Components), §7 (Motion)

---

## Vì sao build by hand thay vì shadcn/ui?

Meridian có quá nhiều override (full-pill button, custom shadow, sage rationing, no pure white, italic-serif headlines). Override shadcn sẽ tốn thời gian hơn build từ đầu. 8 primitive này = 1 ngày, sau đó mọi screen lắp ráp nhanh.

## Deliverables — 8 components trong `src/components/primitives/`

| # | File | Component | Reference |
|---|---|---|---|
| 1 | `Button.jsx` | `<Button variant primary\|ghost\|link>` | §5.2 |
| 2 | `Card.jsx` | `<Card variant default\|dark>` | §5.5 |
| 3 | `Pill.jsx` | `<Pill>` (status indicator with optional pulse dot) | §5.3 |
| 4 | `Stat.jsx` | `<Stat number unit label>` | §5.6 |
| 5 | `Input.jsx` | `<Input>`, `<Textarea>`, `<Select>` | §9 |
| 6 | `Badge.jsx` | `<Badge tone>` (cho trạng thái đơn hàng) | extension |
| 7 | `Table.jsx` | `<Table>` + sub-components | extension |
| 8 | `Section.jsx` | `<Section>` + `<SectionHeader>` (eyebrow + h2) | §4.2, §8.1 |

Plus `index.js` để export tất cả.

---

## Component Specs

### 1. `Button.jsx`

```jsx
// Meridian §5.2
// Variants: primary, ghost, link
// All variants: rounded-pill (100px)

import { ArrowRight } from 'lucide-react';

const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-pill font-medium transition-all duration-200';

const variantClasses = {
  primary: 'bg-ink text-bg hover:bg-sage px-6 py-3.5',
  ghost: 'bg-transparent text-ink border border-line hover:bg-surface px-6 py-3.5',
  nav: 'bg-ink text-bg hover:bg-sage px-[18px] py-2.5 text-sm',
  link: 'text-sage hover:gap-[10px] gap-[6px] p-0 group',
};

export function Button({
  variant = 'primary',
  children,
  className = '',
  showArrow = false,
  as: Component = 'button',
  ...props
}) {
  if (variant === 'link') {
    return (
      <Component
        className={`${baseClasses} ${variantClasses.link} ${className}`}
        {...props}
      >
        {children}
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </Component>
    );
  }

  return (
    <Component
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
      {showArrow && <ArrowRight size={16} />}
    </Component>
  );
}
```

**Test cases:**
- `<Button>Đặt thuốc ngay</Button>` → ink bg, hover sage
- `<Button variant="ghost">Đăng nhập</Button>` → transparent, line border
- `<Button variant="link">Xem chi tiết</Button>` → sage with arrow that animates on hover

---

### 2. `Card.jsx`

```jsx
// Meridian §5.5
// Default: --surface bg, --line border, --card radius (20px), padding 28px, min-height 280px
// Dark variant: --ink bg, --bg text, sage radial gradient

export function Card({
  variant = 'default',
  hoverable = true,
  className = '',
  children,
  icon,
  ...props
}) {
  const base = 'rounded-card p-7 flex flex-col transition-all duration-300';
  const variants = {
    default: `bg-surface border border-line min-h-[280px] ${
      hoverable ? 'hover:-translate-y-0.5 hover:shadow-card-hover hover:border-sage-soft' : ''
    }`,
    dark: 'bg-ink text-bg min-h-[280px] relative overflow-hidden bg-sage-radial',
  };

  return (
    <div className={`${base} ${variants[variant]} ${className}`} {...props}>
      {icon && (
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-6 ${
          variant === 'dark' ? 'bg-sage/20 text-sage-light' : 'bg-mint text-sage'
        }`}>
          {icon}
        </div>
      )}
      {children}
    </div>
  );
}

export function CardTitle({ variant = 'default', className = '', children }) {
  // §5.5: dark variant uses Instrument Serif 32px
  if (variant === 'dark') {
    return <h3 className={`font-serif text-h3-lg ${className}`}>{children}</h3>;
  }
  return <h3 className={`text-h3 ${className}`}>{children}</h3>;
}

export function CardBody({ className = '', children }) {
  return <p className={`text-body text-ink-soft mt-2 flex-1 ${className}`}>{children}</p>;
}
```

**Test cases:**
- Default card: tiêu đề, mô tả, link
- Dark card: span 2 cols trong grid, headline serif 32px
- Hover: lift -2px, shadow nhẹ, border sage

---

### 3. `Pill.jsx`

```jsx
// Meridian §5.3
// Hero pill với pulsing dot
// Tone: default (mint+sage), neutral (line+ink-soft)

export function Pill({ tone = 'default', pulse = false, children, className = '' }) {
  const tones = {
    default: 'bg-mint border-sage-soft text-sage',
    neutral: 'bg-surface border-line text-ink-soft',
  };

  return (
    <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-pill border text-sm ${tones[tone]} ${className}`}>
      {pulse && (
        <span className="w-2 h-2 rounded-full bg-sage animate-pulse-soft" />
      )}
      {children}
    </span>
  );
}
```

**Test:** `<Pill pulse>Đang giao tại 15 thành phố</Pill>` → mint bg, sage dot pulsing.

---

### 4. `Stat.jsx`

```jsx
// Meridian §5.6
// Number: Instrument Serif 48px, unit in <span> with sage color
// Label: 13px Geist ink-soft

export function Stat({ number, unit, label, className = '' }) {
  return (
    <div className={`p-8 ${className}`}>
      <p className="font-serif text-stat text-ink">
        {number}
        {unit && <span className="text-sage">{unit}</span>}
      </p>
      <p className="mt-2 text-caption text-ink-soft">{label}</p>
    </div>
  );
}

export function StatStrip({ stats }) {
  // §4.3: 4 equal columns separated by 1px line
  return (
    <div className="grid grid-cols-4 gap-px bg-line border border-line">
      {stats.map((s, i) => (
        <div key={i} className="bg-bg">
          <Stat {...s} />
        </div>
      ))}
    </div>
  );
}
```

---

### 5. `Input.jsx`

```jsx
// Meridian §9 — labels always paired
// White surface, line border, rounded-card

export function Input({ label, id, type = 'text', error, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-caption font-medium text-ink">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        className={`px-4 py-3 bg-surface border ${
          error ? 'border-red-400' : 'border-line'
        } rounded-card text-body text-ink placeholder:text-ink-soft focus:border-sage outline-none transition-colors`}
        {...props}
      />
      {error && <p className="text-caption text-red-500">{error}</p>}
    </div>
  );
}

export function Textarea({ label, id, error, className = '', rows = 4, ...props }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label htmlFor={id} className="text-caption font-medium text-ink">{label}</label>}
      <textarea
        id={id}
        rows={rows}
        className="px-4 py-3 bg-surface border border-line rounded-card text-body text-ink placeholder:text-ink-soft focus:border-sage outline-none transition-colors resize-y"
        {...props}
      />
      {error && <p className="text-caption text-red-500">{error}</p>}
    </div>
  );
}

export function Select({ label, id, options = [], className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label htmlFor={id} className="text-caption font-medium text-ink">{label}</label>}
      <select
        id={id}
        className="px-4 py-3 bg-surface border border-line rounded-card text-body text-ink focus:border-sage outline-none transition-colors"
        {...props}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

export function SearchCard({ placeholder = 'Tìm thuốc, hoạt chất, công dụng...', onSubmit }) {
  // Meridian §5.4 — embedded button in search card
  return (
    <form onSubmit={onSubmit} className="bg-surface border border-line rounded-card-lg shadow-soft p-2 flex items-center gap-2">
      <div className="pl-4 text-ink-soft">
        <SearchIcon />
      </div>
      <input
        type="search"
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none px-2 py-3 text-body text-ink placeholder:text-ink-soft"
      />
      <Button type="submit">Tìm kiếm</Button>
    </form>
  );
}
```

**Lưu ý §9:** Mọi input có `<label>` gắn với `htmlFor`. Placeholder không thay thế label.

---

### 6. `Badge.jsx`

```jsx
// Extension to Meridian — cho order status (PDF mục 5.3.6, BR09)
// Tones: pending, processing, shipping, delivered, cancelled, rejected

export function Badge({ tone = 'neutral', children, className = '' }) {
  const tones = {
    // Trạng thái đơn hàng từ PDF
    pending: 'bg-mint text-sage border-sage-soft',           // Chờ xác nhận
    processing: 'bg-amber-50 text-amber-700 border-amber-200', // Đang xử lý
    shipping: 'bg-blue-50 text-blue-700 border-blue-200',    // Đang giao
    delivered: 'bg-sage/10 text-sage border-sage-soft',      // Đã giao
    cancelled: 'bg-stone-100 text-ink-soft border-line',     // Đã hủy
    rejected: 'bg-red-50 text-red-700 border-red-200',       // Đã từ chối
    neutral: 'bg-surface text-ink-soft border-line',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-pill border text-caption font-medium ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
```

**Quan trọng:** Đây là extension không có trong Meridian gốc. Tuân thủ palette nhưng cho phép amber/blue/red làm secondary accent CHỈ cho trạng thái — không lạm dụng ở chỗ khác. Mỗi badge vẫn có border + rounded-pill consistent với system.

---

### 7. `Table.jsx`

```jsx
// Extension — Meridian không spec table, design ở mức tối thiểu, giữ density vừa phải
// White surface, line dividers, generous row padding

export function Table({ children, className = '' }) {
  return (
    <div className={`bg-surface border border-line rounded-card overflow-hidden ${className}`}>
      <table className="w-full">{children}</table>
    </div>
  );
}

export function THead({ children }) {
  return (
    <thead className="border-b border-line">
      <tr>{children}</tr>
    </thead>
  );
}

export function TH({ children, className = '' }) {
  return (
    <th className={`px-6 py-4 text-left text-eyebrow text-ink-soft uppercase ${className}`}>
      {children}
    </th>
  );
}

export function TBody({ children }) {
  return <tbody>{children}</tbody>;
}

export function TR({ children, onClick, className = '' }) {
  return (
    <tr
      onClick={onClick}
      className={`border-b border-line last:border-b-0 transition-colors ${
        onClick ? 'cursor-pointer hover:bg-mint/40' : ''
      } ${className}`}
    >
      {children}
    </tr>
  );
}

export function TD({ children, className = '' }) {
  return <td className={`px-6 py-5 text-body text-ink ${className}`}>{children}</td>;
}
```

**Density rules:**
- Row padding 20px vertical (`py-5`) — generous, theo nguyên tắc whitespace của user
- Header chỉ uppercase eyebrow, không bold đậm
- Hover row màu mint nhạt (40% opacity) — subtle

---

### 8. `Section.jsx`

```jsx
// Wrapper cho mọi section trang
// Meridian §4.2 + §8.1 (eyebrow pattern)

export function Section({ children, className = '', dark = false }) {
  if (dark) {
    return (
      <section className={`mx-6 my-section bg-ink text-bg rounded-slab bg-sage-radial p-section relative overflow-hidden ${className}`}>
        <div className="max-w-container mx-auto">
          {children}
        </div>
      </section>
    );
  }

  return (
    <section className={`max-w-container mx-auto px-12 my-section ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeader({ eyebrow, title, italic, lead, dark = false }) {
  // Pattern §8.1: "Plain statement, *italicized phrase*, completion"
  return (
    <div className="mb-12 max-w-3xl">
      {eyebrow && (
        <p className={`text-eyebrow uppercase mb-4 ${dark ? 'text-sage-light' : 'text-sage'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-serif text-h2 ${dark ? 'text-bg' : 'text-ink'}`}>
        {title}
        {italic && (
          <>
            {' '}
            <i className={dark ? 'text-sage-light' : 'text-sage'}>{italic}</i>
          </>
        )}
      </h2>
      {lead && (
        <p className={`mt-6 text-lead ${dark ? 'text-bg/80' : 'text-ink-soft'} max-w-2xl`}>
          {lead}
        </p>
      )}
    </div>
  );
}
```

---

## `index.js` (barrel export)

```js
export { Button } from './Button';
export { Card, CardTitle, CardBody } from './Card';
export { Pill } from './Pill';
export { Stat, StatStrip } from './Stat';
export { Input, Textarea, Select, SearchCard } from './Input';
export { Badge } from './Badge';
export { Table, THead, TH, TBody, TR, TD } from './Table';
export { Section, SectionHeader } from './Section';
```

Usage: `import { Button, Card, Badge } from '@/components/primitives';` (hoặc relative path nếu không setup alias).

---

## Test page mới: `PrimitivesShowcase.jsx`

Tạo `src/pages/PrimitivesShowcase.jsx`, render mọi primitive với data tiếng Việt thực tế:

```jsx
import { Search, Pill as PillIcon, ShoppingBag, FileText } from 'lucide-react';
import {
  Button, Card, CardTitle, CardBody,
  Pill, Stat, StatStrip,
  Input, Textarea, Badge,
  Table, THead, TH, TBody, TR, TD,
  Section, SectionHeader,
} from '../components/primitives';

export default function PrimitivesShowcase() {
  return (
    <div className="min-h-screen bg-bg">

      {/* Buttons */}
      <Section>
        <SectionHeader eyebrow="Buttons" title="Nút bấm với" italic="full pill" />
        <div className="flex gap-4 flex-wrap">
          <Button>Đặt thuốc ngay</Button>
          <Button variant="ghost">Đăng nhập</Button>
          <Button variant="link">Xem chi tiết</Button>
          <Button showArrow>Bắt đầu mua sắm</Button>
        </div>
      </Section>

      {/* Pills */}
      <Section>
        <SectionHeader eyebrow="Pills" title="Trạng thái và" italic="thông báo" />
        <div className="flex gap-4 flex-wrap">
          <Pill pulse>Đang giao tại 15 thành phố</Pill>
          <Pill tone="neutral">15 chi nhánh trên toàn quốc</Pill>
        </div>
      </Section>

      {/* Status badges - tiếng Việt */}
      <Section>
        <SectionHeader eyebrow="Badges" title="Trạng thái" italic="đơn hàng" />
        <div className="flex gap-3 flex-wrap">
          <Badge tone="pending">Chờ xác nhận</Badge>
          <Badge tone="processing">Đang xử lý</Badge>
          <Badge tone="shipping">Đang giao</Badge>
          <Badge tone="delivered">Đã giao</Badge>
          <Badge tone="cancelled">Đã hủy</Badge>
          <Badge tone="rejected">Đã từ chối</Badge>
        </div>
      </Section>

      {/* Stats strip */}
      <Section>
        <SectionHeader eyebrow="Stats" title="Số liệu" italic="thuyết phục" />
        <StatStrip stats={[
          { number: '2', unit: 'h', label: 'Giao hàng tận nơi' },
          { number: '98', unit: '%', label: 'Khách hài lòng' },
          { number: '24', unit: '/7', label: 'Dược sĩ trực tuyến' },
          { number: '15', unit: '+', label: 'Chi nhánh' },
        ]} />
      </Section>

      {/* Cards */}
      <Section>
        <SectionHeader eyebrow="Cards" title="Mọi thứ" italic="nhà thuốc nên có" />
        <div className="grid grid-cols-3 gap-4">
          <Card variant="dark" className="col-span-2" icon={<PillIcon size={20} />}>
            <CardTitle variant="dark">Đặt thuốc trực tuyến — giao tận nhà trong 2 giờ.</CardTitle>
            <CardBody className="text-bg/70">Tìm kiếm nhanh, tư vấn dược sĩ, thanh toán linh hoạt.</CardBody>
            <Button variant="link" className="text-sage-light mt-auto">Tìm hiểu thêm</Button>
          </Card>
          <Card icon={<FileText size={20} />}>
            <CardTitle>Đơn thuốc kê đơn</CardTitle>
            <CardBody>Tải ảnh đơn thuốc — dược sĩ duyệt trong 15 phút.</CardBody>
            <Button variant="link" className="mt-auto">Tải đơn ngay</Button>
          </Card>
        </div>
      </Section>

      {/* Inputs */}
      <Section>
        <SectionHeader eyebrow="Inputs" title="Form" italic="dễ dùng" />
        <div className="grid grid-cols-2 gap-6 max-w-2xl">
          <Input id="email" label="Email hoặc số điện thoại" placeholder="example@gmail.com" />
          <Input id="pwd" label="Mật khẩu" type="password" placeholder="••••••••" />
          <Textarea id="note" label="Ghi chú đơn hàng" placeholder="Nhập ghi chú..." className="col-span-2" />
        </div>
      </Section>

      {/* Table */}
      <Section>
        <SectionHeader eyebrow="Table" title="Bảng" italic="đơn giản" />
        <Table>
          <THead>
            <TH>Mã đơn</TH>
            <TH>Khách hàng</TH>
            <TH>Tổng tiền</TH>
            <TH>Trạng thái</TH>
          </THead>
          <TBody>
            <TR onClick={() => {}}>
              <TD>#PO-2026-0001</TD>
              <TD>Trần Minh Hoàng</TD>
              <TD>245.000 ₫</TD>
              <TD><Badge tone="pending">Chờ xác nhận</Badge></TD>
            </TR>
            <TR onClick={() => {}}>
              <TD>#PO-2026-0002</TD>
              <TD>Nguyễn Thị Lan</TD>
              <TD>520.000 ₫</TD>
              <TD><Badge tone="shipping">Đang giao</Badge></TD>
            </TR>
          </TBody>
        </Table>
      </Section>

      {/* Dark section */}
      <Section dark>
        <SectionHeader eyebrow="Dark slab" title="Phần nhấn mạnh trên" italic="nền tối" dark />
        <p className="text-bg/80 text-lead max-w-2xl">
          Section dark dùng cho "Quy trình hoạt động" hoặc "Lý do chọn chúng tôi" — tạo nhịp điệu cho trang chủ.
        </p>
      </Section>

    </div>
  );
}
```

Đổi `App.jsx` để render `<PrimitivesShowcase />` (sẽ thay bằng router ở Phase 05).

---

## Vietnamese Content (PDF references)

Test với content tiếng Việt thực tế từ PDF:

- **Trạng thái đơn hàng** (PDF 5.3.6, 5.3.9, 5.3.11): Chờ xác nhận, Đang xử lý, Đang giao, Đã giao, Đã hủy, Đã từ chối
- **Tên khách hàng** từ phỏng vấn (PDF 4.1): Trần Minh Hoàng, Nguyễn Thị Lan
- **Số liệu thực tế**: 15 chi nhánh (PDF 5.1), 24/7 hoạt động (NFR02)

## Verification Checklist

- [ ] 8 file primitive + `index.js` đã tạo
- [ ] PrimitivesShowcase render đầy đủ không lỗi console
- [ ] Button primary: ink bg, hover sage (kiểm tra DevTools)
- [ ] Button ghost: transparent, line border
- [ ] Button link: sage + arrow expand on hover
- [ ] Card hover: lift -2px, shadow appears, border → sage-soft
- [ ] Card dark variant: ink bg, sage radial gradient nhìn thấy được
- [ ] Pill có pulse animation (sage dot fade 1→0.5→1 trong 2s)
- [ ] StatStrip: 4 cột, 1px line giữa, số serif, đơn vị sage
- [ ] 6 Badge tones hiển thị đúng tiếng Việt với dấu
- [ ] Table: hover row đổi mint nhạt, border-line giữa các row
- [ ] SectionHeader: italic phrase màu sage, dark mode dùng sage-light
- [ ] Focus state sage outline trên input/button
- [ ] Tiếng Việt render đẹp trong cả serif và sans (đặc biệt italic)

## Output sau Phase 03

```
src/components/primitives/
├── Button.jsx
├── Card.jsx
├── Pill.jsx
├── Stat.jsx
├── Input.jsx
├── Badge.jsx
├── Table.jsx
├── Section.jsx
└── index.js
src/pages/
├── TokenShowcase.jsx        ← (có thể xóa)
└── PrimitivesShowcase.jsx   ← test page
```

→ Sang **Phase 04 — Mock Data**.
