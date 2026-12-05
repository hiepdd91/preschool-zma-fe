import React from 'react';
import { Icon } from 'zmp-ui';
import { addDays, formatDayLabel, toISODate, today } from '@/lib/date';

/** Chọn ngày bằng nút lùi/tiến; không cho chọn ngày tương lai. */
const DateStepper: React.FC<{ value: Date; onChange: (d: Date) => void }> = ({
  value,
  onChange,
}) => {
  const isToday = toISODate(value) === toISODate(today());
  return (
    <div className="flex items-center justify-between bg-white px-2 py-1 border-t border-divider">
      <div
        onClick={() => onChange(addDays(value, -1))}
        className="w-10 h-10 flex items-center justify-center cursor-pointer"
      >
        <Icon icon="zi-chevron-left" />
      </div>
      <span className="text-body-lg font-medium text-primary">
        {formatDayLabel(toISODate(value))}
      </span>
      <div
        onClick={() => !isToday && onChange(addDays(value, 1))}
        className={`w-10 h-10 flex items-center justify-center ${isToday ? 'opacity-30' : 'cursor-pointer'}`}
      >
        <Icon icon="zi-chevron-right" />
      </div>
    </div>
  );
};

export default DateStepper;
