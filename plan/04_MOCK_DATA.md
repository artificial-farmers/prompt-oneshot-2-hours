# Phase 04 — Mock Data (Tiếng Việt từ PDF)

> **Goal:** Tạo bộ mock data tiếng Việt nhất quán, sử dụng nguyên văn các thông tin từ PDF gốc (stakeholder names, statuses, BR/FR/NFR codes, sample interview data, etc.). Cùng một sản phẩm, đơn hàng, người dùng sẽ xuất hiện xuyên suốt 24 màn hình.
> **Prerequisites:** Phase 03 hoàn thành
> **Estimated time:** 0.5 ngày

> **Tham chiếu PDF:** Mục 4.1 (phỏng vấn — danh sách tên), 4.2 (kết quả khảo sát), 5.1 (BR01-BR12), 5.3 (use cases — order statuses), 5.4 (FR01-FR23, NFR01-NFR12)

---

## Nguyên tắc

1. **Bảo toàn nguyên văn.** Mọi term tiếng Việt từ PDF (đặc biệt status, tên BR/FR/NFR) phải xuất hiện đúng chính tả.
2. **Reuse data.** Sản phẩm xuất hiện trong 5+ màn → định nghĩa 1 lần, import nhiều nơi.
3. **Đủ phong phú.** Mỗi list có 6-15 items để màn list/table không trông trống.
4. **Có dấu Việt.** Test với tên thuốc và tên người có dấu.

## Deliverables — `src/data/`

| File | Nội dung |
|---|---|
| `products.js` | 12 sản phẩm thuốc (mix kê đơn / không kê đơn) |
| `orders.js` | 10 đơn hàng (mọi status) |
| `users.js` | Khách hàng + Nhân viên + Quản lý + Admin (PDF 4.1) |
| `prescriptions.js` | 5 đơn thuốc kê đơn (chờ duyệt / đã duyệt / từ chối) |
| `consultations.js` | 4 phiên tư vấn dược sĩ |
| `reports.js` | Dữ liệu doanh thu, top products, inventory cho dashboard |
| `branches.js` | 15 chi nhánh (PDF 5.1: TPHCM, HN, ĐN) |
| `notifications.js` | Thông báo realtime cho nhân viên/quản lý |
| `businessRules.js` | 12 BR từ PDF 5.1 (display thuần) |
| `requirements.js` | FR01-23, NFR01-12 từ PDF 5.4 (cho admin/about pages) |
| `index.js` | barrel export |

---

## File-by-file specs

### `products.js`

