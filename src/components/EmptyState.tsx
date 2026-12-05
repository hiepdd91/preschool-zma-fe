import React from 'react';
import { Icon } from 'zmp-ui';

interface EmptyStateProps {
  icon: React.ComponentProps<typeof Icon>['icon'];
  title: string;
  description?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center text-center gap-2 py-12 px-6">
    <div className="w-14 h-14 rounded-full bg-icon-bg flex items-center justify-center text-brand">
      <Icon icon={icon} size={28} />
    </div>
    <span className="text-body-lg font-medium text-primary">{title}</span>
    {description && <span className="text-body-md text-meta">{description}</span>}
  </div>
);

export default EmptyState;
