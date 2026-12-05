import React from 'react';
import { Icon } from 'zmp-ui';

const SectionTitle: React.FC<{ title: string; actionLabel?: string; onAction?: () => void }> = ({
  title,
  actionLabel,
  onAction,
}) => (
  <div className="flex justify-between items-center px-1">
    <span className="text-title-md font-medium text-secondary">{title}</span>
    {actionLabel && (
      <div onClick={onAction} className="flex items-center gap-1 cursor-pointer">
        <span className="text-body-sm text-muted">{actionLabel}</span>
        <Icon icon="zi-chevron-right" size={13} style={{ color: '#999' }} />
      </div>
    )}
  </div>
);

export default SectionTitle;