```js
// 12 sản phẩm. Mix kê đơn (prescription: true) và OTC.
// Categories phổ biến tại VN: Giảm đau hạ sốt, Kháng sinh, Vitamin, Tiêu hóa, Hô hấp, Da liễu

export const PRODUCT_CATEGORIES = [
  { id: 'pain', label: 'Giảm đau, hạ sốt' },
  { id: 'antibiotic', label: 'Kháng sinh' },
  { id: 'vitamin', label: 'Vitamin & khoáng chất' },
  { id: 'digestive', label: 'Tiêu hóa' },
  { id: 'respiratory', label: 'Hô hấp' },
  { id: 'dermatology', label: 'Da liễu' },
];

export const products = [
  {
    id: 'P001',
    sku: 'PARA-500-10V',
    name: 'Paracetamol 500mg',
    brand: 'Stella',
    category: 'pain',
    price: 25000,
    unit: 'hộp 10 vỉ x 10 viên',
    prescription: false,
    stock: 245,
    expiryDate: '2027-08-15',
    image: '/images/products/paracetamol.jpg',
    ingredients: 'Paracetamol 500mg',
    usage: 'Hạ sốt, giảm đau nhẹ đến vừa',
    dosage: 'Người lớn: 1-2 viên/lần, cách 4-6 giờ. Tối đa 8 viên/ngày.',
    sideEffects: 'Hiếm gặp: phát ban, buồn nôn',
    rating: 4.7,
    reviewCount: 128,
    lowStockThreshold: 10, // BR03
  },
  {
    id: 'P002',
    sku: 'AMOX-500-12V',
    name: 'Amoxicillin 500mg',
    brand: 'Mekophar',
    category: 'antibiotic',
    price: 85000,
    unit: 'hộp 12 vỉ x 10 viên',
    prescription: true, // BR01 — yêu cầu đơn thuốc
    stock: 8, // dưới ngưỡng → cảnh báo (BR03)
    expiryDate: '2026-06-30', // gần hết hạn (BR04)
    image: '/images/products/amoxicillin.jpg',
    ingredients: 'Amoxicillin trihydrate 500mg',
    usage: 'Điều trị nhiễm khuẩn đường hô hấp, tiết niệu',
    dosage: 'Theo chỉ định bác sĩ. Thường 500mg/8 giờ.',
    sideEffects: 'Tiêu chảy, phát ban dị ứng (1-5%)',
    rating: 4.5,
    reviewCount: 64,
    lowStockThreshold: 10,
  },
  {
    id: 'P003',
    sku: 'VITC-1000-30V',
    name: 'Vitamin C 1000mg',
    brand: 'Blackmores',
    category: 'vitamin',
    price: 320000,
    unit: 'hộp 30 viên sủi',
    prescription: false,
    stock: 156,
    expiryDate: '2027-12-31',
    image: '/images/products/vitamin-c.jpg',
    ingredients: 'Acid Ascorbic 1000mg',
    usage: 'Bổ sung vitamin C, tăng đề kháng',
    dosage: 'Người lớn: 1 viên/ngày, hòa với nước',
    sideEffects: 'Liều cao có thể gây tiêu chảy nhẹ',
    rating: 4.8,
    reviewCount: 312,
    lowStockThreshold: 10,
  },
  // ... 9 sản phẩm khác:
  // P004 Smecta (tiêu chảy) — OTC
  // P005 Berberin 100mg — OTC
  // P006 Cefuroxime 500mg — kê đơn, low stock
  // P007 Vitamin D3 K2 — OTC
  // P008 Salbutamol xịt — kê đơn
  // P009 Loratadine 10mg — OTC
  // P010 Omeprazole 20mg — kê đơn
  // P011 Kẽm Zincplus — OTC
  // P012 Hydrocortisone cream 1% — OTC
];

export function getProductById(id) {
  return products.find(p => p.id === id);
}

export function getLowStockProducts() {
  return products.filter(p => p.stock <= p.lowStockThreshold);
}

export function getExpiringProducts(days = 30) {
  // BR04: cảnh báo thuốc hết hạn trong 30 ngày
  const threshold = new Date();
  threshold.setDate(threshold.getDate() + days);
  return products.filter(p => new Date(p.expiryDate) <= threshold);
}
```

**Yêu cầu:** Định nghĩa đầy đủ 12 products với data phong phú. Một vài sản phẩm cố ý:
- Stock thấp (< 10) → để trigger BR03 cảnh báo
- Expiry < 30 ngày → để trigger BR04
- Mix prescription / OTC → để demo BR01 (kê đơn cần ảnh đơn)

---

### `orders.js`

