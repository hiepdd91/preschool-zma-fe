export const formatVND = (amount: number): string =>
  `${new Intl.NumberFormat('vi-VN').format(amount)}đ`;
