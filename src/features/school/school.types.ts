export interface Program {
  name: string;
  ageRange: string;
  description: string;
}

/** Thông tin công khai của trường, xem được khi chưa đăng nhập. Backend xác định trường theo App ID của Mini App. */
export interface School {
  name: string;
  slogan: string;
  intro: string;
  address: string;
  hotline: string;
  email: string;
  workingHours: string;
  logoUrl: string | null;
  programs: Program[];
}