```js
// 10 đơn hàng covering toàn bộ status từ PDF 5.3.6 và BR09
// Status enum giữ nguyên text tiếng Việt từ PDF

export const ORDER_STATUSES = {
  PENDING: 'Chờ xác nhận',      // PDF 5.3.6 + BR09
  PROCESSING: 'Đang xử lý',     // PDF 5.3.6
  SHIPPING: 'Đang giao',         // PDF 5.3.6
  DELIVERED: 'Đã giao',          // PDF 5.3.6
  CANCELLED: 'Đã hủy',           // PDF 5.3.6 + BR09
  REJECTED: 'Đã từ chối',        // PDF 5.3.9
};

export const PAYMENT_METHODS = {
  // BR05: COD, ví điện tử, chuyển khoản, thẻ
  COD: 'Tiền mặt khi nhận hàng (COD)',
  MOMO: 'Ví MoMo',
  ZALOPAY: 'Ví ZaloPay',
  TRANSFER: 'Chuyển khoản ngân hàng',
  CARD: 'Thẻ tín dụng / ghi nợ',
};

export const orders = [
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
    estimatedDelivery: '2026-05-04T17:00:00', // BR06: trong ngày nếu đặt trước 14:00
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
    items: [
      { productId: 'P002', name: 'Amoxicillin 500mg', quantity: 1, price: 85000 },
    ],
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
    pharmacistName: 'Lê Văn Bình', // PDF 4.1 stakeholder 2
    notes: '',
    timeline: [
      { status: 'PENDING', label: 'Chờ xác nhận', timestamp: '2026-05-03T14:30:00' },
      { status: 'PROCESSING', label: 'Đang xử lý', timestamp: '2026-05-03T15:00:00' },
      { status: 'SHIPPING', label: 'Đang giao', timestamp: '2026-05-04T08:30:00' },
    ],
  },
  // 8 đơn hàng còn lại covering:
  // - PROCESSING (đang xử lý)
  // - DELIVERED (đã giao, có review)
  // - CANCELLED (đã hủy với lý do)
  // - REJECTED (đã từ chối — đơn kê đơn không hợp lệ)
  // - Đơn có upload đơn thuốc đang chờ duyệt
  // - Đơn vượt 5 triệu (BR05 — không cho COD)
  // - Đơn đặt sau 14:00 (BR06 — giao sáng hôm sau)
];

export function getOrderById(id) { return orders.find(o => o.id === id); }
export function getOrdersByStatus(status) { return orders.filter(o => o.status === status); }
export function getOrdersByCustomer(customerId) { return orders.filter(o => o.customerId === customerId); }
export function getPendingPrescriptionOrders() {
  return orders.filter(o => o.requiresPrescription && o.prescriptionStatus === 'Chờ duyệt');
}
```

**Yêu cầu:** Trong 10 orders phải có ít nhất 1 đơn cho mỗi status để demo timeline đầy đủ.

---

### `users.js`

```js
// Lấy tên từ PDF mục 4.1 (phỏng vấn) — bảo toàn 100%

export const ROLES = {
  CUSTOMER: 'Khách hàng',
  PHARMACIST: 'Dược sĩ / Nhân viên',
  MANAGER: 'Quản lý nhà thuốc',
  ADMIN: 'Quản trị hệ thống',
};

// Khách hàng — từ PDF 4.1 Stakeholder 1
export const customers = [
  {
    id: 'C001',
    name: 'Trần Minh Hoàng',
    email: 'hoangtm@gmail.com',
    phone: '0901234567',
    address: '123 Lê Lợi, Q1, TP.HCM',
    role: 'CUSTOMER',
    createdAt: '2026-01-15',
    orderCount: 12,
    avatar: null,
  },
  {
    id: 'C002',
    name: 'Nguyễn Thị Lan',
    email: 'lannt@gmail.com',
    phone: '0912345678',
    address: '45 Nguyễn Huệ, Q1, TP.HCM',
    role: 'CUSTOMER',
    createdAt: '2026-02-20',
    orderCount: 8,
    avatar: null,
  },
  {
    id: 'C003',
    name: 'Phạm Quốc Huy',
    email: 'huypq@gmail.com',
    phone: '0923456789',
    address: '78 Trần Hưng Đạo, Q5, TP.HCM',
    role: 'CUSTOMER',
    createdAt: '2026-03-10',
    orderCount: 5,
    avatar: null,
  },
];

// Nhân viên / Dược sĩ — từ PDF 4.1 Stakeholder 2
export const staff = [
  {
    id: 'S001',
    name: 'Lê Văn Bình',
    email: 'binhlv@pharmacyonline.vn',
    role: 'PHARMACIST',
    branchId: 'B001',
    branchName: 'PharmacyOnline Q1',
    license: 'DS-HCM-2019-0451',
    shift: 'Sáng',
    createdAt: '2024-06-01',
  },
  {
    id: 'S002',
    name: 'Trần Thị Hoa',
    email: 'hoatt@pharmacyonline.vn',
    role: 'PHARMACIST',
    branchId: 'B001',
    branchName: 'PharmacyOnline Q1',
    license: 'DS-HCM-2020-0628',
    shift: 'Chiều',
    createdAt: '2024-08-15',
  },
  {
    id: 'S003',
    name: 'Nguyễn Quốc Dũng',
    email: 'dungnq@pharmacyonline.vn',
    role: 'PHARMACIST',
    branchId: 'B002',
    branchName: 'PharmacyOnline Q3',
    license: 'DS-HCM-2018-0234',
    shift: 'Đêm',
    createdAt: '2024-04-20',
  },
];

// Quản lý — từ PDF 4.1 Stakeholder 3
export const managers = [
  { id: 'M001', name: 'Phạm Văn Long', email: 'longpv@pharmacyonline.vn', role: 'MANAGER', branchId: 'B001' },
  { id: 'M002', name: 'Nguyễn Thị Mai', email: 'maint@pharmacyonline.vn', role: 'MANAGER', branchId: 'B002' },
  { id: 'M003', name: 'Trần Quốc Bảo', email: 'baotq@pharmacyonline.vn', role: 'MANAGER', branchId: null /* toàn hệ thống */ },
];

// Admin — từ PDF 4.1 Stakeholder 4
export const admins = [
  { id: 'A001', name: 'Nguyễn Văn Hùng', email: 'hungnv@pharmacyonline.vn', role: 'ADMIN' },
  { id: 'A002', name: 'Trần Minh Khoa', email: 'khoatm@pharmacyonline.vn', role: 'ADMIN' },
  { id: 'A003', name: 'Lê Hoàng Nam', email: 'namlh@pharmacyonline.vn', role: 'ADMIN' },
];

export const allUsers = [...customers, ...staff, ...managers, ...admins];

// Logged-in user mock cho demo (sẽ đổi qua role switcher Phase 05)
export const currentUser = {
  customer: customers[0],   // Trần Minh Hoàng
  pharmacist: staff[0],     // Lê Văn Bình
  manager: managers[0],     // Phạm Văn Long
  admin: admins[0],         // Nguyễn Văn Hùng
};
```

