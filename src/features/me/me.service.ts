import { USE_MOCK_PARENT, delay } from '@/lib/mock';
import { fetchMe } from './me.api';
import { meMock } from './me.mock';
import type { Me } from './me.types';

export const getMe = async (): Promise<Me> => {
  if (USE_MOCK_PARENT) return delay(meMock);
  const { data } = await fetchMe();
  return data;
};
