export type OrderStatus =
  | 'PENDING'
  | 'PROCESSING'
  | 'SHIPPING'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REJECTED';

export const ORDER_STATUSES: Record<OrderStatus, string> = {
  PENDING: 'Chờ xác nhận',
  PROCESSING: 'Đang xử lý',
  SHIPPING: 'Đang giao',
  DELIVERED: 'Đã giao',
  CANCELLED: 'Đã hủy',
  REJECTED: 'Đã từ chối',
};

export type PaymentMethodId = 'COD' | 'MOMO' | 'ZALOPAY' | 'TRANSFER' | 'CARD';

export const PAYMENT_METHODS: Record<PaymentMethodId, string> = {
  COD: 'Tiền mặt khi nhận hàng (COD)',
  MOMO: 'Ví MoMo',
  ZALOPAY: 'Ví ZaloPay',
  TRANSFER: 'Chuyển khoản ngân hàng',
  CARD: 'Thẻ tín dụng / ghi nợ',
};

export type OrderItem = {
  productId: string;
  name: string;
  quantity: number;
  price: number;
};

export type OrderTimelineEntry = {
  status: OrderStatus;
  label: string;
  timestamp: string;
};

export type Order = {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethodId;
  paymentStatus: 'Chưa thanh toán' | 'Đã thanh toán' | 'Hoàn tiền';
  status: OrderStatus;
  shippingAddress: string;
  createdAt: string;
  estimatedDelivery: string;
  branchId: string;
  requiresPrescription: boolean;
  prescriptionId?: string;
  prescriptionStatus?: 'Chờ duyệt' | 'Đã duyệt' | 'Đã từ chối';
  pharmacistId?: string;
  pharmacistName?: string;
  notes: string;
  cancelReason?: string;
  rejectReason?: string;
  timeline: OrderTimelineEntry[];
};