---

### `prescriptions.js`

```js
// PDF 5.3.10 — Quản lý kê đơn

export const PRESCRIPTION_STATUSES = {
  PENDING: 'Chờ duyệt',
  APPROVED: 'Đã duyệt',
  REJECTED: 'Đã từ chối',
};

export const prescriptions = [
  {
    id: 'RX-001',
    orderId: 'PO-2026-0002',
    customerId: 'C002',
    customerName: 'Nguyễn Thị Lan',
    imageUrl: '/images/prescriptions/rx-001.jpg',
    uploadedAt: '2026-05-03T14:31:00',
    doctorName: 'BS. Lê Hồng Phong',
    hospital: 'Bệnh viện Nhân Dân 115',
    diagnosis: 'Viêm họng cấp',
    medications: [
      { name: 'Amoxicillin 500mg', dosage: '1 viên × 3 lần/ngày', duration: '7 ngày' },
    ],
    status: 'APPROVED',
    reviewedBy: 'S001',
    reviewedByName: 'Lê Văn Bình',
    reviewedAt: '2026-05-03T15:00:00',
    notes: 'Đơn thuốc hợp lệ, đã xác nhận.',
  },
  {
    id: 'RX-002',
    orderId: 'PO-2026-0005',
    customerId: 'C003',
    customerName: 'Phạm Quốc Huy',
    imageUrl: '/images/prescriptions/rx-002.jpg',
    uploadedAt: '2026-05-04T08:20:00',
    doctorName: '',
    hospital: '',
    diagnosis: '',
    medications: [],
    status: 'PENDING',
    notes: '',
  },
  // RX-003 (REJECTED — đơn không rõ chữ ký bác sĩ)
  // RX-004 (PENDING — vừa upload sáng nay)
  // RX-005 (APPROVED — đã giao thuốc)
];
```

---

### `consultations.js`

