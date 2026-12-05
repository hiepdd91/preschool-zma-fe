import React from 'react';
import { Page, Icon, useSnackbar } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import { navigateHome } from '@/utils/navigation';
import { apiErrorMessage } from '@/lib/api';
import { useSession } from '@/features/auth/session';
import { sharePhoneNumber } from '@/features/auth/auth.service';
import { routeAfterAuth } from '@/features/auth/after-auth';

const LoginPhonePage: React.FC = () => {
  const navigate = useNavigate();
  const { openSnackbar } = useSnackbar();
  const { applyAuth } = useSession();
  const [loading, setLoading] = React.useState(false);

  const share = async (): Promise<void> => {
    setLoading(true);
    try {
      routeAfterAuth(navigate, await sharePhoneNumber(), applyAuth);
    } catch (error) {
      openSnackbar({
        text: apiErrorMessage(error, 'Bạn cần đồng ý chia sẻ số điện thoại để tiếp tục.'),
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page className="bg-white flex flex-col h-screen">
      <Header variant="back" title="Xác nhận số điện thoại" />
      <div className="flex-1 overflow-y-auto px-6 pt-12 flex flex-col items-center gap-4 text-center">
        <div className="w-20 h-20 rounded-full bg-icon-bg text-brand flex items-center justify-center">
          <Icon icon="zi-call-solid" size={40} />
        </div>
        <span className="text-title-lg font-semibold text-primary">Chia sẻ số điện thoại Zalo</span>
        <span className="text-body-md text-meta">
          Nhà trường đã có số điện thoại của phụ huynh và giáo viên. Khi bạn chia sẻ số Zalo, ứng
          dụng tự tìm đúng các con hoặc lớp bạn phụ trách. Số chỉ dùng để xác nhận, không hiện cho
          người khác.
        </span>
      </div>
      <div className="px-4 py-4 flex flex-col gap-2">
        <button
          onClick={share}
          disabled={loading}
          className="w-full py-3 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer disabled:opacity-60"
        >
          {loading ? 'Đang xác nhận...' : 'Chia sẻ số điện thoại'}
        </button>
        <button
          onClick={() => navigateHome(navigate)}
          className="w-full py-3 bg-transparent border-none text-body-lg text-meta cursor-pointer"
        >
          Để sau
        </button>
      </div>
    </Page>
  );
};

export default LoginPhonePage;
