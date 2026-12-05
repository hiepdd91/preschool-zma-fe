import React from 'react';
import { Page, Icon, useSnackbar } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import SchoolLogo from '@/components/SchoolLogo';
import { USE_MOCK } from '@/lib/mock';
import { apiErrorMessage } from '@/lib/api';
import { useSchool } from '@/features/school/school.query';
import { useSession } from '@/features/auth/session';
import { loginWithZalo } from '@/features/auth/auth.service';
import { setMockScenario } from '@/features/auth/auth.mock';
import { routeAfterAuth } from '@/features/auth/after-auth';
import type { MockScenario } from '@/features/auth/auth.types';

const SCENARIOS: { key: MockScenario; label: string }[] = [
  { key: 'guardian', label: 'Phụ huynh' },
  { key: 'teacher', label: 'Giáo viên' },
  { key: 'both', label: 'Cả hai' },
  { key: 'unknown', label: 'Không có trong danh sách' },
];

const BENEFITS = [
  'Phụ huynh: xem thông báo, điểm danh, nhận xét, học phí và xin nghỉ cho bé',
  'Giáo viên: điểm danh, nhận xét, duyệt đơn nghỉ và gửi thông báo cho lớp',
];

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { openSnackbar } = useSnackbar();
  const { data: school } = useSchool();
  const { applyAuth } = useSession();
  const [loading, setLoading] = React.useState(false);
  const [scenario, setScenario] = React.useState<MockScenario>('guardian');

  const login = async (): Promise<void> => {
    setLoading(true);
    try {
      setMockScenario(scenario);
      routeAfterAuth(navigate, await loginWithZalo(), applyAuth);
    } catch (error) {
      openSnackbar({
        text: apiErrorMessage(error, 'Chưa đăng nhập được, bạn thử lại nhé.'),
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page className="bg-white flex flex-col h-screen">
      <Header variant="back" title="Đăng nhập" />
      <div className="flex-1 overflow-y-auto px-6 pt-10 flex flex-col items-center gap-6">
        <SchoolLogo url={school?.logoUrl} name={school?.name} size={72} />
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="text-title-lg font-semibold text-primary">{school?.name}</span>
          <span className="text-body-md text-meta">
            Đăng nhập bằng tài khoản Zalo. Nhà trường dùng số điện thoại để nhận ra bạn là phụ huynh
            hay giáo viên.
          </span>
        </div>
        <div className="w-full flex flex-col gap-3">
          {BENEFITS.map((b) => (
            <div key={b} className="flex gap-2 items-start">
              <Icon icon="zi-check-circle-solid" size={20} className="text-success shrink-0" />
              <span className="text-body-md text-secondary">{b}</span>
            </div>
          ))}
        </div>
        {USE_MOCK && (
          <div className="w-full flex flex-col gap-2 p-3 rounded-lg bg-surface">
            <span className="text-body-sm text-meta">Dữ liệu mẫu: số điện thoại này là</span>
            <div className="flex flex-wrap gap-2">
              {SCENARIOS.map((s) => (
                <span
                  key={s.key}
                  onClick={() => setScenario(s.key)}
                  className={`px-3 py-1 rounded-full text-body-sm cursor-pointer ${
                    scenario === s.key ? 'bg-brand text-white' : 'bg-white text-secondary'
                  }`}
                >
                  {s.label}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="px-4 py-4 flex flex-col gap-2">
        <button
          onClick={login}
          disabled={loading}
          className="w-full py-3 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer disabled:opacity-60"
        >
          {loading ? 'Đang đăng nhập...' : 'Đăng nhập bằng Zalo'}
        </button>
      </div>
    </Page>
  );
};

export default LoginPage;
