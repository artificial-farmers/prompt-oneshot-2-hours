export type ConsultationMessage = {
  from: 'customer' | 'pharmacist';
  text: string;
  timestamp: string;
};

export type ConsultationStatus = 'Đang tư vấn' | 'Đã hoàn thành' | 'Chờ phản hồi' | 'Mới tạo';

export type Consultation = {
  id: string;
  customerId: string;
  customerName: string;
  pharmacistId?: string;
  pharmacistName?: string;
  status: ConsultationStatus;
  startedAt: string;
  messages: ConsultationMessage[];
};

export const consultations: Consultation[] = [
  {
    id: 'CS-001',
    customerId: 'C001',
    customerName: 'Trần Minh Hoàng',
    pharmacistId: 'S001',
    pharmacistName: 'Lê Văn Bình',
    status: 'Đang tư vấn',
    startedAt: '2026-05-04T10:00:00',
    messages: [
      {
        from: 'customer',
        text: 'Chào dược sĩ, tôi bị đau đầu nhẹ kéo dài 2 ngày, nên uống thuốc gì ạ?',
        timestamp: '2026-05-04T10:00:00',
      },
      {
        from: 'pharmacist',
        text: 'Chào anh Hoàng. Anh có triệu chứng kèm theo như sốt, buồn nôn không ạ?',
        timestamp: '2026-05-04T10:01:30',
      },
      {
        from: 'customer',
        text: 'Không sốt, chỉ đau âm ỉ thôi ạ.',
        timestamp: '2026-05-04T10:02:00',
      },
      {
        from: 'pharmacist',
        text: 'Anh có thể dùng Paracetamol 500mg, mỗi 4-6 giờ. Nếu sau 2 ngày không đỡ, anh nên đi khám bác sĩ ạ.',
        timestamp: '2026-05-04T10:03:15',
      },
    ],
  },
  {
    id: 'CS-002',
    customerId: 'C002',
    customerName: 'Nguyễn Thị Lan',
    pharmacistId: 'S002',
    pharmacistName: 'Trần Thị Hoa',
    status: 'Đã hoàn thành',
    startedAt: '2026-05-03T15:30:00',
    messages: [
      {
        from: 'customer',
        text: 'Em đang cho con bú, có dùng được Loratadine không ạ?',
        timestamp: '2026-05-03T15:30:00',
      },
      {
        from: 'pharmacist',
        text: 'Loratadine ít bài tiết qua sữa nên có thể dùng nhưng nên hỏi ý kiến bác sĩ trước khi dùng dài ngày chị nhé.',
        timestamp: '2026-05-03T15:32:00',
      },
      {
        from: 'customer',
        text: 'Cảm ơn dược sĩ ạ.',
        timestamp: '2026-05-03T15:33:00',
      },
    ],
  },
  {
    id: 'CS-003',
    customerId: 'C003',
    customerName: 'Phạm Quốc Huy',
    status: 'Chờ phản hồi',
    startedAt: '2026-05-04T11:15:00',
    messages: [
      {
        from: 'customer',
        text: 'Cho mình hỏi Vitamin D3 K2 nên uống vào sáng hay tối ạ?',
        timestamp: '2026-05-04T11:15:00',
      },
    ],
  },
  {
    id: 'CS-004',
    customerId: 'C001',
    customerName: 'Trần Minh Hoàng',
    status: 'Mới tạo',
    startedAt: '2026-05-04T11:45:00',
    messages: [],
  },
];
