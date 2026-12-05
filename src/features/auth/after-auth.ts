import type { NavigateFunction } from 'react-router-dom';
import { PATHS } from '@/constants/paths';
import { navigateForward, navigateHome } from '@/utils/navigation';
import type { AuthResult, Role } from './auth.types';

/** Điều hướng sau mỗi bước đăng nhập theo số vai trò backend trả về. */
export const routeAfterAuth = (
  navigate: NavigateFunction,
  result: AuthResult,
  applyAuth: (r: AuthResult) => Role | null
): void => {
  applyAuth(result);
  if (result.needsPhone) {
    navigateForward(navigate, PATHS.LOGIN_PHONE);
  } else if (result.roles.length === 0) {
    navigateForward(navigate, PATHS.LOGIN_NOT_FOUND);
  } else if (result.roles.length > 1) {
    navigateForward(navigate, PATHS.CHOOSE_ROLE);
  } else {
    navigateHome(navigate);
  }
};
