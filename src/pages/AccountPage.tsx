import React from 'react';
import { Page, Icon } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import ChildAvatar from '@/components/ChildAvatar';
import LoginCard from '@/components/LoginCard';
import SchoolContact from '@/components/SchoolContact';
import SectionTitle from '@/components/SectionTitle';
import { formatDate } from '@/lib/date';
import { chatOnZalo } from '@/lib/zalo';
import { navigateHome } from '@/utils/navigation';
import { useSession } from '@/features/auth/session';
import { useSchool } from '@/features/school/school.query';
import { useMe } from '@/features/me/me.query';
import { useTeacherClasses } from '@/features/teacher/teacher.query';

const ROLE_LABELS = { guardian: 'Phụ huynh', teacher: 'Giáo viên' } as const;

const GuardianChildren: React.FC = () => {
  const { data: me } = useMe();
  if (!me) return null;
  return (
    <>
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
    </>
  );
};

const TeacherClasses: React.FC = () => {
  const { data: classes = [] } = useTeacherClasses();
  return (
    <>
      <SectionTitle title="Lớp phụ trách" />
      <div className="bg-white rounded-xl overflow-hidden divide-y divide-divider">
        {classes.map((c) => (
          <div key={c.id} className="flex items-center justify-between px-4 py-3">
            <span className="text-body-lg text-primary">{c.name}</span>
            <span className="text-body-md text-meta">{c.children.length} bé</span>
          </div>
        ))}
      </div>
    </>
  );
};

const AccountPage: React.FC = () => {
  const navigate = useNavigate();
  const { session, mode, logout, chooseRole } = useSession();
  const { data: school } = useSchool();

  return (
    <Page className="bg-surface">
      <div className="px-4 pt-4 pb-24 flex flex-col gap-3">
        {!session && <LoginCard />}

        {session && (
          <div className="bg-white rounded-xl p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-icon-bg text-brand flex items-center justify-center shrink-0">
              <Icon icon="zi-user-solid" size={28} />
            </div>
            <div className="flex flex-col flex-1">
              <span className="text-title-md font-medium text-primary">{session.user.name}</span>
              <span className="text-body-md text-meta">{session.user.phone}</span>
            </div>
            {session.activeRole && (
              <span className="px-2 py-0.5 rounded-full bg-icon-bg text-brand text-body-sm font-medium">
                {ROLE_LABELS[session.activeRole]}
              </span>
            )}
          </div>
        )}

        {mode === 'guardian' && <GuardianChildren />}
        {mode === 'teacher' && <TeacherClasses />}

        {school && (
          <>
            <SectionTitle title="Nhà trường" />
            <SchoolContact school={school} />
          </>
        )}

        {session && (
          <div className="bg-white rounded-xl overflow-hidden divide-y divide-divider">
            {session.roles.length > 1 && (
              <div
                onClick={() => {
                  chooseRole(session.activeRole === 'teacher' ? 'guardian' : 'teacher');
                  navigateHome(navigate);
                }}
                className="flex items-center gap-3 px-4 py-3 cursor-pointer"
              >
                <Icon icon="zi-switch-users" className="text-brand" />
                <span className="flex-1 text-body-lg text-primary">
                  Chuyển sang{' '}
                  {ROLE_LABELS[
                    session.activeRole === 'teacher' ? 'guardian' : 'teacher'
                  ].toLowerCase()}
                </span>
                <Icon icon="zi-chevron-right" size={16} className="text-muted" />
              </div>
            )}
            <div
              onClick={() => logout().then(() => navigateHome(navigate))}
              className="flex items-center gap-3 px-4 py-3 cursor-pointer"
            >
              <Icon icon="zi-leave" className="text-danger" />
              <span className="flex-1 text-body-lg text-danger">Đăng xuất</span>
            </div>
          </div>
        )}
        {mode === 'guardian' && (
          <p className="text-body-sm text-muted px-1 m-0">
            Thông tin của bé sai? Bố mẹ báo cô giáo chủ nhiệm để nhà trường cập nhật.
          </p>
        )}
      </div>
    </Page>
  );
};

export default AccountPage;
