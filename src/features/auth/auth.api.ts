import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { AuthResult } from './auth.types';

export const postAuthZalo = (body: { accessToken: string; appId: string }) =>
  api.post<AuthResult>(ENDPOINTS.AUTH_ZALO, body);

export const postAuthPhone = (body: { phoneToken: string }) =>
  api.post<AuthResult>(ENDPOINTS.AUTH_PHONE, body);

export const postLogout = () => api.post(ENDPOINTS.LOGOUT);
