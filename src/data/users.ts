export type RoleId = 'CUSTOMER' | 'PHARMACIST' | 'MANAGER' | 'ADMIN';

export const ROLES: Record<RoleId, string> = {
  CUSTOMER: 'Khách hàng',
  PHARMACIST: 'Dược sĩ / Nhân viên',
  MANAGER: 'Quản lý nhà thuốc',
  ADMIN: 'Quản trị hệ thống',
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: 'CUSTOMER';
  createdAt: string;
  orderCount: number;
  avatar: string | null;
};

export type Staff = {
  id: string;
  name: string;
  email: string;
  role: 'PHARMACIST';
  branchId: string;
  branchName: string;
  license: string;
  shift: 'Sáng' | 'Chiều' | 'Đêm';
  createdAt: string;
};

export type Manager = {
  id: string;
  name: string;
  email: string;
  role: 'MANAGER';
  branchId: string | null;
};

export type Admin = {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN';
};

export const customers: Customer[] = [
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

export const staff: Staff[] = [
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

export const managers: Manager[] = [
  { id: 'M001', name: 'Phạm Văn Long', email: 'longpv@pharmacyonline.vn', role: 'MANAGER', branchId: 'B001' },
  { id: 'M002', name: 'Nguyễn Thị Mai', email: 'maint@pharmacyonline.vn', role: 'MANAGER', branchId: 'B002' },
  { id: 'M003', name: 'Trần Quốc Bảo', email: 'baotq@pharmacyonline.vn', role: 'MANAGER', branchId: null },
];

export const admins: Admin[] = [
  { id: 'A001', name: 'Nguyễn Văn Hùng', email: 'hungnv@pharmacyonline.vn', role: 'ADMIN' },
  { id: 'A002', name: 'Trần Minh Khoa', email: 'khoatm@pharmacyonline.vn', role: 'ADMIN' },
  { id: 'A003', name: 'Lê Hoàng Nam', email: 'namlh@pharmacyonline.vn', role: 'ADMIN' },
];

export type AnyUser = Customer | Staff | Manager | Admin;

export const allUsers: AnyUser[] = [...customers, ...staff, ...managers, ...admins];

export const currentUser = {
  customer: customers[0],
  pharmacist: staff[0],
  manager: managers[0],
  admin: admins[0],
};
