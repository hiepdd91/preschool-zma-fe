export type Role = 'guardian' | 'teacher';

export interface AuthUser {
  name: string;
  phone: string | null;
}

/**
 * Kết quả của /auth/zalo và /auth/phone. Backend khớp số điện thoại Zalo với danh sách phụ huynh
 * và giáo viên của trường: roles rỗng sau khi đã có số nghĩa là số đó chưa có trong danh sách.
 */
export interface AuthResult {
  /** null khi cần số điện thoại, hoặc số đã chia sẻ chưa có trong danh sách của trường. */
  token: string | null;
  needsPhone: boolean;
  roles: Role[];
  user: AuthUser | null;
}

export interface Session {
  token: string;
  roles: Role[];
  user: AuthUser;
  /** Vai trò đang dùng; null khi tài khoản có cả hai vai trò mà chưa chọn. */
  activeRole: Role | null;
}

export type MockScenario = 'guardian' | 'teacher' | 'both' | 'unknown';
