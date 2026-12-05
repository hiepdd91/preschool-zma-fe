import { getAppInfo } from 'zmp-sdk';
import { USE_MOCK, delay } from '@/lib/mock';
import { fetchSchool } from './school.api';
import { schoolMock } from './school.mock';
import type { School } from './school.types';

export const getSchool = async (): Promise<School> => {
  if (USE_MOCK) return delay(schoolMock);
  const { appId = '' } = await getAppInfo();
  const { data } = await fetchSchool(appId);
  return {
    ...data,
    slogan: data.slogan ?? '',
    intro: data.intro ?? '',
    address: data.address ?? '',
    hotline: data.hotline ?? '',
    email: data.email ?? '',
    workingHours: data.workingHours ?? '',
  };
};
