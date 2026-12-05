import type { Me } from './me.types';

export const meMock: Me = {
  guardian: { id: 1, name: 'Nguyễn Thu Hà', phone: '0912345678' },
  school: {
    name: 'Trường Mầm non Hoa Sen',
    address: '12 Nguyễn Văn Cừ, Long Biên, Hà Nội',
    hotline: '0243 875 1234',
    logoUrl: null,
  },
  children: [
    {
      id: 1,
      name: 'Trần Minh An',
      birthday: '2021-03-14',
      gender: 'male',
      relation: 'Mẹ',
      className: 'Lớp Mầm 2',
      teachers: [
        { name: 'Cô Lan', phone: '0987654321' },
        { name: 'Cô Hương', phone: '0978123456' },
      ],
    },
    {
      id: 2,
      name: 'Trần Bảo Ngọc',
      birthday: '2023-08-02',
      gender: 'female',
      relation: 'Mẹ',
      className: 'Lớp Nhà trẻ 1',
      teachers: [{ name: 'Cô Mai', phone: '0965432198' }],
    },
  ],
};
