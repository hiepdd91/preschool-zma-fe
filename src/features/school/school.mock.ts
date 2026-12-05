import type { School } from './school.types';

export const schoolMock: School = {
  name: 'Trường Mầm non Hoa Sen',
  slogan: 'Mỗi ngày đến trường là một ngày vui',
  intro:
    'Trường Mầm non Hoa Sen nhận trẻ từ 18 tháng đến 6 tuổi. Lớp học tối đa 20 bé với 2 cô, bếp ăn tại trường, sân chơi ngoài trời và phòng năng khiếu.',
  address: '12 Nguyễn Văn Cừ, Long Biên, Hà Nội',
  hotline: '0243 875 1234',
  email: 'lienhe@mnhoasen.edu.vn',
  workingHours: 'Thứ 2 - Thứ 6, 7h00 - 17h30',
  logoUrl: null,
  programs: [
    {
      name: 'Nhà trẻ',
      ageRange: '18 - 36 tháng',
      description: 'Làm quen trường lớp, tự phục vụ, vận động.',
    },
    {
      name: 'Mầm',
      ageRange: '3 - 4 tuổi',
      description: 'Ngôn ngữ, âm nhạc, khám phá thế giới xung quanh.',
    },
    {
      name: 'Chồi',
      ageRange: '4 - 5 tuổi',
      description: 'Tư duy, kỹ năng sống, tiếng Anh làm quen.',
    },
    { name: 'Lá', ageRange: '5 - 6 tuổi', description: 'Chuẩn bị vào lớp 1: chữ cái, số, nề nếp.' },
  ],
};
