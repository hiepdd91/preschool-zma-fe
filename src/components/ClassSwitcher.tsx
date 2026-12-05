import React from 'react';
import { Icon, Sheet } from 'zmp-ui';
import { useSelectedClass } from '@/features/teacher/selected-class';

const ClassSwitcher: React.FC = () => {
  const { cls, classes, setClassId } = useSelectedClass();
  const [open, setOpen] = React.useState(false);
  if (!cls) return null;
  const canSwitch = classes.length > 1;

  return (
    <div>
      <div
        onClick={() => canSwitch && setOpen(true)}
        className={`flex items-center gap-3 bg-white px-4 py-3 ${canSwitch ? 'cursor-pointer' : ''}`}
      >
        <div className="w-9 h-9 rounded-full bg-success/10 text-success flex items-center justify-center shrink-0">
          <Icon icon="zi-group" size={20} />
        </div>
        <div className="flex flex-col flex-1">
          <span className="text-body-lg font-medium text-primary">{cls.name}</span>
          <span className="text-body-md text-meta">{cls.children.length} bé</span>
        </div>
        {canSwitch && (
          <div className="flex items-center gap-1 text-brand text-body-md">
            <span>Đổi lớp</span>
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
        title="Chọn lớp"
      >
        <div className="flex flex-col px-4 pb-6">
          {classes.map((c) => (
            <div
              key={c.id}
              onClick={() => {
                setClassId(c.id);
                setOpen(false);
              }}
              className="flex items-center justify-between py-3 border-b border-divider last:border-none cursor-pointer"
            >
              <span className="text-body-lg text-primary">{c.name}</span>
              {c.id === cls.id && <Icon icon="zi-check" className="text-brand" />}
            </div>
          ))}
        </div>
      </Sheet>
    </div>
  );
};

export default ClassSwitcher;
