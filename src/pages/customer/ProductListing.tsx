import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import {
  Button,
  Card,
  Pill,
  Badge,
  SearchCard,
  Section,
  Select,
} from '../../components/primitives';
import ProductImage from '../../components/shared/ProductImage';
import { products, PRODUCT_CATEGORIES } from '../../data';
import { formatVND } from '../../lib/format';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'priceAsc', label: 'Giá tăng dần' },
  { value: 'priceDesc', label: 'Giá giảm dần' },
  { value: 'bestSeller', label: 'Bán chạy' },
  { value: 'rating', label: 'Đánh giá cao' },
];

export default function ProductListing() {
  return (
    <Section>
      <p className="text-caption text-ink-soft mb-4">
        <Link to="/" className="hover:text-sage">
          Trang chủ
        </Link>{' '}
        / Sản phẩm
      </p>
      <h2 className="font-serif text-h2 text-ink mb-6">
        Tìm thuốc <i className="text-sage">bạn cần.</i>
      </h2>

      <div className="mb-12">
        <SearchCard placeholder="Tìm thuốc, hoạt chất, công dụng..." />
      </div>

      <div className="grid grid-cols-[280px_1fr] gap-10">
        {/* SIDEBAR */}
        <aside className="space-y-8">
          <Pill tone="neutral">{products.length} sản phẩm</Pill>

          <div>
            <p className="text-eyebrow uppercase text-ink-soft mb-4">Danh mục</p>
            <ul className="space-y-3">
              {PRODUCT_CATEGORIES.map((c) => (
                <li key={c.id}>
                  <label className="flex items-center gap-2 text-body text-ink cursor-pointer hover:text-sage transition-colors">
                    <input type="checkbox" className="accent-sage" />
                    {c.label}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-eyebrow uppercase text-ink-soft mb-4">Loại thuốc</p>
            <ul className="space-y-3">
              <li>
                <label className="flex items-center gap-2 text-body text-ink cursor-pointer">
                  <input type="checkbox" className="accent-sage" />
                  Không cần kê đơn
                </label>
              </li>
              <li>
                <label className="flex items-center gap-2 text-body text-ink cursor-pointer">
                  <input type="checkbox" className="accent-sage" />
                  Cần kê đơn
                </label>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-eyebrow uppercase text-ink-soft mb-4">Khoảng giá</p>
            <input type="range" min={0} max={500000} className="w-full accent-sage" />
            <div className="flex justify-between text-caption text-ink-soft mt-2">
              <span>0 ₫</span>
              <span>500.000 ₫</span>
            </div>
          </div>

          <Select id="sort" label="Sắp xếp" options={SORT_OPTIONS} />
        </aside>

        {/* GRID */}
        <div className="grid grid-cols-3 gap-4">
          {products.map((p) => (
            <Link key={p.id} to={`/products/${p.id}`} className="block">
              <Card hoverable className="!min-h-0 !p-5 h-full">
                <ProductImage size="xl" />
                <p className="text-caption text-ink-soft mt-4">
                  {p.brand} ·{' '}
                  {PRODUCT_CATEGORIES.find((c) => c.id === p.category)?.label}
                </p>
                <h3 className="text-h3 text-ink mt-1 line-clamp-2">{p.name}</h3>
                <div className="flex items-center gap-1 mt-2 text-caption text-ink-soft">
                  <Star size={12} className="fill-sage text-sage" />
                  {p.rating} <span className="text-line">·</span> {p.reviewCount}
                </div>
                <div className="flex items-center justify-between mt-4">
                  <p className="font-serif text-h3-lg text-ink">{formatVND(p.price)}</p>
                  {p.prescription && <Badge tone="processing">Cần kê đơn</Badge>}
                </div>
                <Button className="w-full mt-4 text-sm">Thêm vào giỏ</Button>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 mt-section">
        <Button variant="ghost" className="!py-2 !px-4 text-sm">
          ‹
        </Button>
        <Button className="!py-2 !px-4 text-sm">1</Button>
        <Button variant="ghost" className="!py-2 !px-4 text-sm">
          2
        </Button>
        <Button variant="ghost" className="!py-2 !px-4 text-sm">
          ›
        </Button>
      </div>
    </Section>
  );
}
