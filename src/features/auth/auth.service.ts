import { getAccessToken, getAppInfo, getPhoneNumber } from 'zmp-sdk';
import { USE_MOCK, delay } from '@/lib/mock';
import { postAuthPhone, postAuthZalo, postLogout } from './auth.api';
import { authPhoneMock, authZaloMock } from './auth.mock';
import type { AuthResult } from './auth.types';

export const loginWithZalo = async (): Promise<AuthResult> => {
  if (USE_MOCK) return delay(authZaloMock(), 500);
  const { data } = await postAuthZalo(await zaloCredentials());
  return data;
};

const zaloCredentials = async (): Promise<{ appId: string; accessToken: string }> => {
  const [accessToken, { appId = '' }] = await Promise.all([getAccessToken(), getAppInfo()]);
  return { appId, accessToken };
};

/** Zalo hỏi phụ huynh có đồng ý chia sẻ số điện thoại không; mã trả về chỉ dùng được một lần trong 2 phút. */
export const sharePhoneNumber = async (): Promise<AuthResult> => {
  if (USE_MOCK) return delay(authPhoneMock(), 500);
  const { token } = await getPhoneNumber();
  if (!token) throw new Error('Không lấy được số điện thoại');
  const { data } = await postAuthPhone({ ...(await zaloCredentials()), code: token });
  return data;
};

export const logout = async (): Promise<void> => {
  if (USE_MOCK) return;
  await postLogout().catch(() => {});
};
