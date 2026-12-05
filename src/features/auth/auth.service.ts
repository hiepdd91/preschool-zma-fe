import { getAccessToken, getAppInfo, getPhoneNumber } from 'zmp-sdk';
import { USE_MOCK, delay } from '@/lib/mock';
import { postAuthPhone, postAuthZalo, postLogout } from './auth.api';
import { authPhoneMock, authZaloMock } from './auth.mock';
import type { AuthResult } from './auth.types';

export const loginWithZalo = async (): Promise<AuthResult> => {
  if (USE_MOCK) return delay(authZaloMock(), 500);
  const [accessToken, { appId = '' }] = await Promise.all([getAccessToken(), getAppInfo()]);
  const { data } = await postAuthZalo({ accessToken, appId });
  return data;
};

/** Zalo hỏi phụ huynh có đồng ý chia sẻ số điện thoại không; token chỉ dùng được một lần trong 2 phút. */
export const sharePhoneNumber = async (): Promise<AuthResult> => {
  if (USE_MOCK) return delay(authPhoneMock(), 500);
  const { token } = await getPhoneNumber();
  if (!token) throw new Error('Không lấy được số điện thoại');
  const { data } = await postAuthPhone({ phoneToken: token });
  return data;
};

export const logout = async (): Promise<void> => {
  if (USE_MOCK) return;
  await postLogout().catch(() => {});
};
