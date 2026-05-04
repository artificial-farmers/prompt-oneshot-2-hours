import type { RoleId } from './users';

export type NotificationTone = 'pending' | 'warning' | 'info' | 'success';

export type Notification = {
  id: string;
  tone: NotificationTone;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  role: RoleId;
};

export const notifications: Notification[] = [
  {
    id: 'N001',
    tone: 'pending',
    title: 'Đơn hàng mới',
    message: 'PO-2026-0008 — Trần Minh Hoàng',
    timestamp: '2026-05-04T11:30:00',
    read: false,
    role: 'PHARMACIST',
  },
  {
    id: 'N002',
    tone: 'warning',
    title: 'Tồn kho thấp',
    message: 'Amoxicillin 500mg còn 8 hộp (BR03)',
    timestamp: '2026-05-04T10:00:00',
    read: false,
    role: 'PHARMACIST',
  },
  {
    id: 'N003',
    tone: 'pending',
    title: 'Đơn kê đơn cần duyệt',
    message: 'RX-002 từ Phạm Quốc Huy',
    timestamp: '2026-05-04T08:21:00',
    read: true,
    role: 'PHARMACIST',
  },
  {
    id: 'N004',
    tone: 'warning',
    title: 'Thuốc sắp hết hạn',
    message: 'Cefuroxime 500mg hết hạn 25/05/2026 (BR04)',
    timestamp: '2026-05-04T00:00:00',
    read: false,
    role: 'MANAGER',
  },
  {
    id: 'N005',
    tone: 'info',
    title: 'Báo cáo doanh thu',
    message: 'Doanh thu hôm nay đạt 12.450.000 ₫',
    timestamp: '2026-05-04T18:00:00',
    read: false,
    role: 'MANAGER',
  },
  {
    id: 'N006',
    tone: 'success',
    title: 'Đơn đã giao thành công',
    message: 'PO-2026-0004 đã giao tới Trần Minh Hoàng',
    timestamp: '2026-04-28T15:45:00',
    read: true,
    role: 'PHARMACIST',
  },
  {
    id: 'N007',
    tone: 'info',
    title: 'Tài khoản mới đăng ký',
    message: '3 khách hàng mới trong tuần qua',
    timestamp: '2026-05-04T07:00:00',
    read: false,
    role: 'ADMIN',
  },
];