```js
// PDF 5.3.8 — Tư vấn mua thuốc

export const consultations = [
  {
    id: 'CS-001',
    customerId: 'C001',
    customerName: 'Trần Minh Hoàng',
    pharmacistId: 'S001',
    pharmacistName: 'Lê Văn Bình',
    status: 'Đang tư vấn',
    startedAt: '2026-05-04T10:00:00',
    messages: [
      { from: 'customer', text: 'Chào dược sĩ, tôi bị đau đầu nhẹ kéo dài 2 ngày, nên uống thuốc gì ạ?', timestamp: '2026-05-04T10:00:00' },
      { from: 'pharmacist', text: 'Chào anh Hoàng. Anh có triệu chứng kèm theo như sốt, buồn nôn không ạ?', timestamp: '2026-05-04T10:01:30' },
      { from: 'customer', text: 'Không sốt, chỉ đau âm ỉ thôi ạ.', timestamp: '2026-05-04T10:02:00' },
      { from: 'pharmacist', text: 'Anh có thể dùng Paracetamol 500mg, mỗi 4-6 giờ. Nếu sau 2 ngày không đỡ, anh nên đi khám bác sĩ ạ.', timestamp: '2026-05-04T10:03:15' },
    ],
  },
  // CS-002 (đã hoàn thành), CS-003 (chờ dược sĩ phản hồi), CS-004 (mới tạo)
];
```

---

### `reports.js`

```js
// PDF 5.3.14 — Báo cáo thống kê — cho Manager dashboard

export const revenueByDay = [
  // 14 ngày gần nhất
  { date: '2026-04-21', revenue: 12500000, orders: 45 },
  { date: '2026-04-22', revenue: 15200000, orders: 58 },
  // ... đến 2026-05-04
];

export const revenueByMonth = [
  { month: '01/2026', revenue: 285000000 },
  { month: '02/2026', revenue: 312000000 },
  { month: '03/2026', revenue: 298000000 },
  { month: '04/2026', revenue: 365000000 },
  { month: '05/2026', revenue: 145000000 }, // tháng đang đi
];

export const topProducts = [
  { productId: 'P003', name: 'Vitamin C 1000mg', sold: 312, revenue: 99840000 },
  { productId: 'P001', name: 'Paracetamol 500mg', sold: 528, revenue: 13200000 },
  { productId: 'P007', name: 'Vitamin D3 K2', sold: 198, revenue: 65340000 },
  // ... top 5
];

export const branchPerformance = [
  { branchId: 'B001', name: 'PharmacyOnline Q1', revenue: 95000000, orders: 380 },
  { branchId: 'B002', name: 'PharmacyOnline Q3', revenue: 78000000, orders: 305 },
  { branchId: 'B003', name: 'PharmacyOnline Tân Bình', revenue: 65000000, orders: 250 },
  // ... 15 chi nhánh
];

export const dashboardKPIs = {
  todayRevenue: 12450000,
  todayOrders: 47,
  pendingOrders: 8,
  pendingPrescriptions: 4,
  lowStockItems: 6,
  expiringItems: 3,
};
```

---

### `branches.js`

