export type FunctionalReq = {
  id: string;
  name: string;
  actor: string;
  priority: 'Cao' | 'Trung bình' | 'Thấp';
  description: string;
};

export type NonFunctionalReq = {
  id: string;
  name: string;
  priority: 'Cao' | 'Trung bình' | 'Thấp';
  description: string;
};

export const functionalReqs: FunctionalReq[] = [
  { id: 'FR01', name: 'Đăng ký tài khoản', actor: 'Khách hàng', priority: 'Cao', description: 'Cho phép người dùng tạo tài khoản mới với thông tin: họ tên, email/SĐT, mật khẩu và địa chỉ giao hàng.' },
  { id: 'FR02', name: 'Đăng nhập', actor: 'Tất cả', priority: 'Cao', description: 'Xác thực người dùng bằng email/SĐT và mật khẩu, áp dụng BR02 về giới hạn lần đăng nhập sai.' },
  { id: 'FR03', name: 'Quên mật khẩu', actor: 'Tất cả', priority: 'Cao', description: 'Gửi email đặt lại mật khẩu kèm liên kết hết hạn trong 30 phút.' },
  { id: 'FR04', name: 'Quản lý hồ sơ cá nhân', actor: 'Khách hàng', priority: 'Trung bình', description: 'Cho phép khách hàng xem, sửa thông tin cá nhân, địa chỉ và đổi mật khẩu.' },
  { id: 'FR05', name: 'Tìm kiếm sản phẩm', actor: 'Khách hàng', priority: 'Cao', description: 'Tìm theo tên thuốc, hoạt chất, công dụng; lọc theo danh mục, giá, kê đơn/không kê đơn.' },
  { id: 'FR06', name: 'Xem chi tiết sản phẩm', actor: 'Khách hàng', priority: 'Cao', description: 'Hiển thị mô tả, thành phần, công dụng, liều dùng, tác dụng phụ, đánh giá khách hàng.' },
  { id: 'FR07', name: 'Giỏ hàng', actor: 'Khách hàng', priority: 'Cao', description: 'Thêm, sửa số lượng, xóa sản phẩm; tính tổng tiền và phí vận chuyển theo BR11.' },
  { id: 'FR08', name: 'Tải đơn thuốc', actor: 'Khách hàng', priority: 'Cao', description: 'Cho phép tải lên ảnh đơn thuốc khi giỏ hàng có sản phẩm kê đơn theo BR01.' },
  { id: 'FR09', name: 'Đặt hàng và thanh toán', actor: 'Khách hàng', priority: 'Cao', description: 'Chọn địa chỉ, phương thức thanh toán (BR05), xác nhận đặt hàng.' },
  { id: 'FR10', name: 'Theo dõi đơn hàng', actor: 'Khách hàng', priority: 'Cao', description: 'Hiển thị timeline trạng thái đơn theo 6 trạng thái BR09.' },
  { id: 'FR11', name: 'Hủy đơn', actor: 'Khách hàng', priority: 'Trung bình', description: 'Cho phép khách hàng hủy đơn theo điều kiện BR07.' },
  { id: 'FR12', name: 'Tư vấn dược sĩ', actor: 'Khách hàng / Dược sĩ', priority: 'Trung bình', description: 'Khung chat real-time giữa khách hàng và dược sĩ trực tuyến.' },
  { id: 'FR13', name: 'Đánh giá sản phẩm', actor: 'Khách hàng', priority: 'Thấp', description: 'Cho phép đánh giá 1-5 sao và để lại nhận xét sau khi đơn đã giao theo BR12.' },
  { id: 'FR14', name: 'Quản lý đơn hàng', actor: 'Dược sĩ', priority: 'Cao', description: 'Xem danh sách, chi tiết, cập nhật trạng thái đơn (Chờ xác nhận → Đang xử lý → Đang giao → Đã giao).' },
  { id: 'FR15', name: 'Duyệt đơn thuốc kê đơn', actor: 'Dược sĩ', priority: 'Cao', description: 'Xem ảnh đơn thuốc, duyệt hoặc từ chối kèm lý do theo BR01.' },
  { id: 'FR16', name: 'Quản lý sản phẩm', actor: 'Dược sĩ / Quản lý', priority: 'Cao', description: 'Thêm, sửa, vô hiệu hóa sản phẩm; cập nhật giá, tồn kho, hạn sử dụng.' },
  { id: 'FR17', name: 'Thông báo realtime', actor: 'Dược sĩ / Quản lý', priority: 'Trung bình', description: 'Thông báo khi có đơn mới, đơn thuốc cần duyệt, tồn kho thấp (BR03), thuốc sắp hết hạn (BR04).' },
  { id: 'FR18', name: 'Quản lý tồn kho', actor: 'Quản lý', priority: 'Cao', description: 'Theo dõi tồn kho theo chi nhánh, nhập kho, điều chuyển, kiểm kê.' },
  { id: 'FR19', name: 'Báo cáo doanh thu', actor: 'Quản lý', priority: 'Cao', description: 'Báo cáo doanh thu theo ngày, tháng; biểu đồ và xuất file.' },
  { id: 'FR20', name: 'Báo cáo sản phẩm bán chạy', actor: 'Quản lý', priority: 'Trung bình', description: 'Top sản phẩm theo doanh số, theo doanh thu, theo chi nhánh.' },
  { id: 'FR21', name: 'Quản lý nhân sự', actor: 'Quản lý / Admin', priority: 'Trung bình', description: 'Tạo tài khoản nhân viên, gán chi nhánh và ca làm việc.' },
  { id: 'FR22', name: 'Phân quyền và vai trò', actor: 'Admin', priority: 'Cao', description: 'Quản lý 4 vai trò Khách hàng / Dược sĩ / Quản lý / Admin theo BR08.' },
  { id: 'FR23', name: 'Lịch sử thao tác', actor: 'Admin', priority: 'Trung bình', description: 'Tra cứu nhật ký thao tác hệ thống theo BR10, lọc theo người dùng và khoảng thời gian.' },
];

