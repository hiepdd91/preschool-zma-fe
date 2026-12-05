import type { AuthResult, MockScenario, Role } from './auth.types';

// Khi chạy dữ liệu mẫu, màn đăng nhập cho chọn tình huống để xem đủ các nhánh.
let scenario: MockScenario = 'guardian';
export const setMockScenario = (s: MockScenario): void => {
  scenario = s;
};

const ROLES: Record<MockScenario, Role[]> = {
  guardian: ['guardian'],
  teacher: ['teacher'],
  both: ['guardian', 'teacher'],
  unknown: [],
};

const NAMES: Record<MockScenario, string> = {
  guardian: 'Nguyễn Thu Hà',
  teacher: 'Lê Thị Lan',
  both: 'Lê Thị Lan',
  unknown: 'Phạm Văn Minh',
};

export const authZaloMock = (): AuthResult => ({
  token: 'mock-token',
  needsPhone: true,
  roles: [],
  user: { name: NAMES[scenario], phone: null },
});

export const authPhoneMock = (): AuthResult => ({
  token: 'mock-token',
  needsPhone: false,
  roles: ROLES[scenario],
  user: { name: NAMES[scenario], phone: scenario === 'guardian' ? '0912345678' : '0987654321' },
});
