import { Link, useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, FileImage, Phone, MapPin } from 'lucide-react';
import {
  Button,
  Card,
  Badge,
  Pill,
  Table,
  THead,
  TH,
  TBody,
  TR,
  TD,
  type BadgeTone,
} from '../../components/primitives';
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

export default function OrderQueueDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === id) ?? orders[0];
  const prescription = order.prescriptionId
    ? prescriptions.find((p) => p.id === order.prescriptionId)
    : null;

  const blockConfirm =
    order.requiresPrescription && order.prescriptionStatus === 'Chờ duyệt';

  return (
    <>
      <p className="text-caption text-ink-soft mb-4">
        <Link to="/staff/orders" className="hover:text-sage">Hàng đợi</Link> / {order.id}
      </p>

      <div className="flex items-start justify-between mb-10">
        <div>
          <h2 className="font-serif text-h3-lg text-ink">{order.id}</h2>
          <p className="text-caption text-ink-soft mt-2">
            Đặt lúc {formatVNDateTime(order.createdAt)}
          </p>
        </div>
        <Badge tone={STATUS_TO_TONE[order.status]} className="text-body !px-4 !py-2">
          {ORDER_STATUSES[order.status]}
        </Badge>
      </div>

      <div className="grid grid-cols-[3fr_2fr] gap-6">
        <div className="space-y-6">
          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-6">Sản phẩm trong đơn</h3>
            <Table>
              <THead>
                <TH>Tên thuốc</TH>
                <TH>SL</TH>
                <TH>Đơn giá</TH>
                <TH>Thành tiền</TH>
              </THead>
              <TBody>
                {order.items.map((item) => (
                  <TR key={item.productId}>
                    <TD>{item.name}</TD>
                    <TD>{item.quantity}</TD>
                    <TD>{formatVND(item.price)}</TD>
                    <TD>{formatVND(item.price * item.quantity)}</TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </Card>

          {prescription && (
            <Card hoverable={false}>
              <div className="flex items-center justify-between mb-6">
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

              <div className="aspect-[4/3] bg-mint rounded-card flex items-center justify-center text-sage mb-6">
                <FileImage size={64} strokeWidth={1} />
              </div>

              {prescription.doctorName && (
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-caption text-ink-soft">Bác sĩ</p>
                    <p className="text-body text-ink">{prescription.doctorName}</p>
                  </div>
                  <div>
                    <p className="text-caption text-ink-soft">Cơ sở y tế</p>
                    <p className="text-body text-ink">{prescription.hospital}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-caption text-ink-soft">Chẩn đoán</p>
                    <p className="text-body text-ink">{prescription.diagnosis}</p>
                  </div>
                </div>
              )}

              {prescription.status === 'PENDING' && (
                <div className="flex gap-3">
                  <Button className="flex-1">Duyệt đơn thuốc</Button>
                  <Button variant="ghost" className="flex-1">
                    Từ chối đơn
                  </Button>
                </div>
              )}
            </Card>
          )}

          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-6">Lịch sử thao tác</h3>
            <div className="space-y-4">
              {order.timeline.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-sage text-bg flex items-center justify-center mt-0.5 shrink-0">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>
                    <p className="text-body text-ink">{step.label}</p>
                    <p className="text-caption text-ink-soft">{formatVNDateTime(step.timestamp)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-4">Khách hàng</h3>
            <div className="space-y-2">
              <p className="text-body text-ink">{order.customerName}</p>
              <p className="text-caption text-ink-soft flex items-center gap-2">
                <Phone size={12} /> {order.customerPhone}
              </p>
            </div>
            <p className="text-caption text-ink-soft mt-4 pt-4 border-t border-line">
              Lịch sử: 12 đơn hàng · 5.0 ★ trung bình
            </p>
          </Card>

          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-4">Giao hàng</h3>
            <p className="text-body text-ink flex items-start gap-2">
              <MapPin size={14} className="mt-1 shrink-0 text-ink-soft" />
              {order.shippingAddress}
            </p>
            {order.notes && (
              <p className="text-caption text-ink-soft mt-3">Ghi chú: {order.notes}</p>
            )}
            <p className="text-caption text-ink-soft mt-4 pt-4 border-t border-line">
              Dự kiến giao: {formatVNDateTime(order.estimatedDelivery)} (BR06)
            </p>
          </Card>

          <Card hoverable={false}>
            <h3 className="text-h3 text-ink mb-4">Thanh toán</h3>
            <div className="space-y-2 text-body">
              <div className="flex justify-between">
                <span className="text-ink-soft">Phương thức</span>
                <span className="text-ink">{PAYMENT_METHODS[order.paymentMethod]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-soft">Trạng thái</span>
                <span className="text-ink">{order.paymentStatus}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-line">
                <span className="text-ink">Tổng</span>
                <span className="font-serif text-h3 text-ink">{formatVND(order.total)}</span>
              </div>
            </div>
          </Card>

          <Card hoverable={false}>
            {blockConfirm ? (
              <Pill className="w-full justify-center mb-3">
                Cần duyệt đơn thuốc trước khi xác nhận (BR01)
              </Pill>
            ) : null}
            <Button
              className="w-full"
              disabled={blockConfirm}
              onClick={() => navigate('/staff/orders')}
            >
              Xác nhận đơn
            </Button>
            <Button variant="ghost" className="w-full mt-3">
              Từ chối đơn — yêu cầu lý do
            </Button>
            <p className="text-caption text-ink-soft mt-4">
              Thao tác sẽ thông báo cho khách hàng (FR17).
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
