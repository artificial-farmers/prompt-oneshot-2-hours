import { useNavigate } from 'react-router-dom';
import { Upload, FileImage, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Button, Card, Input, Textarea, Section } from '../../components/primitives';

export default function PrescriptionUpload() {
  const navigate = useNavigate();
  const [uploaded, setUploaded] = useState(false);

  return (
    <Section>
      <h2 className="font-serif text-h2 text-ink mb-3">
        Tải đơn thuốc <i className="text-sage">kê đơn.</i>
      </h2>
      <p className="text-lead text-ink-soft mb-12">
        Dược sĩ sẽ duyệt trong 15 phút làm việc. Sau khi duyệt, đơn sẽ được xử lý ngay.
      </p>

      <div className="grid grid-cols-[2fr_1fr] gap-8">
        <div className="space-y-6">
          <Card hoverable={false} className="!min-h-0">
            {!uploaded ? (
              <div
                className="border-2 border-dashed border-line rounded-card p-12 text-center hover:border-sage transition-colors cursor-pointer"
                onClick={() => setUploaded(true)}
              >
                <div className="w-16 h-16 rounded-card bg-mint flex items-center justify-center text-sage mx-auto mb-6">
                  <Upload size={32} strokeWidth={1.5} />
                </div>
                <p className="text-h3 text-ink mb-2">Kéo thả ảnh đơn thuốc vào đây</p>
                <p className="text-body text-ink-soft mb-6">hoặc</p>
                <Button>Chọn file</Button>
                <p className="text-caption text-ink-soft mt-6">
                  PNG, JPG · tối đa 10 MB
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-card bg-mint flex items-center justify-center text-sage">
                    <FileImage size={24} />
                  </div>
                  <div className="flex-1">
                    <p className="text-body text-ink font-medium">don-thuoc-04052026.jpg</p>
                    <p className="text-caption text-ink-soft">2.4 MB · Tải lên thành công</p>
                  </div>
                  <CheckCircle2 size={20} className="text-sage" />
                </div>
                <div className="aspect-[4/3] bg-mint rounded-card flex items-center justify-center text-sage">
                  <FileImage size={64} strokeWidth={1} />
                </div>
                <div className="flex gap-3 mt-4">
                  <Button variant="ghost" className="flex-1" onClick={() => setUploaded(false)}>
                    Tải ảnh khác
                  </Button>
                  <Button variant="ghost" className="flex-1" onClick={() => setUploaded(false)}>
                    Xóa
                  </Button>
                </div>
              </div>
            )}
          </Card>

          <Card hoverable={false} className="!min-h-0">
            <h3 className="text-h3 text-ink mb-4">Thông tin bổ sung (tùy chọn)</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input id="doctor" label="Tên bác sĩ kê đơn" placeholder="BS. Lê Hồng Phong" />
              <Input id="hospital" label="Cơ sở y tế" placeholder="Bệnh viện Nhân Dân 115" />
              <Textarea
                id="diagnosis"
                label="Chẩn đoán"
                placeholder="Vd: Viêm họng cấp"
                className="col-span-2"
                rows={2}
              />
            </div>
          </Card>

          <Button
            className="w-full"
            onClick={() => navigate('/orders/PO-2026-0005')}
            disabled={!uploaded}
          >
            Gửi đơn cho dược sĩ duyệt
          </Button>
        </div>

        <Card hoverable={false} className="!min-h-0">
          <h3 className="text-h3 text-ink mb-4">Lưu ý về đơn thuốc kê đơn</h3>
          <p className="text-caption text-sage uppercase tracking-wider mb-3">BR01</p>
          <ul className="space-y-3 text-body text-ink-soft">
            <li className="flex gap-2">
              <span className="text-sage">✓</span>
              <span>Đơn phải có chữ ký bác sĩ và dấu cơ sở y tế.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-sage">✓</span>
              <span>Đơn còn thời hạn (thường trong vòng 5 ngày kể từ ngày kê).</span>
            </li>
            <li className="flex gap-2">
              <span className="text-sage">✓</span>
              <span>Ảnh rõ nét, đầy đủ thông tin thuốc và liều dùng.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-sage">✓</span>
              <span>Một đơn thuốc chỉ sử dụng cho một lần mua.</span>
            </li>
          </ul>

          <div className="mt-8 p-4 bg-mint rounded-card">
            <p className="text-caption text-ink">
              Đơn không hợp lệ sẽ bị dược sĩ từ chối kèm lý do. Bạn có thể tải lại đơn khác trong vòng 24 giờ.
            </p>
          </div>
        </Card>
      </div>
    </Section>
  );
}
