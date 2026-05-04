# Phase 02 — Design Tokens (Tailwind Config)

> **Goal:** Cài toàn bộ Meridian Design System vào Tailwind config — colors, fonts, spacing, radius, shadows. Sau phase này, mọi component dùng Tailwind classes native (vd `bg-bg`, `text-ink-soft`) thay vì hardcode hex.
> **Prerequisites:** Phase 01 hoàn thành
> **Estimated time:** 0.25 ngày (~2 giờ)

> **Tham chiếu:** Meridian Design System §2 (Color), §3 (Typography), §4 (Spacing), §5 (Components), §7 (Motion)

---

## Deliverables

- `tailwind.config.js` extend đầy đủ design tokens
- `src/styles/globals.css` chứa CSS variables + base styles
- Test page xác nhận tokens hoạt động

## Steps

### Step 2.1 — Cập nhật `tailwind.config.js`

Thay nội dung file bằng:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Meridian palette §2.1
        bg: '#fafaf7',
        surface: '#ffffff',
        ink: {
          DEFAULT: '#0e1a14',
          soft: '#5a6862',
        },
        line: '#e4e6e0',
        sage: {
          DEFAULT: '#2d5a3d',
          soft: '#d8e4dc',
          light: '#8fc8a4', // dùng cho dark sections (§2.2)
        },
        mint: '#ecf3ee',
      },
      fontFamily: {
        // Meridian §3.1
        serif: ["'Instrument Serif'", 'Georgia', 'serif'],
        sans: ["'Geist'", 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Meridian §3.2
        'eyebrow': ['13px', { lineHeight: '1.2', letterSpacing: '0.1em', fontWeight: '500' }],
        'caption': ['13px', { lineHeight: '1.4' }],
        'body': ['16px', { lineHeight: '1.55' }],
        'lead': ['19px', { lineHeight: '1.5' }],
        'h3': ['19px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '500' }],
        'h3-lg': ['32px', { lineHeight: '1.1' }],
        'stat': ['48px', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'h2': ['clamp(36px, 4.5vw, 56px)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'h1': ['clamp(48px, 7vw, 92px)', { lineHeight: '1.02', letterSpacing: '-0.025em' }],
      },
      borderRadius: {
        // Meridian §5
        'pill': '100px',
        'card': '20px',
        'card-lg': '24px',
        'slab': '32px',
      },
      boxShadow: {
        // Meridian §5.4, §5.5
        'soft': '0 4px 30px rgba(14, 26, 20, 0.04)',
        'card-hover': '0 12px 40px rgba(14, 26, 20, 0.06)',
      },
      maxWidth: {
        // Meridian §4.1
        'container': '1280px',
      },
      spacing: {
        // Meridian §4.2 — section padding
        'section': '120px',
        'hero-y': '100px',
      },
      backgroundImage: {
        'sage-radial': 'radial-gradient(ellipse at 20% 0%, rgba(45, 90, 61, 0.35), transparent 50%)',
      },
      animation: {
        'pulse-soft': 'pulseSoft 2s linear infinite',
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
};
```

### Step 2.2 — Cập nhật `src/styles/globals.css`

Tạo file mới (Phase 01 đã tạo thư mục `styles/`):

```css
/* Meridian Design System — base styles
 * §2 Color, §3 Typography, §9 Accessibility
 */

:root {
  --bg: #fafaf7;
  --surface: #ffffff;
  --ink: #0e1a14;
  --ink-soft: #5a6862;
  --line: #e4e6e0;
  --sage: #2d5a3d;
  --sage-soft: #d8e4dc;
  --sage-light: #8fc8a4;
  --mint: #ecf3ee;
}

html {
  background: var(--bg);
}

body {
  background: var(--bg);
  color: var(--ink);
  font-family: 'Geist', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Focus states §9 */
*:focus-visible {
  outline: 2px solid var(--sage);
  outline-offset: 2px;
  border-radius: 4px;
}

/* Reduced motion §9 */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Selection */
::selection {
  background: var(--mint);
  color: var(--ink);
}
```

Import vào `src/main.jsx`:
```jsx
import './styles/globals.css';
import './index.css';
```

**Thứ tự quan trọng:** `globals.css` trước `index.css` (Tailwind directives), để Tailwind utilities có thể override khi cần.

### Step 2.3 — Tạo file demo `TokenShowcase.jsx`

Tạo `src/pages/TokenShowcase.jsx` để verify tokens (sẽ xóa sau khi xong Phase 02):

```jsx
import { Search, Pill, Heart } from 'lucide-react';

export default function TokenShowcase() {
  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-container mx-auto px-12 py-20">

        {/* Eyebrow + H1 với italic sage — test pattern Meridian §8.1 */}
        <p className="text-eyebrow text-ink-soft uppercase mb-4">
          Design tokens
        </p>
        <h1 className="font-serif text-h1 text-ink mb-6">
          Nhà thuốc <i className="text-sage">trực tuyến</i>,
          <br />
          luôn sẵn sàng.
        </h1>
        <p className="text-lead text-ink-soft max-w-2xl">
          Test typography, color palette và spacing system theo Meridian Design System.
        </p>

        {/* Color swatches */}
        <section className="mt-section">
          <h2 className="font-serif text-h2 text-ink mb-8">Color palette</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { name: 'bg', hex: '#fafaf7', cls: 'bg-bg border border-line' },
              { name: 'surface', hex: '#ffffff', cls: 'bg-surface border border-line' },
              { name: 'ink', hex: '#0e1a14', cls: 'bg-ink' },
              { name: 'ink-soft', hex: '#5a6862', cls: 'bg-ink-soft' },
              { name: 'line', hex: '#e4e6e0', cls: 'bg-line' },
              { name: 'sage', hex: '#2d5a3d', cls: 'bg-sage' },
              { name: 'sage-soft', hex: '#d8e4dc', cls: 'bg-sage-soft' },
              { name: 'mint', hex: '#ecf3ee', cls: 'bg-mint' },
            ].map(c => (
              <div key={c.name}>
                <div className={`h-24 rounded-card ${c.cls}`} />
                <p className="mt-2 text-caption text-ink">{c.name}</p>
                <p className="text-caption text-ink-soft">{c.hex}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Typography scale */}
        <section className="mt-section">
          <h2 className="font-serif text-h2 text-ink mb-8">Typography</h2>
          <div className="space-y-6">
            <p className="font-serif text-h1 text-ink">H1 — Bạn cần thuốc gì?</p>
            <p className="font-serif text-h2 text-ink">H2 — Đặt thuốc trong vài phút</p>
            <p className="text-h3 text-ink">H3 (Geist) — Tiêu đề thẻ sản phẩm</p>
            <p className="text-lead text-ink-soft">Lead — Đoạn mô tả ngắn dưới hero</p>
            <p className="text-body text-ink">Body 16px — Đoạn nội dung chính của trang.</p>
            <p className="text-caption text-ink-soft">Caption 13px — Ghi chú nhỏ</p>
            <p className="text-eyebrow text-sage uppercase">Eyebrow — Sage</p>
          </div>
        </section>

        {/* Stat numbers test */}
        <section className="mt-section">
          <h2 className="font-serif text-h2 text-ink mb-8">Stat numbers (§3.3)</h2>
          <div className="grid grid-cols-4 gap-px bg-line">
            {[
              { num: '2', unit: 'h', label: 'Giao hàng tận nơi' },
              { num: '98', unit: '%', label: 'Khách hài lòng' },
              { num: '24', unit: '/7', label: 'Dược sĩ trực tuyến' },
              { num: '15', unit: '+', label: 'Chi nhánh' },
            ].map((s, i) => (
              <div key={i} className="bg-bg p-8">
                <p className="font-serif text-stat text-ink">
                  {s.num}<span className="text-sage">{s.unit}</span>
                </p>
                <p className="mt-2 text-caption text-ink-soft">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Icons test */}
        <section className="mt-section mb-section">
          <h2 className="font-serif text-h2 text-ink mb-8">Icons (Lucide §6)</h2>
          <div className="flex gap-4">
            <div className="w-11 h-11 rounded-xl bg-mint flex items-center justify-center text-sage">
              <Search size={20} strokeWidth={2} />
            </div>
            <div className="w-11 h-11 rounded-xl bg-mint flex items-center justify-center text-sage">
              <Pill size={20} strokeWidth={2} />
            </div>
            <div className="w-11 h-11 rounded-xl bg-mint flex items-center justify-center text-sage">
              <Heart size={20} strokeWidth={2} />
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
```

Tạm thời đổi `App.jsx` để render `<TokenShowcase />`. Khi sang Phase 03 sẽ thay bằng router.

## Vietnamese Content Test

Phase 02 không thêm content nghiệp vụ, nhưng test chữ tiếng Việt với:
- Headline: "Nhà thuốc trực tuyến, luôn sẵn sàng" — test italic sage trên dấu sắc, dấu huyền, dấu nặng
- Stats: "Giao hàng tận nơi", "Khách hài lòng", "Dược sĩ trực tuyến", "Chi nhánh"
- Body: "Bạn cần thuốc gì?" — test trong cả serif và sans

**Quan sát kỹ:**
- Italic Instrument Serif trên "trực tuyến" có đẹp không? (i, ự, c — italic có natural không?)
- Dấu thanh có bị clip ở line-height 1.02 không? (clamp H1)
- Geist render dấu Việt có sắc nét không?

Ghi chú issues vào file `02_DESIGN_TOKENS.md` (trong dự án, không phải plan này) nếu có.

## Verification Checklist

- [ ] `npm run dev` mở showcase page không lỗi console
- [ ] 8 color swatches hiển thị đúng hex (so sánh với DevTools)
- [ ] Headline H1 dùng Instrument Serif, "trực tuyến" italic + sage color (`#2d5a3d`)
- [ ] H3 dùng Geist (sans-serif geometric)
- [ ] Stat numbers: số dùng serif, đơn vị (`h`, `%`, `/7`, `+`) màu sage
- [ ] Eyebrow uppercase, letter-spacing rộng
- [ ] Page background `#fafaf7` (KHÔNG pure white)
- [ ] Container max-width 1280px (test bằng resize browser)
- [ ] 3 icons từ Lucide hiển thị, stroke-width 2, màu sage trên nền mint, rounded
- [ ] Focus state có sage outline khi tab vào element
- [ ] Tiếng Việt có dấu render đầy đủ (đặc biệt italic Instrument Serif)
- [ ] `bg-sage` Tailwind class hoạt động (= `#2d5a3d`)
- [ ] `font-serif` và `font-sans` Tailwind class hoạt động

## Decision point: Italic-Vietnamese pattern

Sau khi xem TokenShowcase, **quyết định**:

1. **Italic + sage cho từ key trong headline** — pattern gốc Meridian. Dùng nếu chữ italic Việt trông đẹp.
2. **Sage color only (no italic)** — fallback. Dùng nếu italic Việt trông kỳ.

Ghi quyết định này vào `00_README.md` (mục cuối) hoặc tạo file `DESIGN_DECISIONS.md` trong dự án. **Giữ nhất quán** xuyên suốt 24 màn.

## Output sau Phase 02

```
src/
├── styles/
│   └── globals.css       ← CSS variables, base styles
├── pages/
│   └── TokenShowcase.jsx ← test page (sẽ xóa sau)
├── App.jsx               ← render TokenShowcase tạm
└── ...
tailwind.config.js        ← đầy đủ design tokens
```

→ Sang **Phase 03 — Primitives**.
