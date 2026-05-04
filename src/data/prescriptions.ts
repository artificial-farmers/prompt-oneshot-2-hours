export type PrescriptionStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export const PRESCRIPTION_STATUSES: Record<PrescriptionStatus, string> = {
  PENDING: 'Chờ duyệt',
  APPROVED: 'Đã duyệt',
  REJECTED: 'Đã từ chối',
};

export type PrescriptionMedication = {
  name: string;
  dosage: string;
  duration: string;
};

export type Prescription = {
  id: string;
  orderId: string;
  customerId: string;
  customerName: string;
  imageUrl: string;
  uploadedAt: string;
  doctorName: string;
  hospital: string;
  diagnosis: string;
  medications: PrescriptionMedication[];
  status: PrescriptionStatus;
  reviewedBy?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  notes: string;
  rejectReason?: string;
};

export const prescriptions: Prescription[] = [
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
  {
    id: 'RX-003',
    orderId: 'PO-2026-0006',
    customerId: 'C002',
    customerName: 'Nguyễn Thị Lan',
    imageUrl: '/images/prescriptions/rx-003.jpg',
    uploadedAt: '2026-05-02T09:00:00',
    doctorName: '(không rõ)',
    hospital: '(không rõ)',
    diagnosis: 'Viêm phế quản',
    medications: [
      { name: 'Cefuroxime 500mg', dosage: '1 viên × 2 lần/ngày', duration: '5 ngày' },
    ],
    status: 'REJECTED',
    reviewedBy: 'S001',
    reviewedByName: 'Lê Văn Bình',
    reviewedAt: '2026-05-02T10:15:00',
    notes: '',
    rejectReason: 'Đơn thuốc không rõ chữ ký bác sĩ. Vui lòng cung cấp đơn mới.',
  },
  {
    id: 'RX-004',
    orderId: '',
    customerId: 'C001',
    customerName: 'Trần Minh Hoàng',
    imageUrl: '/images/prescriptions/rx-004.jpg',
    uploadedAt: '2026-05-04T10:45:00',
    doctorName: 'BS. Trần Anh Tuấn',
    hospital: 'Bệnh viện Đại học Y Dược TP.HCM',
    diagnosis: 'Hen phế quản',
    medications: [
      { name: 'Salbutamol xịt 100mcg', dosage: '1-2 nhát khi cần', duration: '30 ngày' },
    ],
    status: 'PENDING',
    notes: '',
  },
  {
    id: 'RX-005',
    orderId: 'PO-2026-0010',
    customerId: 'C001',
    customerName: 'Trần Minh Hoàng',
    imageUrl: '/images/prescriptions/rx-005.jpg',
    uploadedAt: '2026-04-25T08:30:00',
    doctorName: 'BS. Phan Thị Bích Thủy',
    hospital: 'Bệnh viện Chợ Rẫy',
    diagnosis: 'Hen phế quản mạn',
    medications: [
      { name: 'Salbutamol xịt 100mcg', dosage: '1-2 nhát khi cần', duration: '30 ngày' },
    ],
    status: 'APPROVED',
    reviewedBy: 'S001',
    reviewedByName: 'Lê Văn Bình',
    reviewedAt: '2026-04-25T08:50:00',
    notes: 'Đơn thuốc hợp lệ.',
  },
];
