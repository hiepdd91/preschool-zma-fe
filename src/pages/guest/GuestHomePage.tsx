import React from 'react';
import { Page } from 'zmp-ui';
import { showOAWidget } from 'zmp-sdk';
import LoginCard from '@/components/LoginCard';
import SchoolContact from '@/components/SchoolContact';
import SectionTitle from '@/components/SectionTitle';
import Loading from '@/components/Loading';
import { useSchool } from '@/features/school/school.query';

const PROGRAM_COLORS = ['#f97316', '#12aa52', '#0068ff', '#8b5cf6'];

const GuestHomePage: React.FC = () => {
  const { data: school, isLoading } = useSchool();

  React.useEffect(() => {
    showOAWidget({
      id: 'oaWidgetGuest',
      guidingText: 'Quan tâm OA để nhận tin tức của nhà trường',
      color: '#0068FF',
      paddingTop: '12px',
      paddingBottom: '12px',
      paddingLeft: '16px',
      paddingRight: '16px',
      fontFamily: 'Roboto',
      fontSize: '15px',
      lineHeight: '20px',
    }).catch(() => {});
  }, []);

  if (isLoading || !school) return <Loading />;

  return (
    <Page className="bg-surface">
      <div className="px-4 pt-3 pb-24 flex flex-col gap-3">
        <div className="rounded-xl p-5 bg-linear-to-br from-brand to-[#38bdf8] text-white flex flex-col gap-2">
          <span className="text-title-lg font-semibold">{school.name}</span>
          <span className="text-body-md opacity-90">{school.slogan}</span>
        </div>
        <LoginCard />

        <SectionTitle title="Giới thiệu" />
        <div className="bg-white rounded-xl p-4 text-body-md text-secondary leading-5">
          {school.intro}
        </div>

        <SectionTitle title="Các khối lớp" />
        <div className="grid grid-cols-2 gap-3">
          {school.programs.map((p, i) => (
            <div key={p.name} className="bg-white rounded-xl p-4 flex flex-col gap-1">
              <span
                className="text-title-md font-semibold"
                style={{ color: PROGRAM_COLORS[i % PROGRAM_COLORS.length] }}
              >
                {p.name}
              </span>
              <span className="text-body-sm text-meta">{p.ageRange}</span>
              <span className="text-body-sm text-secondary">{p.description}</span>
            </div>
          ))}
        </div>

        <div id="oaWidgetGuest" />

        <SectionTitle title="Liên hệ" />
        <SchoolContact school={school} />
      </div>
    </Page>
  );
};

export default GuestHomePage;
