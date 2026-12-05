import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { AuthResult } from './auth.types';

export const postAuthZalo = (body: { appId: string; accessToken: string }) =>
  api.post<AuthResult>(ENDPOINTS.AUTH_ZALO, body);

/** Backend không giữ phiên tạm: gửi lại access token cùng mã số điện thoại của Zalo. */
export const postAuthPhone = (body: { appId: string; accessToken: string; code: string }) =>
  api.post<AuthResult>(ENDPOINTS.AUTH_PHONE, body);

export const postLogout = () => api.post(ENDPOINTS.LOGOUT);