export const orders: Order[] = [
  {
    id: 'PO-2026-0001',
    customerId: 'C001',
    customerName: 'Trần Minh Hoàng',
    customerPhone: '0901234567',
    items: [
      { productId: 'P001', name: 'Paracetamol 500mg', quantity: 2, price: 25000 },
      { productId: 'P003', name: 'Vitamin C 1000mg', quantity: 1, price: 320000 },
    ],
    subtotal: 370000,
    shippingFee: 25000,
    total: 395000,
    paymentMethod: 'COD',
    paymentStatus: 'Chưa thanh toán',
    status: 'PENDING',
    shippingAddress: '123 Lê Lợi, Q1, TP.HCM',
    createdAt: '2026-05-04T09:15:00',
    estimatedDelivery: '2026-05-04T17:00:00',
    branchId: 'B001',
    requiresPrescription: false,
    notes: 'Giao giờ hành chính',
    timeline: [
      { status: 'PENDING', label: 'Chờ xác nhận', timestamp: '2026-05-04T09:15:00' },
    ],
  },
  {
    id: 'PO-2026-0002',
    customerId: 'C002',
    customerName: 'Nguyễn Thị Lan',
    customerPhone: '0912345678',
    items: [{ productId: 'P002', name: 'Amoxicillin 500mg', quantity: 1, price: 85000 }],
    subtotal: 85000,
    shippingFee: 25000,
    total: 110000,
    paymentMethod: 'MOMO',
    paymentStatus: 'Đã thanh toán',
    status: 'SHIPPING',
    shippingAddress: '45 Nguyễn Huệ, Q1, TP.HCM',
    createdAt: '2026-05-03T14:30:00',
    estimatedDelivery: '2026-05-04T11:00:00',
    branchId: 'B001',
    requiresPrescription: true,
    prescriptionId: 'RX-001',
    prescriptionStatus: 'Đã duyệt',
    pharmacistId: 'S001',
    pharmacistName: 'Lê Văn Bình',
    notes: '',
    timeline: [
      { status: 'PENDING', label: 'Chờ xác nhận', timestamp: '2026-05-03T14:30:00' },
      { status: 'PROCESSING', label: 'Đang xử lý', timestamp: '2026-05-03T15:00:00' },
      { status: 'SHIPPING', label: 'Đang giao', timestamp: '2026-05-04T08:30:00' },
    ],
  },
  {
    id: 'PO-2026-0003',
    customerId: 'C003',
    customerName: 'Phạm Quốc Huy',
    customerPhone: '0923456789',
    items: [
      { productId: 'P004', name: 'Smecta 3g', quantity: 1, price: 95000 },
      { productId: 'P005', name: 'Berberin 100mg', quantity: 2, price: 18000 },
    ],
    subtotal: 131000,
    shippingFee: 25000,
    total: 156000,
    paymentMethod: 'ZALOPAY',
    paymentStatus: 'Đã thanh toán',
    status: 'PROCESSING',
    shippingAddress: '78 Trần Hưng Đạo, Q5, TP.HCM',
    createdAt: '2026-05-04T08:00:00',
    estimatedDelivery: '2026-05-04T16:00:00',
    branchId: 'B002',
    requiresPrescription: false,
    pharmacistId: 'S003',
    pharmacistName: 'Nguyễn Quốc Dũng',
    notes: '',
    timeline: [
      { status: 'PENDING', label: 'Chờ xác nhận', timestamp: '2026-05-04T08:00:00' },
      { status: 'PROCESSING', label: 'Đang xử lý', timestamp: '2026-05-04T08:45:00' },
    ],
  },
  {
    id: 'PO-2026-0004',
    customerId: 'C001',
    customerName: 'Trần Minh Hoàng',
    customerPhone: '0901234567',
    items: [
      { productId: 'P007', name: 'Vitamin D3 K2 5000IU', quantity: 1, price: 450000 },
      { productId: 'P011', name: 'Kẽm Zincplus', quantity: 1, price: 125000 },
    ],
    subtotal: 575000,
    shippingFee: 0,
    total: 575000,
    paymentMethod: 'TRANSFER',
    paymentStatus: 'Đã thanh toán',
    status: 'DELIVERED',
    shippingAddress: '123 Lê Lợi, Q1, TP.HCM',
    createdAt: '2026-04-28T10:30:00',
    estimatedDelivery: '2026-04-28T16:00:00',
    branchId: 'B001',
    requiresPrescription: false,
    pharmacistId: 'S002',
    pharmacistName: 'Trần Thị Hoa',
    notes: 'Đã giao thành công',
    timeline: [
      { status: 'PENDING', label: 'Chờ xác nhận', timestamp: '2026-04-28T10:30:00' },
      { status: 'PROCESSING', label: 'Đang xử lý', timestamp: '2026-04-28T11:00:00' },
      { status: 'SHIPPING', label: 'Đang giao', timestamp: '2026-04-28T13:30:00' },
      { status: 'DELIVERED', label: 'Đã giao', timestamp: '2026-04-28T15:45:00' },
    ],
  },
  {
    id: 'PO-2026-0005',
    customerId: 'C003',
    customerName: 'Phạm Quốc Huy',
    customerPhone: '0923456789',
    items: [{ productId: 'P010', name: 'Omeprazole 20mg', quantity: 1, price: 78000 }],
    subtotal: 78000,
    shippingFee: 25000,
    total: 103000,
    paymentMethod: 'COD',
    paymentStatus: 'Chưa thanh toán',
    status: 'PENDING',
    shippingAddress: '78 Trần Hưng Đạo, Q5, TP.HCM',
    createdAt: '2026-05-04T08:20:00',
    estimatedDelivery: '2026-05-04T17:30:00',
    branchId: 'B002',
    requiresPrescription: true,
    prescriptionId: 'RX-002',
    prescriptionStatus: 'Chờ duyệt',
    notes: 'Vui lòng kiểm tra đơn thuốc',
    timeline: [
      { status: 'PENDING', label: 'Chờ xác nhận', timestamp: '2026-05-04T08:20:00' },
    ],
  },
  {
    id: 'PO-2026-0006',
    customerId: 'C002',
    customerName: 'Nguyễn Thị Lan',
    customerPhone: '0912345678',
    items: [{ productId: 'P006', name: 'Cefuroxime 500mg', quantity: 1, price: 215000 }],
    subtotal: 215000,
    shippingFee: 25000,
    total: 240000,
    paymentMethod: 'MOMO',
    paymentStatus: 'Hoàn tiền',
    status: 'REJECTED',
    shippingAddress: '45 Nguyễn Huệ, Q1, TP.HCM',
    createdAt: '2026-05-02T09:00:00',
    estimatedDelivery: '2026-05-02T17:00:00',
    branchId: 'B001',
    requiresPrescription: true,
    prescriptionId: 'RX-003',
    prescriptionStatus: 'Đã từ chối',
    pharmacistId: 'S001',
    pharmacistName: 'Lê Văn Bình',
    notes: '',
    rejectReason: 'Đơn thuốc không rõ chữ ký bác sĩ, vui lòng cung cấp đơn mới.',
    timeline: [
      { status: 'PENDING', label: 'Chờ xác nhận', timestamp: '2026-05-02T09:00:00' },
      { status: 'REJECTED', label: 'Đã từ chối', timestamp: '2026-05-02T10:15:00' },
    ],
  },
  {
    id: 'PO-2026-0007',
    customerId: 'C001',
    customerName: 'Trần Minh Hoàng',
    customerPhone: '0901234567',
    items: [{ productId: 'P009', name: 'Loratadine 10mg', quantity: 3, price: 32000 }],
    subtotal: 96000,
    shippingFee: 25000,
    total: 121000,
    paymentMethod: 'COD',
    paymentStatus: 'Hoàn tiền',
    status: 'CANCELLED',
    shippingAddress: '123 Lê Lợi, Q1, TP.HCM',
    createdAt: '2026-05-01T11:00:00',
    estimatedDelivery: '2026-05-01T17:00:00',
    branchId: 'B001',
    requiresPrescription: false,
    notes: '',
    cancelReason: 'Khách hàng tự hủy — đặt nhầm sản phẩm',
    timeline: [
      { status: 'PENDING', label: 'Chờ xác nhận', timestamp: '2026-05-01T11:00:00' },
      { status: 'CANCELLED', label: 'Đã hủy', timestamp: '2026-05-01T11:20:00' },
    ],
  },
  {
    id: 'PO-2026-0008',
    customerId: 'C002',
    customerName: 'Nguyễn Thị Lan',
    customerPhone: '0912345678',
    items: [
      { productId: 'P003', name: 'Vitamin C 1000mg', quantity: 5, price: 320000 },
      { productId: 'P007', name: 'Vitamin D3 K2 5000IU', quantity: 8, price: 450000 },
    ],
    subtotal: 5200000,
    shippingFee: 0,
    total: 5200000,
    paymentMethod: 'TRANSFER',
    paymentStatus: 'Đã thanh toán',
    status: 'PENDING',
    shippingAddress: '45 Nguyễn Huệ, Q1, TP.HCM',
    createdAt: '2026-05-04T11:30:00',
    estimatedDelivery: '2026-05-05T11:00:00',
    branchId: 'B001',
    requiresPrescription: false,
    notes: 'Đơn lớn — không hỗ trợ COD theo BR05.',
    timeline: [
      { status: 'PENDING', label: 'Chờ xác nhận', timestamp: '2026-05-04T11:30:00' },
    ],
  },
  {
    id: 'PO-2026-0009',
    customerId: 'C003',
    customerName: 'Phạm Quốc Huy',
    customerPhone: '0923456789',
    items: [{ productId: 'P012', name: 'Hydrocortisone cream 1%', quantity: 2, price: 58000 }],
    subtotal: 116000,
    shippingFee: 25000,
    total: 141000,
    paymentMethod: 'CARD',
    paymentStatus: 'Đã thanh toán',
    status: 'SHIPPING',
    shippingAddress: '78 Trần Hưng Đạo, Q5, TP.HCM',
    createdAt: '2026-05-03T16:00:00',
    estimatedDelivery: '2026-05-04T10:00:00',
    branchId: 'B002',
    requiresPrescription: false,
    pharmacistId: 'S003',
    pharmacistName: 'Nguyễn Quốc Dũng',
    notes: 'Đặt sau 14:00 — giao sáng hôm sau theo BR06',
    timeline: [
      { status: 'PENDING', label: 'Chờ xác nhận', timestamp: '2026-05-03T16:00:00' },
      { status: 'PROCESSING', label: 'Đang xử lý', timestamp: '2026-05-04T07:30:00' },
      { status: 'SHIPPING', label: 'Đang giao', timestamp: '2026-05-04T08:50:00' },
    ],
  },
  {
    id: 'PO-2026-0010',
    customerId: 'C001',
    customerName: 'Trần Minh Hoàng',
    customerPhone: '0901234567',
    items: [{ productId: 'P008', name: 'Salbutamol xịt 100mcg', quantity: 1, price: 165000 }],
    subtotal: 165000,
    shippingFee: 25000,
    total: 190000,
    paymentMethod: 'MOMO',
    paymentStatus: 'Đã thanh toán',
    status: 'DELIVERED',
    shippingAddress: '123 Lê Lợi, Q1, TP.HCM',
    createdAt: '2026-04-25T09:00:00',
    estimatedDelivery: '2026-04-25T15:00:00',
    branchId: 'B001',
    requiresPrescription: true,
    prescriptionId: 'RX-005',
    prescriptionStatus: 'Đã duyệt',
    pharmacistId: 'S001',
    pharmacistName: 'Lê Văn Bình',
    notes: '',
    timeline: [
      { status: 'PENDING', label: 'Chờ xác nhận', timestamp: '2026-04-25T09:00:00' },
      { status: 'PROCESSING', label: 'Đang xử lý', timestamp: '2026-04-25T09:30:00' },
      { status: 'SHIPPING', label: 'Đang giao', timestamp: '2026-04-25T11:00:00' },
      { status: 'DELIVERED', label: 'Đã giao', timestamp: '2026-04-25T14:30:00' },
    ],
  },
];

export function getOrderById(id: string): Order | undefined {
  return orders.find((o) => o.id === id);
}

export function getOrdersByStatus(status: OrderStatus): Order[] {
  return orders.filter((o) => o.status === status);
}

export function getOrdersByCustomer(customerId: string): Order[] {
  return orders.filter((o) => o.customerId === customerId);
}

export function getPendingPrescriptionOrders(): Order[] {
  return orders.filter(
    (o) => o.requiresPrescription && o.prescriptionStatus === 'Chờ duyệt',
  );
}
