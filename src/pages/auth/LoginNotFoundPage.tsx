import React from 'react';
import { Page, Icon } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import { navigateHome } from '@/utils/navigation';
import { callPhone } from '@/lib/zalo';
import { useSchool } from '@/features/school/school.query';

const LoginNotFoundPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: school } = useSchool();

  return (
    <Page className="bg-white flex flex-col h-screen">
      <div className="flex-1 overflow-y-auto px-6 pt-20 flex flex-col items-center gap-4 text-center">
        <div className="w-20 h-20 rounded-full bg-warning/15 text-[#b8740a] flex items-center justify-center">
          <Icon icon="zi-user-search" size={40} />
        </div>
        <span className="text-title-lg font-semibold text-primary">
          Số điện thoại chưa có trong danh sách của trường
        </span>
        <span className="text-body-md text-meta">
          Có thể nhà trường lưu một số khác của gia đình. Bạn liên hệ cô giáo chủ nhiệm hoặc văn
          phòng nhà trường để được cập nhật, rồi đăng nhập lại.
        </span>
        {school && (
          <button
            onClick={() => callPhone(school.hotline)}
            className="flex items-center gap-2 px-4 py-2 bg-icon-bg border-none rounded-full text-body-md font-medium text-brand cursor-pointer"
          >
            <Icon icon="zi-call" size={18} />
            Gọi nhà trường {school.hotline}
          </button>
        )}
      </div>
      <div className="px-4 py-4">
        <button
          onClick={() => navigateHome(navigate)}
          className="w-full py-3 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer"
        >
          Về trang chủ
        </button>
      </div>
    </Page>
  );
};

export default LoginNotFoundPage;
