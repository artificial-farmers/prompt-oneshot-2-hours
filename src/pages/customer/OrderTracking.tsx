import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Circle, Star, Phone, MapPin, FileImage } from 'lucide-react';
import { Button, Card, Badge, Pill, Section, type BadgeTone } from '../../components/primitives';
import ProductImage from '../../components/shared/ProductImage';
import {
  orders,
  ORDER_STATUSES,
  PAYMENT_METHODS,
  prescriptions,
  type OrderStatus,
} from '../../data';
import { formatVND, formatVNDateTime } from '../../lib/format';

const STATUS_TO_TONE: Record<OrderStatus, BadgeTone> = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPING: 'shipping',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REJECTED: 'rejected',
};

export default function OrderTracking() {
  const { id } = useParams<{ id: string }>();
  const order = orders.find((o) => o.id === id) ?? orders[1];
  const prescription = order.prescriptionId
    ? prescriptions.find((p) => p.id === order.prescriptionId)
    : null;

  return (
    <Section>
      <p className="text-caption text-ink-soft mb-4">
        <Link to="/orders" className="hover:text-sage">Đơn hàng</Link> / {order.id}
      </p>

      <div className="flex items-start justify-between mb-12">
        <div>
          <h2 className="font-serif text-h2 text-ink">Đơn hàng #{order.id}</h2>
          <p className="text-caption text-ink-soft mt-2">
            Đặt lúc {formatVNDateTime(order.createdAt)}
          </p>
        </div>
        <Badge tone={STATUS_TO_TONE[order.status]} className="text-body !px-4 !py-2">
          {ORDER_STATUSES[order.status]}
        </Badge>
      </div>

      {/* Timeline */}
      <Card hoverable={false} className="mb-8">
        <h3 className="text-h3 text-ink mb-6">Tiến trình đơn hàng</h3>
        <div className="space-y-6">
          {order.timeline.map((step, i) => {
            const isLast = i === order.timeline.length - 1;
            return (
              <div key={i} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.status === 'CANCELLED' || step.status === 'REJECTED'
                        ? 'bg-stone-100 text-ink-soft'
                        : 'bg-sage text-bg'
                    }`}
                  >
                    <CheckCircle2 size={16} />
                  </div>
                  {!isLast && <div className="w-px h-12 bg-line" />}
                </div>
                <div className="pt-1">
                  <p className="text-body text-ink font-medium">{step.label}</p>
                  <p className="text-caption text-ink-soft mt-1">
                    {formatVNDateTime(step.timestamp)}
                  </p>
                </div>
              </div>
            );
          })}
          {(order.status === 'PENDING' || order.status === 'PROCESSING' || order.status === 'SHIPPING') && (
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-line text-ink-soft flex items-center justify-center">
                  <Circle size={16} />
                </div>
              </div>
              <div className="pt-1">
                <p className="text-body text-ink-soft">
                  Dự kiến giao đến địa chỉ
                </p>
                <p className="text-caption text-ink-soft mt-1">
                  {formatVNDateTime(order.estimatedDelivery)}
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-[3fr_2fr] gap-6">
        <div className="space-y-6">
          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-6">Sản phẩm</h3>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.productId} className="flex items-start gap-4">
                  <ProductImage size="md" />
                  <div className="flex-1">
                    <p className="text-body text-ink">{item.name}</p>
                    <p className="text-caption text-ink-soft mt-1">
                      Số lượng: {item.quantity} × {formatVND(item.price)}
                    </p>
                  </div>
                  <p className="text-body text-ink whitespace-nowrap">
                    {formatVND(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {prescription && (
            <Card hoverable={false}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-h3 text-ink">Đơn thuốc kê đơn</h3>
                <Badge
                  tone={
                    prescription.status === 'APPROVED'
                      ? 'delivered'
                      : prescription.status === 'PENDING'
                        ? 'pending'
                        : 'rejected'
                  }
                >
                  {prescription.status === 'APPROVED'
                    ? 'Đã duyệt'
                    : prescription.status === 'PENDING'
                      ? 'Chờ duyệt'
                      : 'Đã từ chối'}
                </Badge>
              </div>
              <div className="aspect-video bg-mint rounded-card flex items-center justify-center text-sage mb-4">
                <FileImage size={64} strokeWidth={1} />
              </div>
              {prescription.doctorName && (
                <div className="grid grid-cols-2 gap-3 text-caption">
                  <div>
                    <span className="text-ink-soft">Bác sĩ:</span>{' '}
                    <span className="text-ink">{prescription.doctorName}</span>
                  </div>
                  <div>
                    <span className="text-ink-soft">Cơ sở y tế:</span>{' '}
                    <span className="text-ink">{prescription.hospital}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-ink-soft">Chẩn đoán:</span>{' '}
                    <span className="text-ink">{prescription.diagnosis}</span>
                  </div>
                </div>
              )}
              {prescription.reviewedByName && (
                <p className="text-caption text-ink-soft mt-4">
                  Duyệt bởi {prescription.reviewedByName} lúc{' '}
                  {prescription.reviewedAt && formatVNDateTime(prescription.reviewedAt)}
                </p>
              )}
              {prescription.rejectReason && (
                <p className="text-caption text-red-600 mt-3">{prescription.rejectReason}</p>
              )}
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-4">Thông tin giao hàng</h3>
            <div className="space-y-3 text-body text-ink">
              <div className="flex items-start gap-3">
                <Phone size={16} className="mt-1 text-ink-soft shrink-0" />
                <div>
                  <p>{order.customerName}</p>
                  <p className="text-caption text-ink-soft">{order.customerPhone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-ink-soft shrink-0" />
                <p>{order.shippingAddress}</p>
              </div>
              {order.notes && (
                <p className="text-caption text-ink-soft mt-3 p-3 bg-mint rounded-card">
                  Ghi chú: {order.notes}
                </p>
              )}
            </div>
          </Card>

          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-4">Thanh toán</h3>
            <div className="space-y-3 text-body">
              <div className="flex justify-between">
                <span className="text-ink-soft">Phương thức</span>
                <span className="text-ink">{PAYMENT_METHODS[order.paymentMethod]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-soft">Trạng thái</span>
                <span className="text-ink">{order.paymentStatus}</span>
              </div>
              <div className="border-t border-line pt-3 space-y-2">
                <div className="flex justify-between text-ink-soft">
                  <span>Tạm tính</span>
                  <span>{formatVND(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>Phí giao</span>
                  <span>{order.shippingFee === 0 ? 'Miễn phí' : formatVND(order.shippingFee)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-line">
                  <span className="text-body text-ink">Tổng</span>
                  <span className="font-serif text-h3-lg text-ink">
                    {formatVND(order.total)}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <Card hoverable={false}>
            {order.status === 'PENDING' ? (
              <>
                <Button variant="ghost" className="w-full">
                  Hủy đơn
                </Button>
                <p className="text-caption text-ink-soft mt-3">
                  BR07 · Chỉ hủy được khi đơn đang ở trạng thái Chờ xác nhận.
                </p>
              </>
            ) : order.status === 'DELIVERED' ? (
              <>
                <Button className="w-full">
                  <Star size={14} /> Đánh giá sản phẩm
                </Button>
                <p className="text-caption text-ink-soft mt-3">
                  BR12 · Đánh giá sau 24 giờ kể từ khi giao thành công.
                </p>
              </>
            ) : (
              <Pill tone="neutral" className="text-caption w-full justify-center">
                Liên hệ dược sĩ để hủy / khiếu nại
              </Pill>
            )}
            <Button variant="ghost" className="w-full mt-3">
              Liên hệ hỗ trợ
            </Button>
          </Card>
        </div>
      </div>
    </Section>
  );
}
