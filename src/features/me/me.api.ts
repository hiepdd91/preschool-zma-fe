import api from '@/lib/api';
import { ENDPOINTS } from '@/constants/endpoints';
import type { Me } from './me.types';

export const fetchMe = () => api.get<Me>(ENDPOINTS.ME);
