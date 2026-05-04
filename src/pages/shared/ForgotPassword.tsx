import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button, Input } from '../../components/primitives';

export default function ForgotPassword() {
  const navigate = useNavigate();
  return (
    <div className="max-w-md">
      <h2 className="font-serif text-h2 text-ink mb-3">Khôi phục mật khẩu.</h2>
      <p className="text-lead text-ink-soft mb-10">
        Nhập email — chúng tôi sẽ gửi link đặt lại mật khẩu trong 30 phút.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert('Đã gửi link khôi phục tới email của bạn.');
          navigate('/login');
        }}
        className="flex flex-col gap-5"
      >
        <Input id="email" label="Email" placeholder="example@gmail.com" />
        <Button type="submit" className="w-full mt-2">
          Gửi link khôi phục
        </Button>
      </form>

      <Link
        to="/login"
        className="inline-flex items-center gap-2 mt-8 text-caption text-ink-soft hover:text-sage transition-colors"
      >
        <ArrowLeft size={14} />
        Quay lại đăng nhập
      </Link>
    </div>
  );
}