```js
// PDF 5.1: 15 chi nhánh tại TPHCM, HN, ĐN

export const branches = [
  { id: 'B001', name: 'PharmacyOnline Q1', city: 'TP.HCM', address: '123 Lê Lợi, Q1', manager: 'M001', staffCount: 8 },
  { id: 'B002', name: 'PharmacyOnline Q3', city: 'TP.HCM', address: '45 Võ Văn Tần, Q3', manager: 'M002', staffCount: 6 },
  { id: 'B003', name: 'PharmacyOnline Tân Bình', city: 'TP.HCM', address: '78 Cộng Hòa, Tân Bình', manager: null, staffCount: 5 },
  { id: 'B004', name: 'PharmacyOnline Bình Thạnh', city: 'TP.HCM', address: '156 Xô Viết Nghệ Tĩnh, Bình Thạnh', manager: null, staffCount: 5 },
  { id: 'B005', name: 'PharmacyOnline Phú Nhuận', city: 'TP.HCM', address: '34 Phan Đình Phùng, Phú Nhuận', manager: null, staffCount: 4 },
  { id: 'B006', name: 'PharmacyOnline Thủ Đức', city: 'TP.HCM', address: '90 Võ Văn Ngân, TP. Thủ Đức', manager: null, staffCount: 5 },
  { id: 'B007', name: 'PharmacyOnline Hoàn Kiếm', city: 'Hà Nội', address: '67 Hàng Bài, Hoàn Kiếm', manager: null, staffCount: 7 },
  { id: 'B008', name: 'PharmacyOnline Ba Đình', city: 'Hà Nội', address: '23 Liễu Giai, Ba Đình', manager: null, staffCount: 5 },
  { id: 'B009', name: 'PharmacyOnline Cầu Giấy', city: 'Hà Nội', address: '88 Trần Duy Hưng, Cầu Giấy', manager: null, staffCount: 6 },
  { id: 'B010', name: 'PharmacyOnline Đống Đa', city: 'Hà Nội', address: '120 Tây Sơn, Đống Đa', manager: null, staffCount: 4 },
  { id: 'B011', name: 'PharmacyOnline Hai Bà Trưng', city: 'Hà Nội', address: '45 Bạch Mai, Hai Bà Trưng', manager: null, staffCount: 5 },
  { id: 'B012', name: 'PharmacyOnline Long Biên', city: 'Hà Nội', address: '78 Nguyễn Văn Cừ, Long Biên', manager: null, staffCount: 4 },
  { id: 'B013', name: 'PharmacyOnline Hải Châu', city: 'Đà Nẵng', address: '34 Nguyễn Văn Linh, Hải Châu', manager: null, staffCount: 6 },
  { id: 'B014', name: 'PharmacyOnline Thanh Khê', city: 'Đà Nẵng', address: '90 Lê Duẩn, Thanh Khê', manager: null, staffCount: 4 },
  { id: 'B015', name: 'PharmacyOnline Sơn Trà', city: 'Đà Nẵng', address: '12 Phạm Văn Đồng, Sơn Trà', manager: null, staffCount: 4 },
];
```

---

### `notifications.js`

```js
// PDF 4.4 + FR17: thông báo realtime cho nhân viên / quản lý

export const notifications = [
  { id: 'N001', tone: 'pending', title: 'Đơn hàng mới', message: 'PO-2026-0008 — Trần Minh Hoàng', timestamp: '2026-05-04T11:30:00', read: false, role: 'PHARMACIST' },
  { id: 'N002', tone: 'warning', title: 'Tồn kho thấp', message: 'Amoxicillin 500mg còn 8 hộp (BR03)', timestamp: '2026-05-04T10:00:00', read: false, role: 'PHARMACIST' },
  { id: 'N003', tone: 'pending', title: 'Đơn kê đơn cần duyệt', message: 'RX-002 từ Phạm Quốc Huy', timestamp: '2026-05-04T08:21:00', read: true, role: 'PHARMACIST' },
  { id: 'N004', tone: 'warning', title: 'Thuốc sắp hết hạn', message: 'Amoxicillin 500mg hết hạn 30/06/2026 (BR04)', timestamp: '2026-05-04T00:00:00', read: false, role: 'MANAGER' },
  { id: 'N005', tone: 'info', title: 'Báo cáo doanh thu', message: 'Doanh thu hôm nay đạt 12.450.000 ₫', timestamp: '2026-05-04T18:00:00', read: false, role: 'MANAGER' },
  // ... thêm
];
```

---

### `businessRules.js` & `requirements.js`

