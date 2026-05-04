export type ProductCategory =
  | 'pain'
  | 'antibiotic'
  | 'vitamin'
  | 'digestive'
  | 'respiratory'
  | 'dermatology';

export type Product = {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  unit: string;
  prescription: boolean;
  stock: number;
  expiryDate: string;
  image: string;
  ingredients: string;
  usage: string;
  dosage: string;
  sideEffects: string;
  rating: number;
  reviewCount: number;
  lowStockThreshold: number;
};

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'pain', label: 'Giảm đau, hạ sốt' },
  { id: 'antibiotic', label: 'Kháng sinh' },
  { id: 'vitamin', label: 'Vitamin & khoáng chất' },
  { id: 'digestive', label: 'Tiêu hóa' },
  { id: 'respiratory', label: 'Hô hấp' },
  { id: 'dermatology', label: 'Da liễu' },
];

export const products: Product[] = [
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
    lowStockThreshold: 10,
  },
  {
    id: 'P002',
    sku: 'AMOX-500-12V',
    name: 'Amoxicillin 500mg',
    brand: 'Mekophar',
    category: 'antibiotic',
    price: 85000,
    unit: 'hộp 12 vỉ x 10 viên',
    prescription: true,
    stock: 8,
    expiryDate: '2026-06-30',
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
  {
    id: 'P004',
    sku: 'SMEC-3G-30G',
    name: 'Smecta 3g',
    brand: 'Ipsen',
    category: 'digestive',
    price: 95000,
    unit: 'hộp 30 gói',
    prescription: false,
    stock: 88,
    expiryDate: '2027-03-20',
    image: '/images/products/smecta.jpg',
    ingredients: 'Diosmectite 3g',
    usage: 'Điều trị tiêu chảy cấp và mạn',
    dosage: 'Người lớn: 3 gói/ngày, hòa với nước',
    sideEffects: 'Táo bón nhẹ',
    rating: 4.6,
    reviewCount: 201,
    lowStockThreshold: 10,
  },
  {
    id: 'P005',
    sku: 'BERB-100-100V',
    name: 'Berberin 100mg',
    brand: 'Domesco',
    category: 'digestive',
    price: 18000,
    unit: 'lọ 100 viên',
    prescription: false,
    stock: 312,
    expiryDate: '2027-11-10',
    image: '/images/products/berberin.jpg',
    ingredients: 'Berberin clorid 100mg',
    usage: 'Điều trị tiêu chảy do nhiễm khuẩn',
    dosage: 'Người lớn: 2-4 viên/lần, 2-3 lần/ngày',
    sideEffects: 'Không đáng kể',
    rating: 4.4,
    reviewCount: 87,
    lowStockThreshold: 10,
  },
  {
    id: 'P006',
    sku: 'CEFU-500-10V',
    name: 'Cefuroxime 500mg',
    brand: 'Sandoz',
    category: 'antibiotic',
    price: 215000,
    unit: 'hộp 10 viên',
    prescription: true,
    stock: 6,
    expiryDate: '2026-05-25',
    image: '/images/products/cefuroxime.jpg',
    ingredients: 'Cefuroxime axetil 500mg',
    usage: 'Nhiễm khuẩn hô hấp, tiết niệu, da',
    dosage: 'Người lớn: 500mg × 2 lần/ngày',
    sideEffects: 'Buồn nôn, tiêu chảy, phản ứng dị ứng',
    rating: 4.3,
    reviewCount: 42,
    lowStockThreshold: 10,
  },
  {
    id: 'P007',
    sku: 'VITD3K2-60V',
    name: 'Vitamin D3 K2 5000IU',
    brand: 'NatureWise',
    category: 'vitamin',
    price: 450000,
    unit: 'lọ 60 viên',
    prescription: false,
    stock: 64,
    expiryDate: '2028-01-15',
    image: '/images/products/vitamin-d3.jpg',
    ingredients: 'Vitamin D3 5000IU, Vitamin K2 90mcg',
    usage: 'Bổ sung vitamin D3 K2, hỗ trợ xương khớp',
    dosage: 'Người lớn: 1 viên/ngày sau bữa ăn',
    sideEffects: 'Hiếm gặp: buồn nôn, táo bón',
    rating: 4.9,
    reviewCount: 178,
    lowStockThreshold: 10,
  },
  {
    id: 'P008',
    sku: 'SALB-100MCG-INH',
    name: 'Salbutamol xịt 100mcg',
    brand: 'GSK',
    category: 'respiratory',
    price: 165000,
    unit: 'bình xịt 200 liều',
    prescription: true,
    stock: 24,
    expiryDate: '2027-04-30',
    image: '/images/products/salbutamol.jpg',
    ingredients: 'Salbutamol sulfate 100mcg/liều',
    usage: 'Cắt cơn hen suyễn, co thắt phế quản',
    dosage: 'Xịt 1-2 nhát khi cần, tối đa 8 nhát/ngày',
    sideEffects: 'Run tay, hồi hộp, đau đầu',
    rating: 4.7,
    reviewCount: 56,
    lowStockThreshold: 10,
  },
  {
    id: 'P009',
    sku: 'LORA-10-10V',
    name: 'Loratadine 10mg',
    brand: 'DHG Pharma',
    category: 'respiratory',
    price: 32000,
    unit: 'hộp 10 viên',
    prescription: false,
    stock: 198,
    expiryDate: '2027-09-12',
    image: '/images/products/loratadine.jpg',
    ingredients: 'Loratadine 10mg',
    usage: 'Điều trị viêm mũi dị ứng, mề đay',
    dosage: 'Người lớn: 1 viên/ngày',
    sideEffects: 'Buồn ngủ nhẹ, khô miệng',
    rating: 4.5,
    reviewCount: 134,
    lowStockThreshold: 10,
  },
  {
    id: 'P010',
    sku: 'OMEP-20-30V',
    name: 'Omeprazole 20mg',
    brand: 'Stada',
    category: 'digestive',
    price: 78000,
    unit: 'hộp 30 viên',
    prescription: true,
    stock: 42,
    expiryDate: '2027-02-28',
    image: '/images/products/omeprazole.jpg',
    ingredients: 'Omeprazole 20mg',
    usage: 'Điều trị viêm loét dạ dày tá tràng, trào ngược',
    dosage: '1 viên/ngày trước bữa sáng, 4-8 tuần',
    sideEffects: 'Đau đầu, tiêu chảy, đầy hơi',
    rating: 4.6,
    reviewCount: 92,
    lowStockThreshold: 10,
  },
  {
    id: 'P011',
    sku: 'ZINC-PLUS-60V',
    name: 'Kẽm Zincplus',
    brand: 'Mediplantex',
    category: 'vitamin',
    price: 125000,
    unit: 'lọ 60 viên',
    prescription: false,
    stock: 110,
    expiryDate: '2027-10-05',
    image: '/images/products/zincplus.jpg',
    ingredients: 'Kẽm gluconate 25mg',
    usage: 'Bổ sung kẽm, tăng vị giác, nâng cao đề kháng',
    dosage: 'Người lớn: 1 viên/ngày sau bữa ăn',
    sideEffects: 'Buồn nôn nếu uống lúc đói',
    rating: 4.4,
    reviewCount: 71,
    lowStockThreshold: 10,
  },
  {
    id: 'P012',
    sku: 'HYDR-CRM-15G',
    name: 'Hydrocortisone cream 1%',
    brand: 'Bayer',
    category: 'dermatology',
    price: 58000,
    unit: 'tuýp 15g',
    prescription: false,
    stock: 75,
    expiryDate: '2027-07-22',
    image: '/images/products/hydrocortisone.jpg',
    ingredients: 'Hydrocortisone acetate 1%',
    usage: 'Điều trị viêm da, eczema, ngứa do dị ứng',
    dosage: 'Bôi 1-2 lần/ngày lên vùng da bị tổn thương',
    sideEffects: 'Kích ứng da, nóng rát nhẹ ban đầu',
    rating: 4.5,
    reviewCount: 89,
    lowStockThreshold: 10,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getLowStockProducts(): Product[] {
  return products.filter((p) => p.stock <= p.lowStockThreshold);
}

export function getExpiringProducts(days = 30): Product[] {
  const threshold = new Date();
  threshold.setDate(threshold.getDate() + days);
  return products.filter((p) => new Date(p.expiryDate) <= threshold);
}
