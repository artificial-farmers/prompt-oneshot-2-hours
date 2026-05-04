import { Link, useParams, useNavigate } from 'react-router-dom';
import { Star, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import {
  Button,
  Card,
  Badge,
  Pill,
  Section,
} from '../../components/primitives';
import ProductImage from '../../components/shared/ProductImage';
import { products, PRODUCT_CATEGORIES, getProductById } from '../../data';
import { formatVND, formatVNDate } from '../../lib/format';

const REVIEWS = [
  {
    name: 'Trần Minh Hoàng',
    rating: 5,
    date: '2026-04-20',
    comment: 'Thuốc chính hãng, giao nhanh trong 1 giờ. Đã mua lần thứ 3.',
  },
  {
    name: 'Nguyễn Thị Lan',
    rating: 5,
    date: '2026-04-15',
    comment: 'Dược sĩ tư vấn rất tận tình, giải thích rõ liều dùng và tác dụng phụ.',
  },
  {
    name: 'Phạm Quốc Huy',
    rating: 4,
    date: '2026-04-10',
    comment: 'Sản phẩm tốt. Đóng gói cẩn thận. Chỉ có điều hộp bị móp nhẹ.',
  },
];

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = getProductById(id ?? 'P001') ?? products[0];
  const [qty, setQty] = useState(1);

  const isLowStock = product.stock <= product.lowStockThreshold;
  const expiry = new Date(product.expiryDate);
  const daysToExpiry = Math.round((expiry.getTime() - new Date('2026-05-04').getTime()) / 86400000);
  const isExpiringSoon = daysToExpiry < 30;

  const similar = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  return (
    <>
      <Section>
        <p className="text-caption text-ink-soft mb-6">
          <Link to="/" className="hover:text-sage">Trang chủ</Link> /{' '}
          <Link to="/products" className="hover:text-sage">Sản phẩm</Link> / {product.name}
        </p>

        <div className="grid grid-cols-2 gap-12">
          <div>
            <ProductImage size="xl" className="!w-full !aspect-square" />
            <div className="grid grid-cols-4 gap-3 mt-4">
              {[0, 1, 2, 3].map((i) => (
                <ProductImage key={i} size="md" className="!w-full !aspect-square" />
              ))}
            </div>
          </div>

          <div>
            <p className="text-eyebrow uppercase text-ink-soft mb-3">
              {product.brand} · {PRODUCT_CATEGORIES.find((c) => c.id === product.category)?.label}
            </p>
            <h1 className="font-serif text-h2 text-ink mb-3">{product.name}</h1>

            <div className="flex items-center gap-2 mb-4">
              <Star size={16} className="fill-sage text-sage" />
              <span className="text-body text-ink">{product.rating}</span>
              <span className="text-caption text-ink-soft">
                ({product.reviewCount} đánh giá)
              </span>
            </div>

            {product.prescription && (
              <Badge tone="processing" className="mb-6">
                Yêu cầu đơn thuốc kê đơn (BR01)
              </Badge>
            )}

            <p className="font-serif text-stat text-ink mb-1">{formatVND(product.price)}</p>
            <p className="text-caption text-ink-soft mb-8">{product.unit}</p>

            <div className="flex items-center gap-6 mb-2">
              <p className={`text-body ${isLowStock ? 'text-amber-600' : 'text-sage'}`}>
                {isLowStock ? `${product.stock} sản phẩm — Sắp hết` : `${product.stock} sản phẩm còn hàng`}
              </p>
              <p className="text-caption text-ink-soft">
                HSD: {formatVNDate(product.expiryDate)}
              </p>
            </div>

            {isLowStock && <Pill className="mt-2">Sắp hết hàng — đặt sớm</Pill>}
            {isExpiringSoon && (
              <Pill tone="neutral" className="mt-2 ml-2">
                BR04 · HSD còn {daysToExpiry} ngày
              </Pill>
            )}

            <div className="flex items-center gap-4 mt-8">
              <div className="flex items-center border border-line rounded-pill">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-4 py-2 text-ink hover:text-sage"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 text-body text-ink min-w-[32px] text-center">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty(qty + 1)}
                  className="px-4 py-2 text-ink hover:text-sage"
                >
                  <Plus size={16} />
                </button>
              </div>
              <Button onClick={() => navigate('/cart')} className="flex-1">
                Thêm vào giỏ
              </Button>
            </div>

            <Button
              variant="ghost"
              className="w-full mt-3"
              onClick={() => navigate(product.prescription ? '/checkout/prescription' : '/checkout')}
            >
              Mua ngay
            </Button>

            {product.prescription && (
              <p className="text-caption text-ink-soft mt-4">
                Sản phẩm này yêu cầu đơn thuốc hợp lệ. Bạn sẽ được tải ảnh đơn ở bước thanh toán.
              </p>
            )}
          </div>
        </div>
      </Section>

      <Section>
        <h3 className="font-serif text-h3-lg text-ink mb-6">Thông tin chi tiết</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Thành phần', value: product.ingredients },
            { label: 'Công dụng', value: product.usage },
            { label: 'Liều dùng', value: product.dosage },
            { label: 'Tác dụng phụ', value: product.sideEffects },
          ].map((info) => (
            <Card key={info.label} hoverable={false} className="!min-h-0">
              <p className="text-eyebrow uppercase text-sage mb-2">{info.label}</p>
              <p className="text-body text-ink">{info.value}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <h3 className="font-serif text-h2 text-ink mb-8">
          Đánh giá <i className="text-sage">từ khách hàng.</i>
        </h3>
        <div className="space-y-4">
          {REVIEWS.map((r, i) => (
            <Card key={i} hoverable={false} className="!min-h-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-mint flex items-center justify-center text-sage font-medium">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-body text-ink font-medium">{r.name}</p>
                    <p className="text-caption text-ink-soft">{formatVNDate(r.date)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      className={idx < r.rating ? 'fill-sage text-sage' : 'text-line'}
                    />
                  ))}
                </div>
              </div>
              <p className="text-body text-ink mt-2">{r.comment}</p>
            </Card>
          ))}
        </div>
      </Section>

      {similar.length > 0 && (
        <Section>
          <h3 className="font-serif text-h2 text-ink mb-8">Sản phẩm tương tự.</h3>
          <div className="grid grid-cols-4 gap-4">
            {similar.map((p) => (
              <Link key={p.id} to={`/products/${p.id}`} className="block">
                <Card hoverable className="!min-h-0 !p-5">
                  <ProductImage size="xl" />
                  <p className="text-caption text-ink-soft mt-4">{p.brand}</p>
                  <h3 className="text-h3 text-ink mt-1 line-clamp-2">{p.name}</h3>
                  <p className="font-serif text-h3-lg text-ink mt-3">{formatVND(p.price)}</p>
                </Card>
              </Link>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
