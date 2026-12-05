import React from 'react';
import { Page, Icon } from 'zmp-ui';
import ChildAvatar from '@/components/ChildAvatar';
import SchoolLogo from '@/components/SchoolLogo';
import SectionTitle from '@/components/SectionTitle';
import { formatDate } from '@/lib/date';
import { callPhone, chatOnZalo } from '@/lib/zalo';
import { useMe } from '@/features/me/me.query';

const AccountPage: React.FC = () => {
  const { data: me } = useMe();
  if (!me) return <Page className="bg-surface" />;

  return (
    <Page className="bg-surface">
      <div className="px-4 pt-4 pb-24 flex flex-col gap-3">
        <div className="bg-white rounded-xl p-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-icon-bg text-brand flex items-center justify-center">
            <Icon icon="zi-user-solid" size={28} />
          </div>
          <div className="flex flex-col">
            <span className="text-title-md font-medium text-primary">{me.guardian.name}</span>
            <span className="text-body-md text-meta">{me.guardian.phone}</span>
          </div>
        </div>

        <SectionTitle title="Các con" />
        {me.children.map((child) => (
          <div key={child.id} className="bg-white rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <ChildAvatar child={child} />
              <div className="flex flex-col flex-1">
                <span className="text-body-lg font-medium text-primary">{child.name}</span>
                <span className="text-body-md text-meta">
                  {child.className} · Sinh ngày {formatDate(child.birthday)} · {child.relation}
                </span>
              </div>
            </div>
            {child.teachers.map((t) => (
              <div
                key={t.phone}
                className="flex items-center justify-between bg-surface rounded-lg px-3 py-2"
              >
                <span className="text-body-md text-secondary">{t.name}</span>
                <button
                  onClick={() => chatOnZalo(t.phone)}
                  className="flex items-center gap-1 px-3 py-1 bg-brand border-none rounded-full text-body-sm font-medium text-white cursor-pointer"
                >
                  <Icon icon="zi-chat" size={16} />
                  Nhắn Zalo
                </button>
              </div>
            ))}
          </div>
        ))}

        <SectionTitle title="Nhà trường" />
        <div className="bg-white rounded-xl overflow-hidden">
          <div className="flex items-center gap-3 p-4">
            <SchoolLogo url={me.school.logoUrl} name={me.school.name} size={40} />
            <span className="text-body-lg font-medium text-primary">{me.school.name}</span>
          </div>
          <div className="h-px bg-divider ml-4" />
          <div className="flex items-center gap-3 p-4">
            <Icon icon="zi-location" className="text-meta shrink-0" />
            <span className="text-body-md text-secondary">{me.school.address}</span>
          </div>
          <div className="h-px bg-divider ml-4" />
          <div
            onClick={() => callPhone(me.school.hotline)}
            className="flex items-center gap-3 p-4 cursor-pointer"
          >
            <Icon icon="zi-call" className="text-meta shrink-0" />
            <span className="text-body-md text-secondary flex-1">{me.school.hotline}</span>
            <span className="text-body-md text-brand">Gọi</span>
          </div>
        </div>
        <p className="text-body-sm text-muted px-1 m-0">
          Thông tin của bé sai? Bố mẹ báo cô giáo chủ nhiệm để nhà trường cập nhật.
        </p>
      </div>
    </Page>
  );
};

export default AccountPage;
