import { Link } from 'react-router-dom';
import { Pill as PillIcon, MessageCircle, Clock, Wallet, Star, ShieldCheck, Award, Gavel } from 'lucide-react';
import {
  Button,
  Card,
  CardTitle,
  CardBody,
  Pill,
  StatStrip,
  SearchCard,
  Section,
  SectionHeader,
} from '../../components/primitives';
import ProductImage from '../../components/shared/ProductImage';
import { products } from '../../data';
import { formatVND } from '../../lib/format';

const FEATURED = ['P003', 'P001', 'P007', 'P004'];

export default function Homepage() {
  const featured = FEATURED.map((id) => products.find((p) => p.id === id)!).filter(Boolean);

  return (
    <>
      {/* HERO */}
      <Section className="!my-0 pt-hero-y pb-section">
        <Pill pulse className="mb-8">
          Đang giao tại 15 thành phố
        </Pill>
        <h1 className="font-serif text-h1 text-ink max-w-4xl">
          Nhà thuốc trực tuyến,{' '}
          <i className="text-sage">đáng tin cậy.</i>
        </h1>
        <p className="text-lead text-ink-soft mt-6 max-w-2xl">
          Tìm thuốc, đặt hàng, giao tận nơi trong 2 giờ. Dược sĩ tư vấn 24/7 — minh bạch về thành phần, công dụng, giá.
        </p>

        <div className="mt-10 max-w-2xl">
          <SearchCard placeholder="Tìm thuốc, hoạt chất, công dụng..." />
        </div>

        <div className="mt-8 flex items-center gap-4">
          <Link to="/products">
            <Button showArrow>Đặt thuốc ngay</Button>
          </Link>
          <Link to="/consultation">
            <Button variant="link">Tư vấn dược sĩ</Button>
          </Link>
        </div>
      </Section>

      {/* STATS */}
      <Section className="!my-0">
        <StatStrip
          stats={[
            { number: '2', unit: 'h', label: 'Giao hàng tận nơi' },
            { number: '98', unit: '%', label: 'Khách hài lòng' },
            { number: '24', unit: '/7', label: 'Dược sĩ trực tuyến' },
            { number: '15', unit: '+', label: 'Chi nhánh toàn quốc' },
          ]}
        />
      </Section>

      {/* SERVICES */}
      <Section>
        <SectionHeader
          eyebrow="Vì sao chọn chúng tôi"
          title="Mọi thứ nhà thuốc"
          italic="nên có."
          lead="Đầy đủ tiện ích — từ tìm thuốc, tư vấn, đến đơn kê đơn và giao tận nơi."
        />

        <div className="grid grid-cols-3 gap-4">
          <Card variant="dark" className="col-span-2" icon={<PillIcon size={20} />}>
            <CardTitle variant="dark">
              Đặt thuốc kê đơn — duyệt trong 15 phút.
            </CardTitle>
            <CardBody className="text-bg/70">
              Tải ảnh đơn thuốc khi thanh toán. Dược sĩ có chứng chỉ hành nghề kiểm tra và xác nhận theo BR01 trước khi đơn được xử lý.
            </CardBody>
            <Link to="/checkout/prescription" className="mt-auto">
              <Button variant="link" className="text-sage-light">
                Tải đơn ngay
              </Button>
            </Link>
          </Card>

          <Card icon={<MessageCircle size={20} />}>
            <CardTitle>Tư vấn dược sĩ 24/7</CardTitle>
            <CardBody>
              Chat trực tiếp với dược sĩ. Trả lời trong vòng 5 phút trong giờ hành chính, sớm nhất 30 phút ngoài giờ.
            </CardBody>
            <Link to="/consultation" className="mt-auto">
              <Button variant="link">Bắt đầu chat</Button>
            </Link>
          </Card>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4">
          <Card icon={<Clock size={20} />}>
            <CardTitle>Giao trong 2 giờ</CardTitle>
            <CardBody>
              Đặt trước 14:00 — giao trong ngày (BR06). Đơn sau 14:00 giao sáng hôm sau.
            </CardBody>
          </Card>
          <Card icon={<Wallet size={20} />}>
            <CardTitle>Thanh toán linh hoạt</CardTitle>
            <CardBody>
              COD, MoMo, ZaloPay, chuyển khoản, thẻ. Đơn dưới 5 triệu được áp dụng COD theo BR05.
            </CardBody>
          </Card>
          <Card icon={<Star size={20} />}>
            <CardTitle>Đánh giá thật từ khách</CardTitle>
            <CardBody>
              Mỗi sản phẩm hiển thị nhận xét sau khi giao thành công — minh bạch, không kiểm duyệt.
            </CardBody>
          </Card>
        </div>
      </Section>

      {/* DARK SLAB — 3 STEPS */}
      <Section dark>
        <SectionHeader
          eyebrow="Cách hoạt động"
          title="Đơn giản như"
          italic="ba bước."
          dark
        />
        <div className="grid grid-cols-3 gap-12 mt-12">
          {[
            {
              n: '01',
              title: 'Tìm hoặc tải đơn',
              desc: 'Nhập tên thuốc / hoạt chất, hoặc tải ảnh đơn kê đơn từ bác sĩ.',
            },
            {
              n: '02',
              title: 'Dược sĩ duyệt',
              desc: 'Đơn kê đơn được dược sĩ kiểm tra trong 15 phút và xác nhận hợp lệ.',
            },
            {
              n: '03',
              title: 'Giao tận nơi',
              desc: 'Đơn được giao trong 2 giờ nội thành — theo BR06 và cam kết dịch vụ.',
            },
          ].map((s) => (
            <div key={s.n}>
              <p className="font-serif text-stat text-sage-light">{s.n}</p>
              <h3 className="font-serif text-h3-lg text-bg mt-4">{s.title}</h3>
              <p className="text-body text-bg/70 mt-3">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FEATURED PRODUCTS */}
      <Section>
        <SectionHeader eyebrow="Sản phẩm" title="Sản phẩm" italic="được tin dùng." />
        <div className="grid grid-cols-4 gap-4">
          {featured.map((p) => (
            <Link key={p.id} to={`/products/${p.id}`} className="block">
              <Card hoverable className="!min-h-0 !p-5">
                <ProductImage size="xl" />
                <p className="text-caption text-ink-soft mt-4">
                  {p.brand}
                </p>
                <h3 className="text-h3 text-ink mt-1 line-clamp-2">{p.name}</h3>
                <div className="flex items-center gap-1 mt-2 text-caption text-ink-soft">
                  <Star size={12} className="fill-sage text-sage" />
                  {p.rating} <span className="text-line">·</span> {p.reviewCount} đánh giá
                </div>
                <p className="font-serif text-h3-lg text-ink mt-4">{formatVND(p.price)}</p>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* TRUST */}
      <Section>
        <SectionHeader eyebrow="Cam kết" title="Cam kết" italic="về dược phẩm." />
        <div className="grid grid-cols-3 gap-4">
          <Card icon={<ShieldCheck size={20} />}>
            <CardTitle>100% thuốc chính hãng</CardTitle>
            <CardBody>
              Mọi sản phẩm được nhập trực tiếp từ nhà sản xuất hoặc nhà phân phối được cấp phép.
            </CardBody>
          </Card>
          <Card icon={<Award size={20} />}>
            <CardTitle>Dược sĩ có chứng chỉ</CardTitle>
            <CardBody>
              Đội ngũ dược sĩ tốt nghiệp Đại học Dược, có chứng chỉ hành nghề do Sở Y tế cấp.
            </CardBody>
          </Card>
          <Card icon={<Gavel size={20} />}>
            <CardTitle>Tuân thủ Luật Dược Việt Nam</CardTitle>
            <CardBody>
              Hoạt động theo Luật Dược 2016, Nghị định 54/2017/NĐ-CP. Đáp ứng NFR12 về tuân thủ pháp lý.
            </CardBody>
          </Card>
        </div>
      </Section>
    </>
  );
}
