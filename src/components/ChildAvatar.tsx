import React from 'react';
import type { Child } from '@/features/me/me.types';

const lastName = (name: string): string => name.trim().split(/\s+/).pop() ?? '';

const ChildAvatar: React.FC<{ child: Child; size?: number }> = ({ child, size = 44 }) => (
  <div
    className={`rounded-full flex items-center justify-center shrink-0 font-semibold text-white ${
      child.gender === 'female' ? 'bg-[#f472b6]' : 'bg-[#38bdf8]'
    }`}
    style={{ width: size, height: size, fontSize: size * 0.4 }}
  >
    {lastName(child.name).charAt(0)}
  </div>
);

export default ChildAvatar;
