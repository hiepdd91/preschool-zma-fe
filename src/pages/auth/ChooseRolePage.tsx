import React from 'react';
import { Page, Icon } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import { navigateHome } from '@/utils/navigation';
import { useSession } from '@/features/auth/session';
import type { Role } from '@/features/auth/auth.types';

const OPTIONS: {
  role: Role;
  title: string;
  description: string;
  icon: 'zi-user-circle' | 'zi-group';
  color: string;
}[] = [
  {
    role: 'guardian',
    title: 'Phụ huynh',
    description: 'Xem thông báo, điểm danh, nhận xét, học phí và xin nghỉ cho con',
    icon: 'zi-user-circle',
    color: '#0068ff',
  },
  {
    role: 'teacher',
    title: 'Giáo viên',
    description: 'Điểm danh, nhận xét, duyệt đơn nghỉ và gửi thông báo cho lớp',
    icon: 'zi-group',
    color: '#12aa52',
  },
];

const ChooseRolePage: React.FC = () => {
  const navigate = useNavigate();
  const { session, chooseRole } = useSession();

  const choose = (role: Role): void => {
    chooseRole(role);
    navigateHome(navigate);
  };

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <div className="px-6 pt-16 pb-6 flex flex-col gap-2">
        <span className="text-body-md text-meta">Xin chào {session?.user.name}</span>
        <span className="text-title-lg font-semibold text-primary">
          Bạn muốn vào với vai trò nào?
        </span>
        <span className="text-body-md text-meta">
          Số điện thoại của bạn vừa là phụ huynh vừa là giáo viên của trường. Bạn đổi vai trò bất cứ
          lúc nào ở mục Tài khoản.
        </span>
      </div>
      <div className="px-4 flex flex-col gap-3">
        {OPTIONS.map((o) => (
          <div
            key={o.role}
            onClick={() => choose(o.role)}
            className={`bg-white rounded-xl p-4 flex items-center gap-4 cursor-pointer border-2 ${
              session?.activeRole === o.role ? 'border-brand' : 'border-transparent'
            }`}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${o.color}1a`, color: o.color }}
            >
              <Icon icon={o.icon} size={32} />
            </div>
            <div className="flex flex-col gap-1 flex-1">
              <span className="text-title-md font-semibold text-primary">{o.title}</span>
              <span className="text-body-md text-meta">{o.description}</span>
            </div>
            <Icon icon="zi-chevron-right" className="text-muted" />
          </div>
        ))}
      </div>
    </Page>
  );
};

export default ChooseRolePage;
