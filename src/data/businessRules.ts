export type BusinessRule = {
  id: string;
  name: string;
  source: string;
  type: 'Bắt buộc' | 'Khuyến nghị';
  content: string;
};

export const businessRules: BusinessRule[] = [
  {
    id: 'BR01',
    name: 'Thuốc kê đơn bắt buộc có đơn',
    source: 'Dược sĩ',
    type: 'Bắt buộc',
    content:
      "Bất kỳ thuốc nào thuộc danh mục 'kê đơn' đều phải có đơn thuốc hợp lệ do bác sĩ ký, được dược sĩ xác nhận trước khi xử lý đơn hàng.",
  },
  {
    id: 'BR02',
    name: 'Giới hạn số lần đăng nhập sai',
    source: 'Admin',
    type: 'Bắt buộc',
    content:
      'Sau 3 lần nhập sai mật khẩu liên tiếp, hệ thống tạm khóa tài khoản trong 15 phút và gửi cảnh báo qua email.',
  },
  {
    id: 'BR03',
    name: 'Cảnh báo tồn kho thấp',
    source: 'Quản lý',
    type: 'Bắt buộc',
    content:
      'Khi số lượng tồn kho của một sản phẩm xuống dưới ngưỡng cấu hình (mặc định 10 đơn vị), hệ thống tự động tạo cảnh báo cho dược sĩ và quản lý.',
  },
  {
    id: 'BR04',
    name: 'Cảnh báo thuốc sắp hết hạn',
    source: 'Quản lý',
    type: 'Bắt buộc',
    content:
      'Sản phẩm có hạn sử dụng còn dưới 30 ngày được hiển thị trong danh sách cảnh báo và không được phép bán cho đơn hàng mới sau 7 ngày trước hạn.',
  },
  {
    id: 'BR05',
    name: 'Giới hạn COD',
    source: 'Quản lý',
    type: 'Bắt buộc',
    content:
      'Đơn hàng có giá trị trên 5.000.000 ₫ không được áp dụng phương thức thanh toán COD; khách hàng phải thanh toán trước qua chuyển khoản, ví điện tử hoặc thẻ.',
  },
  {
    id: 'BR06',
    name: 'Khung giờ giao hàng trong ngày',
    source: 'Vận hành',
    type: 'Bắt buộc',
    content:
      'Đơn hàng được đặt trước 14:00 trong ngày sẽ được giao trong cùng ngày. Đơn đặt sau 14:00 được giao vào sáng hôm sau.',
  },
  {
    id: 'BR07',
    name: 'Hủy đơn',
    source: 'Khách hàng',
    type: 'Bắt buộc',
    content:
      'Khách hàng có thể tự hủy đơn khi đơn ở trạng thái "Chờ xác nhận". Sau khi đơn chuyển sang "Đang xử lý", việc hủy phải có sự đồng ý của dược sĩ.',
  },
  {
    id: 'BR08',
    name: 'Phân quyền tài khoản',
    source: 'Admin',
    type: 'Bắt buộc',
    content:
      'Mỗi tài khoản được gán đúng một vai trò (Khách hàng / Dược sĩ / Quản lý / Admin). Quyền truy cập màn hình và thao tác dựa trên vai trò.',
  },
  {
    id: 'BR09',
    name: 'Trạng thái đơn hàng chuẩn',
    source: 'Vận hành',
    type: 'Bắt buộc',
    content:
      'Đơn hàng chỉ được phép có một trong sáu trạng thái: Chờ xác nhận, Đang xử lý, Đang giao, Đã giao, Đã hủy, Đã từ chối.',
  },
  {
    id: 'BR10',
    name: 'Lưu lịch sử thao tác',
    source: 'Admin',
    type: 'Bắt buộc',
    content:
      'Mọi thao tác thay đổi trạng thái đơn hàng, duyệt đơn thuốc, cập nhật tồn kho đều được ghi log với người thực hiện và thời gian.',
  },
  {
    id: 'BR11',
    name: 'Phí vận chuyển',
    source: 'Vận hành',
    type: 'Khuyến nghị',
    content:
      'Đơn hàng dưới 500.000 ₫ tính phí vận chuyển 25.000 ₫. Đơn hàng từ 500.000 ₫ trở lên được miễn phí vận chuyển nội thành.',
  },
  {
    id: 'BR12',
    name: 'Đánh giá sau khi giao',
    source: 'Khách hàng',
    type: 'Khuyến nghị',
    content:
      'Khách hàng được mời đánh giá sản phẩm và dịch vụ sau 24 giờ kể từ khi đơn hàng chuyển sang trạng thái "Đã giao".',
  },
];
