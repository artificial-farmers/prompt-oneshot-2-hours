import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';
import { Button, Card, Badge, Pill, Section } from '../../components/primitives';
import ProductImage from '../../components/shared/ProductImage';
import { products } from '../../data';
import { formatVND } from '../../lib/format';

const CART = [
  { productId: 'P001', quantity: 2 },
  { productId: 'P003', quantity: 1 },
  { productId: 'P002', quantity: 1 },
];

export default function Cart() {
  const navigate = useNavigate();
  const items = CART.map((c) => ({
    ...c,
    product: products.find((p) => p.id === c.productId)!,
  }));

  const isEmpty = items.length === 0;
  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shippingFee = subtotal >= 500000 ? 0 : 25000;
  const total = subtotal + shippingFee;
  const hasPrescription = items.some((i) => i.product.prescription);

  if (isEmpty) {
    return (
      <Section>
        <h2 className="font-serif text-h2 text-ink mb-8">Giỏ hàng</h2>
        <Card hoverable={false} className="items-center text-center !min-h-[400px] justify-center">
          <ShoppingCart size={48} className="text-ink-soft mb-4" />
          <p className="text-h3 text-ink">Giỏ hàng trống</p>
          <p className="text-body text-ink-soft mt-2 mb-6">
            Khám phá các sản phẩm và thêm vào giỏ.
          </p>
          <Link to="/products">
            <Button>Tiếp tục mua sắm</Button>
          </Link>
        </Card>
      </Section>
    );
  }

  return (
    <Section>
      <h2 className="font-serif text-h2 text-ink mb-8">
        Giỏ hàng ({items.length} sản phẩm)
      </h2>

      <div className="grid grid-cols-[2fr_1fr] gap-8">
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.productId} hoverable={false} className="!min-h-0 !flex-row gap-5 items-start">
              <ProductImage size="lg" />
              <div className="flex-1">
                <div className="flex justify-between gap-4">
                  <div>
                    <h3 className="text-h3 text-ink">{item.product.name}</h3>
                    <p className="text-caption text-ink-soft mt-1">
                      {item.product.brand} · {item.product.unit}
                    </p>
                    {item.product.prescription && (
                      <Badge tone="processing" className="mt-2">
                        Cần kê đơn
                      </Badge>
                    )}
                  </div>
                  <p className="font-serif text-h3-lg text-ink whitespace-nowrap">
                    {formatVND(item.product.price * item.quantity)}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center border border-line rounded-pill">
                    <button type="button" className="px-3 py-1.5 text-ink hover:text-sage">
                      <Minus size={14} />
                    </button>
                    <span className="px-3 text-body text-ink">{item.quantity}</span>
                    <button type="button" className="px-3 py-1.5 text-ink hover:text-sage">
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="flex items-center gap-1 text-caption text-ink-soft hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={14} />
                    Xóa
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="sticky top-28 self-start">
          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-6">Tóm tắt đơn hàng</h3>
            <div className="space-y-3 text-body">
              <div className="flex justify-between text-ink-soft">
                <span>Tạm tính</span>
                <span>{formatVND(subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink-soft">
                <span>Phí giao hàng</span>
                <span>{shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}</span>
              </div>
              <div className="border-t border-line pt-3 flex justify-between items-baseline">
                <span className="text-body text-ink">Tổng cộng</span>
                <span className="font-serif text-h3-lg text-ink">{formatVND(total)}</span>
              </div>
            </div>

            <Button className="w-full mt-6" onClick={() => navigate('/checkout')}>
              Tiến hành thanh toán
            </Button>

            {hasPrescription && (
              <Pill tone="neutral" className="mt-4 text-caption">
                Đơn có sản phẩm kê đơn — bạn cần tải đơn thuốc ở bước sau.
              </Pill>
            )}

            <div className="mt-4 space-y-2 text-caption text-ink-soft">
              <p>BR05 · Đơn dưới 5.000.000 ₫ được áp dụng COD.</p>
              <p>BR06 · Đặt trước 14:00 giao trong ngày.</p>
              <p>BR11 · Miễn phí giao từ 500.000 ₫.</p>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}
