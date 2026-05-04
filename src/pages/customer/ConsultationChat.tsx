import { useState } from 'react';
import { Plus, Send } from 'lucide-react';
import { Button, Card, Pill, Section } from '../../components/primitives';
import { consultations } from '../../data';
import { formatVNDateTime, timeAgo } from '../../lib/format';

export default function ConsultationChat() {
  const [activeId, setActiveId] = useState(consultations[0].id);
  const active = consultations.find((c) => c.id === activeId) ?? consultations[0];

  return (
    <Section>
      <h2 className="font-serif text-h2 text-ink mb-3">
        Tư vấn <i className="text-sage">dược sĩ.</i>
      </h2>
      <p className="text-lead text-ink-soft mb-10">
        Đặt câu hỏi về thuốc, triệu chứng — dược sĩ trả lời trong vòng 5 phút giờ hành chính.
      </p>

      <div className="grid grid-cols-[3fr_7fr] gap-6 h-[600px]">
        {/* Sidebar — list */}
        <div className="border border-line rounded-card bg-surface flex flex-col overflow-hidden">
          <div className="p-4 border-b border-line">
            <Button className="w-full text-sm">
              <Plus size={14} /> Tư vấn mới
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto">
            {consultations.map((c) => {
              const lastMsg = c.messages[c.messages.length - 1];
              return (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setActiveId(c.id)}
                  className={`w-full text-left p-4 border-b border-line hover:bg-mint/40 transition-colors ${
                    c.id === activeId ? 'bg-mint' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-sage text-bg flex items-center justify-center text-sm font-medium">
                      {(c.pharmacistName ?? '?').split(' ').slice(-1)[0].charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-body text-ink truncate">
                        {c.pharmacistName ?? 'Chờ phân công'}
                      </p>
                      <p className="text-caption text-ink-soft truncate">
                        {lastMsg?.text ?? 'Chưa có tin nhắn'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Pill
                      tone={c.status === 'Đã hoàn thành' ? 'neutral' : 'default'}
                      className="text-caption !px-3 !py-1"
                    >
                      {c.status}
                    </Pill>
                    {lastMsg && (
                      <span className="text-caption text-ink-soft">
                        {timeAgo(lastMsg.timestamp)}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chat panel */}
        <Card hoverable={false} className="!p-0 overflow-hidden flex flex-col !min-h-0">
          <div className="border-b border-line p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-sage text-bg flex items-center justify-center font-medium">
              {(active.pharmacistName ?? '?').charAt(0)}
            </div>
            <div className="flex-1">
              <p className="text-body text-ink">
                {active.pharmacistName ?? 'Đang chờ phân công dược sĩ'}
              </p>
              <p className="text-caption text-ink-soft">Tư vấn về thuốc và triệu chứng</p>
            </div>
            {active.status === 'Đang tư vấn' && (
              <Pill pulse>Đang trực tuyến</Pill>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-bg">
            {active.messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <p className="text-h3 text-ink mb-2">Bắt đầu cuộc tư vấn</p>
                <p className="text-body text-ink-soft max-w-sm">
                  Mô tả triệu chứng càng chi tiết, dược sĩ tư vấn càng chính xác.
                </p>
              </div>
            ) : (
              active.messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.from === 'customer' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] px-4 py-3 rounded-card ${
                      m.from === 'customer'
                        ? 'bg-mint text-ink rounded-br-sm'
                        : 'bg-surface border border-line text-ink rounded-bl-sm'
                    }`}
                  >
                    <p className="text-body">{m.text}</p>
                    <p className="text-caption text-ink-soft mt-1">
                      {formatVNDateTime(m.timestamp)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-line p-4 bg-surface">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-end gap-3"
            >
              <textarea
                rows={2}
                placeholder="Mô tả triệu chứng của bạn..."
                className="flex-1 px-4 py-3 bg-bg border border-line rounded-card text-body text-ink placeholder:text-ink-soft focus:border-sage outline-none resize-none"
              />
              <Button type="submit" className="!p-3">
                <Send size={16} />
              </Button>
            </form>
            <p className="text-caption text-ink-soft mt-3">
              Tư vấn online không thay thế khám bác sĩ. Trường hợp khẩn cấp gọi 115.
            </p>
          </div>
        </Card>
      </div>
    </Section>
  );
}
