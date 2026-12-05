import React from 'react';

const TONES = {
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/15 text-[#b8740a]',
  danger: 'bg-danger/10 text-danger',
  neutral: 'bg-surface text-meta',
} as const;

export type BadgeTone = keyof typeof TONES;

const StatusBadge: React.FC<{ tone: BadgeTone; children: React.ReactNode }> = ({
  tone,
  children,
}) => (
  <span
    className={`inline-flex items-center px-2 py-0.5 rounded-full text-body-sm font-medium shrink-0 ${TONES[tone]}`}
  >
    {children}
  </span>
);

export default StatusBadge;
