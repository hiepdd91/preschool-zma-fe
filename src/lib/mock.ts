// Bật dữ liệu mẫu cho tới khi backend có API /api/app. Đặt VITE_USE_MOCK=false để gọi API thật.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

export const delay = <T>(value: T, ms = 250): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));
