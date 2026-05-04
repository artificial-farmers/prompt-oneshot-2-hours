export type Branch = {
  id: string;
  name: string;
  city: 'TP.HCM' | 'Hà Nội' | 'Đà Nẵng';
  address: string;
  manager: string | null;
  staffCount: number;
};

export const branches: Branch[] = [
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