export const nonFunctionalReqs: NonFunctionalReq[] = [
  { id: 'NFR01', name: 'Hiệu năng', priority: 'Cao', description: 'Thời gian phản hồi của 80% request API dưới 2 giây trong điều kiện 500 người dùng đồng thời.' },
  { id: 'NFR02', name: 'Sẵn sàng (Availability)', priority: 'Cao', description: 'Hệ thống hoạt động 24/7 với uptime tối thiểu 99,5% trong tháng.' },
  { id: 'NFR03', name: 'Bảo mật', priority: 'Cao', description: 'Mã hóa mật khẩu bằng bcrypt; sử dụng HTTPS cho mọi giao tiếp; tuân thủ OWASP Top 10.' },
  { id: 'NFR04', name: 'Quyền riêng tư', priority: 'Cao', description: 'Đơn thuốc, lịch sử bệnh chỉ hiển thị cho khách hàng và dược sĩ liên quan.' },
  { id: 'NFR05', name: 'Khả năng mở rộng', priority: 'Trung bình', description: 'Kiến trúc hỗ trợ thêm chi nhánh và tăng số lượng người dùng mà không cần viết lại.' },
  { id: 'NFR06', name: 'Tương thích trình duyệt', priority: 'Trung bình', description: 'Hỗ trợ Chrome, Edge, Safari, Firefox bản trong 2 năm gần nhất.' },
  { id: 'NFR07', name: 'Khả năng sử dụng', priority: 'Cao', description: 'Người dùng mới hoàn thành đặt hàng đầu tiên trong dưới 5 phút mà không cần hướng dẫn.' },
  { id: 'NFR08', name: 'Đa ngôn ngữ', priority: 'Thấp', description: 'Mặc định tiếng Việt; chuẩn bị cấu trúc để bổ sung tiếng Anh trong tương lai.' },
  { id: 'NFR09', name: 'Sao lưu dữ liệu', priority: 'Cao', description: 'Sao lưu cơ sở dữ liệu hằng ngày, lưu giữ 30 ngày, có quy trình khôi phục dưới 4 giờ.' },
  { id: 'NFR10', name: 'Khả năng bảo trì', priority: 'Trung bình', description: 'Mã nguồn được tổ chức module rõ ràng, có tài liệu API, tỉ lệ test trên 60%.' },
  { id: 'NFR11', name: 'Khả năng kiểm toán', priority: 'Trung bình', description: 'Mọi thao tác nghiệp vụ quan trọng được ghi log có thể tra cứu theo BR10.' },
  { id: 'NFR12', name: 'Tuân thủ pháp lý', priority: 'Cao', description: 'Tuân thủ quy định của Bộ Y tế về kinh doanh dược phẩm trực tuyến.' },
];
