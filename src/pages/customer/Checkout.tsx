import { Link, useNavigate } from 'react-router-dom';
import { Wallet, Smartphone, Banknote, CreditCard } from 'lucide-react';
import { Button, Card, Input, Textarea, Select, Pill, Section } from '../../components/primitives';
import { products, PAYMENT_METHODS, currentUser } from '../../data';
import { formatVND } from '../../lib/format';

const CART = [
  { productId: 'P001', quantity: 2 },
  { productId: 'P003', quantity: 1 },
  { productId: 'P002', quantity: 1 },
];

const PAYMENT_ICONS: Record<string, typeof Wallet> = {
  COD: Banknote,
  MOMO: Smartphone,
  ZALOPAY: Smartphone,
  TRANSFER: Wallet,
  CARD: CreditCard,
};

const STEPS = [
  { n: 1, label: 'Thông tin giao' },
  { n: 2, label: 'Đơn kê đơn' },
  { n: 3, label: 'Thanh toán' },
  { n: 4, label: 'Xác nhận' },
];

export default function Checkout() {
  const navigate = useNavigate();
  const customer = currentUser.customer;
  const items = CART.map((c) => ({ ...c, product: products.find((p) => p.id === c.productId)! }));
  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shippingFee = subtotal >= 500000 ? 0 : 25000;
  const total = subtotal + shippingFee;
  const hasPrescription = items.some((i) => i.product.prescription);
  const codDisabled = total > 5000000;

  return (
    <Section>
      <h2 className="font-serif text-h2 text-ink mb-8">Thanh toán</h2>

      <div className="flex items-center gap-4 mb-12">
        {STEPS.map((s, i) => (
          <div key={s.n} className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  s.n === 1 ? 'bg-ink text-bg' : 'bg-line text-ink-soft'
                }`}
              >
                {s.n}
              </div>
              <span className={`text-caption ${s.n === 1 ? 'text-ink' : 'text-ink-soft'}`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && <div className="w-12 h-px bg-line" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[3fr_2fr] gap-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (hasPrescription) {
              navigate('/checkout/prescription');
            } else {
              navigate('/orders/PO-2026-0008');
            }
          }}
          className="space-y-8"
        >
          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-6">Thông tin giao hàng</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input id="name" label="Họ và tên" defaultValue={customer.name} />
              <Input id="phone" label="Số điện thoại" defaultValue={customer.phone} />
              <Textarea
                id="address"
                label="Địa chỉ chi tiết"
                defaultValue={customer.address}
                className="col-span-2"
                rows={2}
              />
              <Select
                id="city"
                label="Tỉnh / Thành phố"
                options={[
                  { value: 'hcm', label: 'TP. Hồ Chí Minh' },
                  { value: 'hn', label: 'Hà Nội' },
                  { value: 'dn', label: 'Đà Nẵng' },
                ]}
              />
              <Select
                id="district"
                label="Quận / Huyện"
                options={[
                  { value: 'q1', label: 'Quận 1' },
                  { value: 'q3', label: 'Quận 3' },
                  { value: 'q5', label: 'Quận 5' },
                  { value: 'tb', label: 'Tân Bình' },
                ]}
              />
              <Textarea
                id="note"
                label="Ghi chú đơn hàng (tùy chọn)"
                placeholder="Vd: Giao giờ hành chính"
                className="col-span-2"
                rows={2}
              />
            </div>
          </Card>

          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-6">Thời gian giao</h3>
            <div className="space-y-3">
              <label className="flex items-start gap-3 p-4 border border-sage rounded-card bg-mint/40 cursor-pointer">
                <input type="radio" name="time" defaultChecked className="mt-1 accent-sage" />
                <div>
                  <p className="text-body text-ink">Giao ngay (trong 2 giờ)</p>
                  <p className="text-caption text-ink-soft mt-1">
                    Khuyến nghị · Đặt trước 14:00 hôm nay theo BR06.
                  </p>
                </div>
              </label>
              <label className="flex items-start gap-3 p-4 border border-line rounded-card cursor-pointer hover:bg-mint/20">
                <input type="radio" name="time" className="mt-1 accent-sage" />
                <div>
                  <p className="text-body text-ink">Giao sáng mai</p>
                  <p className="text-caption text-ink-soft mt-1">
                    Cho đơn đặt sau 14:00 — giao trong khung 8:00–11:00 hôm sau.
                  </p>
                </div>
              </label>
            </div>
          </Card>

          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-2">Phương thức thanh toán</h3>
            <p className="text-caption text-ink-soft mb-6">BR05 · Đơn trên 5.000.000 ₫ không hỗ trợ COD.</p>
            <div className="space-y-3">
              {(Object.entries(PAYMENT_METHODS) as [keyof typeof PAYMENT_METHODS, string][]).map(
                ([key, label]) => {
                  const Icon = PAYMENT_ICONS[key];
                  const disabled = key === 'COD' && codDisabled;
                  return (
                    <label
                      key={key}
                      className={`flex items-center gap-4 p-4 border rounded-card transition-colors ${
                        disabled
                          ? 'border-line opacity-40 cursor-not-allowed'
                          : 'border-line cursor-pointer hover:bg-mint/20'
                      }`}
                    >
                      <input
                        type="radio"
                        name="pay"
                        defaultChecked={key === 'MOMO'}
                        disabled={disabled}
                        className="accent-sage"
                      />
                      <div className="w-10 h-10 rounded-card bg-mint flex items-center justify-center text-sage">
                        <Icon size={18} />
                      </div>
                      <div className="flex-1">
                        <p className="text-body text-ink">{label}</p>
                        {key === 'COD' && (
                          <p className="text-caption text-ink-soft">
                            Áp dụng đơn ≤ 5.000.000 ₫
                          </p>
                        )}
                      </div>
                    </label>
                  );
                },
              )}
            </div>
          </Card>

          <Button type="submit" className="w-full">
            {hasPrescription ? 'Tiếp tục — tải đơn thuốc' : 'Đặt hàng'}
          </Button>
        </form>

        <div className="sticky top-28 self-start">
          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-6">Đơn hàng</h3>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.productId} className="flex justify-between text-body">
                  <div>
                    <p className="text-ink">{item.product.name}</p>
                    <p className="text-caption text-ink-soft">SL: {item.quantity}</p>
                  </div>
                  <p className="text-ink whitespace-nowrap">
                    {formatVND(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-line mt-6 pt-4 space-y-2 text-body">
              <div className="flex justify-between text-ink-soft">
                <span>Tạm tính</span>
                <span>{formatVND(subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink-soft">
                <span>Phí giao hàng</span>
                <span>{shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}</span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-line">
                <span className="text-body text-ink">Tổng cộng</span>
                <span className="font-serif text-h3-lg text-ink">{formatVND(total)}</span>
              </div>
            </div>

            {hasPrescription && (
              <div className="mt-6 p-4 bg-mint rounded-card">
                <Pill className="mb-3">Có sản phẩm kê đơn</Pill>
                <p className="text-caption text-ink mb-3">
                  Đơn của bạn có sản phẩm cần đơn thuốc. Tải đơn thuốc ở bước tiếp theo.
                </p>
                <Link to="/checkout/prescription">
                  <Button variant="ghost" className="w-full text-sm">
                    Tải đơn thuốc
                  </Button>
                </Link>
              </div>
            )}
          </Card>
        </div>
      </div>
    </Section>
  );
}
