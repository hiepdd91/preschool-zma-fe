// Đăng nhập, thông tin trường và phần giáo viên gọi backend thật. Đặt VITE_USE_MOCK=true để chạy dữ liệu mẫu.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

// Backend chưa có API phụ huynh (xin nghỉ, điểm danh, nhận xét, thông báo, học phí), nên phần này
// vẫn dùng dữ liệu mẫu. Đặt VITE_MOCK_PARENT=false khi backend có đủ API.
export const USE_MOCK_PARENT = USE_MOCK || import.meta.env.VITE_MOCK_PARENT !== 'false';

export const delay = <T>(value: T, ms = 250): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));
