import React from 'react';
import { Icon } from 'zmp-ui';
import { callPhone } from '@/lib/zalo';
import type { School } from '@/features/school/school.types';

const Row: React.FC<{
  icon: React.ComponentProps<typeof Icon>['icon'];
  children: React.ReactNode;
  onClick?: () => void;
}> = ({ icon, children, onClick }) => (
  <div
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 ${onClick ? 'cursor-pointer' : ''}`}
  >
    <Icon icon={icon} size={20} className="text-meta shrink-0" />
    <div className="flex-1 text-body-md text-secondary">{children}</div>
  </div>
);

const SchoolContact: React.FC<{ school: School }> = ({ school }) => (
  <div className="bg-white rounded-xl overflow-hidden divide-y divide-divider">
    <Row icon="zi-location">{school.address}</Row>
    <Row icon="zi-call" onClick={() => callPhone(school.hotline)}>
      <div className="flex justify-between">
        <span>{school.hotline}</span>
        <span className="text-brand">Gọi</span>
      </div>
    </Row>
    <Row icon="zi-at">{school.email}</Row>
    <Row icon="zi-clock-1">{school.workingHours}</Row>
  </div>
);

export default SchoolContact;
