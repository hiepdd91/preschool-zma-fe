import React from 'react';
import { Icon } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import { navigateForward } from '@/utils/navigation';
import { PATHS } from '@/constants/paths';

const LoginCard: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-white rounded-xl p-4 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-icon-bg text-brand flex items-center justify-center shrink-0">
          <Icon icon="zi-user-circle" size={26} />
        </div>
        <div className="flex flex-col">
          <span className="text-body-lg font-medium text-primary">
            Phụ huynh, giáo viên của trường?
          </span>
          <span className="text-body-md text-meta">
            Đăng nhập để xem thông tin của bé hoặc lớp học
          </span>
        </div>
      </div>
      <button
        onClick={() => navigateForward(navigate, PATHS.LOGIN)}
        className="w-full py-2.5 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer"
      >
        Đăng nhập bằng Zalo
      </button>
    </div>
  );
};

export default LoginCard;
