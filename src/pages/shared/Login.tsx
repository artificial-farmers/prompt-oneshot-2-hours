import { Link, useNavigate } from 'react-router-dom';
import { Button, Input, Pill } from '../../components/primitives';

export default function Login() {
  const navigate = useNavigate();
  return (
    <div className="max-w-md">
      <h2 className="font-serif text-h2 text-ink mb-3">Chào mừng trở lại.</h2>
      <p className="text-lead text-ink-soft mb-10">
        Đăng nhập để theo dõi đơn hàng và nhận tư vấn dược sĩ.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate('/');
        }}
        className="flex flex-col gap-5"
      >
        <Input id="email" label="Email hoặc số điện thoại" placeholder="example@gmail.com" />
        <Input id="pwd" label="Mật khẩu" type="password" placeholder="••••••••" />
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-caption text-sage hover:underline">
            Quên mật khẩu?
          </Link>
        </div>
        <Button type="submit" className="w-full mt-2">
          Đăng nhập
        </Button>
      </form>

      <Pill tone="neutral" className="mt-6 text-caption">
        BR02 — Sau 3 lần nhập sai, tài khoản sẽ bị khóa 15 phút.
      </Pill>

      <div className="flex items-center gap-3 my-10 text-caption text-ink-soft">
        <div className="h-px bg-line flex-1" />
        hoặc
        <div className="h-px bg-line flex-1" />
      </div>

      <p className="text-body text-ink-soft text-center">
        Chưa có tài khoản?{' '}
        <Link to="/register" className="text-sage hover:underline">
          Đăng ký ngay
        </Link>
      </p>
    </div>
  );
}
