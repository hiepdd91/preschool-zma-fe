import React from 'react';
import { Icon, Sheet } from 'zmp-ui';
import ChildAvatar from '@/components/ChildAvatar';
import { useSelectedChild } from '@/features/me/selected-child';

interface ChildSwitcherProps {
  /** compact: một dòng gọn đặt đầu các màn hình con; card: thẻ lớn ở trang chủ. */
  variant?: 'compact' | 'card';
}

const ChildSwitcher: React.FC<ChildSwitcherProps> = ({ variant = 'compact' }) => {
  const { child, children, setChildId } = useSelectedChild();
  const [open, setOpen] = React.useState(false);
  if (!child) return null;

  const canSwitch = children.length > 1;
  const isCard = variant === 'card';

  return (
    <div>
      <div
        onClick={() => canSwitch && setOpen(true)}
        className={`flex items-center gap-3 bg-white ${
          isCard ? 'rounded-xl p-4' : 'px-4 py-3'
        } ${canSwitch ? 'cursor-pointer' : ''}`}
      >
        <ChildAvatar child={child} size={isCard ? 48 : 36} />
        <div className="flex flex-col flex-1 min-w-0">
          <span
            className={`font-medium text-primary truncate ${isCard ? 'text-title-md' : 'text-body-lg'}`}
          >
            {child.name}
          </span>
          <span className="text-body-md text-meta truncate">
            {child.className} · {child.teachers.map((t) => t.name).join(', ')}
          </span>
        </div>
        {canSwitch && (
          <div className="flex items-center gap-1 text-brand text-body-md shrink-0">
            <span>Đổi bé</span>
            <Icon icon="zi-chevron-down" size={16} />
          </div>
        )}
      </div>

      <Sheet
        visible={open}
        onClose={() => setOpen(false)}
        autoHeight
        mask
        handler
        swipeToClose
        title="Chọn bé"
      >
        <div className="flex flex-col px-4 pb-6">
          {children.map((c) => (
            <div
              key={c.id}
              onClick={() => {
                setChildId(c.id);
                setOpen(false);
              }}
              className="flex items-center gap-3 py-3 border-b border-divider last:border-none cursor-pointer"
            >
              <ChildAvatar child={c} size={40} />
              <div className="flex flex-col flex-1">
                <span className="text-body-lg font-medium text-primary">{c.name}</span>
                <span className="text-body-md text-meta">{c.className}</span>
              </div>
              {c.id === child.id && <Icon icon="zi-check" className="text-brand" />}
            </div>
          ))}
        </div>
      </Sheet>
    </div>
  );
};

export default ChildSwitcher;
