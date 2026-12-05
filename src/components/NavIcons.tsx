import React from 'react';

interface NavIconProps {
  size?: number;
  active?: boolean;
}

const color = (active?: boolean): string => (active ? '#0064f0' : '#a9adb2');

export const HomeNavIcon: React.FC<NavIconProps> = ({ active, size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.8281 2.09856C12.0981 2.09856 11.4281 2.38856 10.9181 2.91856L2.78812 11.3786C1.94812 12.2586 2.05812 13.0086 2.19812 13.3286C2.28812 13.5486 2.62812 14.1686 3.58812 14.1686H4.77812V20.6786C4.77812 22.1586 5.83812 23.5486 7.34812 23.5486H8.71812H10.8181V22.0186V16.6586C10.8181 15.9186 10.6981 15.5086 11.4581 15.5086H12.8281H14.1881C14.9481 15.5086 14.8381 15.9186 14.8381 16.6586V22.0186V23.5486H16.9281H18.2981C19.8081 23.5486 20.8681 22.1586 20.8681 20.6786V14.1686H22.0581C23.0281 14.1686 23.3581 13.5486 23.4581 13.3286C23.5981 13.0086 23.6981 12.2586 22.8681 11.3786L14.7281 2.91856C14.2281 2.38856 13.5481 2.09856 12.8281 2.09856Z"
      fill={color(active)}
    />
  </svg>
);

export const BellNavIcon: React.FC<NavIconProps> = ({ active, size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2.5c-3.59 0-6.5 2.91-6.5 6.5v3.38c0 .53-.21 1.04-.59 1.41l-1.12 1.12c-.94.94-.27 2.56 1.06 2.56h14.3c1.33 0 2-1.62 1.06-2.56l-1.12-1.12a1.99 1.99 0 0 1-.59-1.41V9c0-3.59-2.91-6.5-6.5-6.5Z"
      fill={color(active)}
    />
    <path d="M9 19c.3 1.45 1.53 2.5 3 2.5s2.7-1.05 3-2.5H9Z" fill={color(active)} />
  </svg>
);

export const WalletNavIcon: React.FC<NavIconProps> = ({ active, size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.5 4A3.5 3.5 0 0 0 2 7.5v9A3.5 3.5 0 0 0 5.5 20h13a3.5 3.5 0 0 0 3.5-3.5V15h-4a3 3 0 1 1 0-6h4V7.5A3.5 3.5 0 0 0 18.5 4h-13ZM22 10.5h-4a1.5 1.5 0 0 0 0 3h4v-3Z"
      fill={color(active)}
    />
  </svg>
);

export const UserNavIcon: React.FC<NavIconProps> = ({ active, size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.0472 2.90002C10.7063 2.90002 9.72412 3.46623 9.09766 4.33716C8.48999 5.18198 8.24724 6.26753 8.24724 7.30002C8.24724 8.79435 8.62078 9.99351 9.3086 10.8309C10.0055 11.6793 10.9805 12.1 12.0472 12.1C13.1139 12.1 14.089 11.6793 14.7858 10.8309C15.4737 9.99351 15.8472 8.79435 15.8472 7.30002C15.8472 6.26753 15.6045 5.18198 14.9968 4.33716C14.3704 3.46623 13.3882 2.90002 12.0472 2.90002ZM12.0472 13.4C9.53711 13.4 7.6438 14.0815 6.31598 15.1742C5.00324 16.2545 4.28784 17.65 4.06034 19.1171C3.76271 20.131 4.60477 21.0521 5.54674 21.0521H18.6467C19.5887 21.0521 20.4308 20.131 20.1331 19.1171C19.9056 17.65 19.1902 16.2545 17.8775 15.1742C16.5497 14.0815 14.6573 13.4 12.0472 13.4Z"
      fill={color(active)}
    />
  </svg>
);

export const CheckNavIcon: React.FC<NavIconProps> = ({ active, size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8 2.25a.75.75 0 0 1 .75.75v1h6.5V3a.75.75 0 0 1 1.5 0v1h.75A3.5 3.5 0 0 1 21 7.5v10a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 17.5v-10A3.5 3.5 0 0 1 6.5 4h.75V3A.75.75 0 0 1 8 2.25Zm8.03 8.78a.75.75 0 0 0-1.06-1.06l-4.22 4.22-1.72-1.72a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.06 0l4.75-4.75Z"
      fill={color(active)}
    />
  </svg>
);
