import type { Announcement } from './announcements.types';

const daysAgo = (days: number, hour: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, 15, 0, 0);
  return d.toISOString();
};

export const announcementsMock: Announcement[] = [
  {
    id: 5,
    title: 'Nghỉ học ngày 01/01/2027',
    excerpt: 'Nhà trường thông báo lịch nghỉ Tết Dương lịch, trẻ đi học lại vào thứ Hai.',
    content:
      'Kính gửi quý phụ huynh,\n\nNhà trường thông báo lịch nghỉ Tết Dương lịch 2027: trẻ nghỉ học ngày Thứ Sáu 01/01/2027 và đi học lại bình thường vào Thứ Hai 04/01/2027.\n\nKính chúc quý phụ huynh và các bé năm mới vui vẻ, mạnh khoẻ.\n\nBan giám hiệu',
    senderName: 'Ban giám hiệu',
    scopeLabel: 'Toàn trường',
    sentAt: daysAgo(0, 9),
    readAt: null,
    attachments: [],
  },
  {
    id: 4,
    title: 'Chuẩn bị đồ cho buổi dã ngoại thứ Sáu',
    excerpt: 'Phụ huynh chuẩn bị cho bé mũ, bình nước và một bộ quần áo dự phòng.',
    content:
      'Thứ Sáu tuần này lớp Mầm 2 đi dã ngoại tại Công viên Bách Thảo. Phụ huynh vui lòng chuẩn bị cho bé:\n\n- Mũ và bình nước có ghi tên\n- Một bộ quần áo dự phòng\n- Giày thể thao\n\nXe xuất phát lúc 8h00, các bé có mặt tại lớp trước 7h45.',
    senderName: 'Cô Lan',
    scopeLabel: 'Lớp Mầm 2',
    sentAt: daysAgo(1, 16),
    readAt: null,
    attachments: [
      {
        id: 1,
        name: 'so-do-cong-vien.jpg',
        kind: 'image',
        url: 'https://picsum.photos/id/1043/1200/800',
        thumbUrl: 'https://picsum.photos/id/1043/480/320',
      },
    ],
  },
  {
    id: 3,
    title: 'Lịch khám sức khoẻ định kỳ',
    excerpt: 'Trạm y tế phường khám sức khoẻ cho các bé vào sáng thứ Ba tuần sau.',
    content:
      'Sáng thứ Ba tuần sau, trạm y tế phường sẽ khám sức khoẻ định kỳ cho các bé. Phụ huynh cho bé ăn sáng đầy đủ và đến lớp đúng giờ. Kết quả khám sẽ được gửi về cho phụ huynh sau một tuần.',
    senderName: 'Ban giám hiệu',
    scopeLabel: 'Toàn trường',
    sentAt: daysAgo(4, 10),
    readAt: daysAgo(4, 20),
    attachments: [
      {
        id: 2,
        name: 'phieu-dong-y-kham.pdf',
        kind: 'file',
        url: 'https://example.com/phieu-dong-y-kham.pdf',
        thumbUrl: null,
      },
    ],
  },
  {
    id: 2,
    title: 'Bé An được bé ngoan của tuần',
    excerpt: 'Chúc mừng bé An đã tự giác cất đồ chơi và giúp đỡ các bạn trong tuần qua.',
    content:
      'Tuần qua bé An rất ngoan: tự giác cất đồ chơi, giúp các bạn xếp hàng và ăn hết suất. Cô tặng bé phiếu bé ngoan, mong gia đình khen ngợi để bé tiếp tục cố gắng nhé!',
    senderName: 'Cô Lan',
    scopeLabel: 'Bé Minh An',
    sentAt: daysAgo(7, 17),
    readAt: daysAgo(7, 19),
    attachments: [],
  },
  {
    id: 1,
    title: 'Thực đơn tháng 12',
    excerpt: 'Nhà trường gửi phụ huynh thực đơn bán trú tháng 12.',
    content:
      'Nhà trường gửi phụ huynh thực đơn bán trú tháng 12. Nếu bé dị ứng với món nào, phụ huynh vui lòng báo cô giáo chủ nhiệm.',
    senderName: 'Ban giám hiệu',
    scopeLabel: 'Toàn trường',
    sentAt: daysAgo(12, 8),
    readAt: daysAgo(11, 7),
    attachments: [],
  },
];