```js
// businessRules.js — PDF mục 5.1, 12 BR
export const businessRules = [
  { id: 'BR01', name: 'Thuốc kê đơn bắt buộc có đơn', source: 'Dược sĩ', type: 'Bắt buộc', content: 'Bất kỳ thuốc nào thuộc danh mục \'kê đơn\' đều phải có đơn thuốc hợp lệ...' },
  { id: 'BR02', name: 'Giới hạn số lần đăng nhập sai', source: 'Admin', type: 'Bắt buộc', content: 'Sau 3 lần nhập sai mật khẩu liên tiếp, hệ thống tạm khóa tài khoản trong 15 phút...' },
  // ... copy nguyên văn 12 BR từ PDF 5.1
];

// requirements.js — PDF mục 5.4, FR01-23 + NFR01-12
export const functionalReqs = [
  { id: 'FR01', name: 'Đăng ký tài khoản', actor: 'Khách hàng', priority: 'Cao', description: 'Cho phép người dùng tạo tài khoản mới với thông tin: tên, email/SĐT, mật khẩu...' },
  { id: 'FR02', name: 'Đăng nhập', actor: 'Tất cả', priority: 'Cao', description: 'Xác thực người dùng bằng email/SĐT và mật khẩu...' },
  // ... 23 FR
];

export const nonFunctionalReqs = [
  { id: 'NFR01', name: 'Hiệu năng', priority: 'Cao', description: 'Thời gian phản hồi API < 2 giây với 80% request...' },
  // ... 12 NFR
];
```

**Lưu ý:** Copy NGUYÊN VĂN từ PDF — không paraphrase. Đây là content sẽ hiển thị trên màn admin/about để chứng minh hệ thống đáp ứng requirements.

---

### `index.js` (barrel)

```js
export * from './products';
export * from './orders';
export * from './users';
export * from './prescriptions';
export * from './consultations';
export * from './reports';
export * from './branches';
export * from './notifications';
export * from './businessRules';
export * from './requirements';
```

---

## Vietnamese Content (PDF references)

| Mock data | Lấy từ PDF mục |
|---|---|
| Tên khách hàng (Trần Minh Hoàng, Nguyễn Thị Lan, Phạm Quốc Huy) | 4.1 Stakeholder 1 |
| Tên nhân viên (Lê Văn Bình, Trần Thị Hoa, Nguyễn Quốc Dũng) | 4.1 Stakeholder 2 |
| Tên quản lý (Phạm Văn Long, Nguyễn Thị Mai, Trần Quốc Bảo) | 4.1 Stakeholder 3 |
| Tên admin (Nguyễn Văn Hùng, Trần Minh Khoa, Lê Hoàng Nam) | 4.1 Stakeholder 4 |
| Trạng thái đơn hàng | 5.3.6 |
| Trạng thái đơn kê đơn | 5.3.9, 5.3.10 |
| Phương thức thanh toán | BR05 |
| 15 chi nhánh tại TPHCM/HN/ĐN | 5.1 |
| BR01-BR12 | 5.1 |
| FR01-FR23 | 5.4.1 |
| NFR01-NFR12 | 5.4.2 |
| Ngưỡng tồn kho thấp = 10 | BR03 |
| Cảnh báo hết hạn 30 ngày | BR04 |
| Giới hạn COD 5 triệu | BR05 |
| Đặt trước 14:00 = giao trong ngày | BR06 |

## Verification Checklist

- [ ] 11 file data + `index.js` đã tạo trong `src/data/`
- [ ] 12 sản phẩm với data đầy đủ (price, stock, expiryDate, prescription flag)
- [ ] Ít nhất 1 sản phẩm có stock < 10 (test BR03)
- [ ] Ít nhất 1 sản phẩm có expiry < 30 ngày (test BR04)
- [ ] 10 đơn hàng covering 6 status (Chờ xác nhận → Đã từ chối)
- [ ] Tên người dùng từ PDF nguyên vẹn (Trần Minh Hoàng, Lê Văn Bình, etc.)
- [ ] 15 chi nhánh đúng phân bố (6 TPHCM, 6 HN, 3 ĐN)
- [ ] 12 BR + 23 FR + 12 NFR copy đúng nguyên văn PDF
- [ ] Test import: `import { products, orders, businessRules } from './data';` không lỗi
- [ ] Test render: in PrimitivesShowcase, render `<Table>` với 5 đơn từ `orders` → không lỗi
- [ ] Tiếng Việt có dấu hiển thị đúng trong console.log

## Output sau Phase 04

```
src/data/
├── products.js
├── orders.js
├── users.js
├── prescriptions.js
├── consultations.js
├── reports.js
├── branches.js
├── notifications.js
├── businessRules.js
├── requirements.js
└── index.js
```

→ Sang **Phase 05 — Routing & Layouts**.
