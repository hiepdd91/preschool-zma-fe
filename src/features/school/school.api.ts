import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { School } from './school.types';

export const fetchSchool = () => api.get<School>(ENDPOINTS.SCHOOL);
