import React from 'react';
import { Icon } from 'zmp-ui';

export interface Shortcut {
  key: string;
  label: string;
  icon: React.ComponentProps<typeof Icon>['icon'];
  color: string;
  badge?: number;
  onClick: () => void;
}

const ShortcutGrid: React.FC<{ items: Shortcut[]; columns?: 3 | 4 }> = ({ items, columns = 3 }) => (
  <div
    className={`bg-white rounded-xl py-4 px-2 grid gap-y-4 ${columns === 4 ? 'grid-cols-4' : 'grid-cols-3'}`}
  >
    {items.map((item) => (
      <div
        key={item.key}
        onClick={item.onClick}
        className="flex flex-col items-center gap-2 cursor-pointer"
      >
        <div
          className="relative w-13 h-13 rounded-2xl flex items-center justify-center"
          style={{ backgroundColor: `${item.color}1a`, color: item.color }}
        >
          <Icon icon={item.icon} size={28} />
          {!!item.badge && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-danger text-white text-caption font-semibold flex items-center justify-center">
              {item.badge}
            </span>
          )}
        </div>
        <span className="text-body-sm text-secondary text-center">{item.label}</span>
      </div>
    ))}
  </div>
);

export default ShortcutGrid;
