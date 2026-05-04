import { Link, useNavigate } from 'react-router-dom';
import { Button, Input } from '../../components/primitives';

export default function Register() {
  const navigate = useNavigate();
  return (
    <div className="max-w-md">
      <h2 className="font-serif text-h2 text-ink mb-3">Tạo tài khoản miễn phí.</h2>
      <p className="text-lead text-ink-soft mb-10">
        Đặt thuốc nhanh hơn với tài khoản PharmacyOnline.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate('/login');
        }}
        className="flex flex-col gap-5"
      >
        <Input id="name" label="Họ và tên" placeholder="Trần Minh Hoàng" />
        <Input id="email" label="Email" placeholder="example@gmail.com" />
        <Input id="phone" label="Số điện thoại" placeholder="0901234567" />
        <Input id="pwd" label="Mật khẩu" type="password" placeholder="••••••••" />
        <Input id="pwd2" label="Xác nhận mật khẩu" type="password" placeholder="••••••••" />
        <label className="flex items-start gap-2 text-caption text-ink-soft">
          <input type="checkbox" className="mt-0.5 accent-sage" />
          <span>
            Tôi đồng ý với{' '}
            <span className="text-sage underline">Điều khoản sử dụng</span> và{' '}
            <span className="text-sage underline">Chính sách bảo mật</span>.
          </span>
        </label>
        <Button type="submit" className="w-full mt-2">
          Đăng ký
        </Button>
      </form>

      <p className="text-caption text-ink-soft mt-6">
        Lưu ý: Production sẽ có bước OTP qua SMS để xác thực số điện thoại.
      </p>

      <p className="text-body text-ink-soft text-center mt-10">
        Đã có tài khoản?{' '}
        <Link to="/login" className="text-sage hover:underline">
          Đăng nhập
        </Link>
      </p>
    </div>
  );
}
