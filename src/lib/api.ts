import axios, { AxiosError } from 'axios';
import { camelizeKeys, snakeizeKeys } from './case';

let token: string | null = null;

export const setApiToken = (value: string | null): void => {
  token = value;
};

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL ?? ''}/api/app`,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  if (token) config.headers.Authorization = `Bearer ${token}`;
  if (config.data) config.data = snakeizeKeys(config.data);
  return config;
});

api.interceptors.response.use((response) => {
  response.data = camelizeKeys(response.data);
  return response;
});

/** Lấy câu thông báo tiếng Việt backend trả về (403, 409, 422...) để hiện cho người dùng. */
export const apiErrorMessage = (error: unknown, fallback: string): string => {
  const data = (error as AxiosError<{ message?: unknown; errors?: Record<string, string[]> }>)
    ?.response?.data;
  if (typeof data?.message === 'string' && data.message) return data.message;
  const first = data?.errors && Object.values(data.errors)[0]?.[0];
  return first || fallback;
};

export default api;
