import { NavigateFunction } from 'react-router-dom';

// Module-level direction store — allows navigate(-1) to carry direction without state
let _direction: 'forward' | 'backward' = 'forward';
export const getNavigationDirection = (): 'forward' | 'backward' => _direction;

export function navigateForward(
  navigate: NavigateFunction,
  path: string,
  state?: Record<string, unknown>
): void {
  _direction = 'forward';
  navigate(path, state ? { state } : undefined);
}

export function navigateBack(navigate: NavigateFunction): void {
  _direction = 'backward';
  navigate(-1);
}

/** Chuyển tab: trượt theo thứ tự tab, thay thế lịch sử để nút quay lại không đi qua các tab. */
export function navigateTab(
  navigate: NavigateFunction,
  path: string,
  direction: 'forward' | 'backward' = 'forward'
): void {
  _direction = direction;
  navigate(path, { replace: true });
}

/** Về trang chủ sau đăng nhập, đăng xuất hoặc đổi vai trò: xoá lịch sử để không quay lại màn cũ. */
export function navigateHome(navigate: NavigateFunction): void {
  _direction = 'backward';
  navigate('/', { replace: true });
}
