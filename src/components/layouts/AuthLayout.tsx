import { Outlet, Link } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-bg grid grid-cols-2">
      <div className="flex flex-col justify-center px-20 py-12">
        <Link to="/" className="flex items-center gap-3 mb-section">
          <div className="w-7 h-7 rounded-full bg-sage flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-bg" />
          </div>
          <span className="font-serif text-2xl text-ink">PharmacyOnline</span>
        </Link>
        <Outlet />
      </div>

      <div className="bg-ink relative overflow-hidden bg-sage-radial flex items-center justify-center p-20">
        <div className="max-w-md">
          <p className="text-eyebrow uppercase text-sage-light mb-6">Nhà thuốc trực tuyến</p>
          <h2 className="font-serif text-h2 text-bg leading-tight">
            Thuốc đến với bạn, <i className="text-sage-light">khi cần.</i>
          </h2>
          <p className="mt-6 text-bg/70 text-lead">
            15 chi nhánh trên toàn quốc · giao hàng trong 2 giờ · dược sĩ tư vấn 24/7.
          </p>
        </div>
      </div>
    </div>
  );
}
