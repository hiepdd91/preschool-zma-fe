const WEEKDAYS = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

const pad = (n: number): string => String(n).padStart(2, '0');

export const toISODate = (d: Date): string =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const parseISODate = (s: string): Date => {
  const [y, m, d] = s.slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const today = (): Date => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const addDays = (d: Date, days: number): Date => {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + days);
  return copy;
};

export const isWeekend = (d: Date): boolean => d.getDay() === 0 || d.getDay() === 6;

export const formatDate = (s: string | Date): string => {
  const d = typeof s === 'string' ? parseISODate(s) : s;
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};

export const formatDayLabel = (s: string): string => {
  const d = parseISODate(s);
  const diff = Math.round((today().getTime() - d.getTime()) / 86400000);
  if (diff === 0) return 'Hôm nay';
  if (diff === 1) return 'Hôm qua';
  return `${WEEKDAYS[d.getDay()]}, ${formatDate(d)}`;
};

export const formatDateTime = (iso: string): string => {
  const d = new Date(iso);
  return `${pad(d.getHours())}:${pad(d.getMinutes())} ${formatDate(d)}`;
};

export const formatRange = (from: string, to: string): string =>
  from === to ? formatDate(from) : `${formatDate(from)} - ${formatDate(to)}`;

export const toMonthKey = (d: Date): string => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;

export const formatMonth = (key: string): string => {
  const [y, m] = key.split('-');
  return `Tháng ${Number(m)}/${y}`;
};
