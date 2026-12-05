import React from 'react';

interface SchoolLogoProps {
  url?: string | null;
  name?: string;
  size?: number;
}

// Trường chưa tải logo lên thì hiện chữ cái đầu của tên riêng (bỏ chữ "Trường Mầm non").
const initial = (name?: string): string =>
  (name ?? '')
    .replace(/^trường\s+mầm\s+non\s+/i, '')
    .trim()
    .charAt(0)
    .toUpperCase();

const SchoolLogo: React.FC<SchoolLogoProps> = ({ url, name, size = 28 }) =>
  url ? (
    <img
      src={url}
      alt=""
      className="rounded-full object-cover shrink-0"
      style={{ width: size, height: size }}
    />
  ) : (
    <div
      className="rounded-full bg-brand text-white font-semibold flex items-center justify-center shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.5 }}
    >
      {initial(name)}
    </div>
  );

export default SchoolLogo;
