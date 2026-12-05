import React from 'react';
import { Icon } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import { navigateBack } from '@/utils/navigation';
import { useMe } from '@/features/me/me.query';
import SchoolLogo from '@/components/SchoolLogo';

type HeaderProps =
  | { variant: 'logo' }
  | { variant: 'title'; title: string }
  | { variant: 'back'; title: string };

const Header: React.FC<HeaderProps> = (props) => {
  const navigate = useNavigate();
  const { data: me } = useMe();

  return (
    <div className="z-10 bg-white shrink-0">
      {props.variant === 'logo' && (
        <div className="flex items-center gap-2 h-12 px-3">
          <SchoolLogo url={me?.school.logoUrl} name={me?.school.name} size={28} />
          <span className="font-semibold text-title-lg text-primary truncate">
            {me?.school.name ?? ''}
          </span>
        </div>
      )}
      {props.variant === 'title' && (
        <div className="flex items-center h-12 px-4">
          <span className="font-semibold text-title-lg text-primary">{props.title}</span>
        </div>
      )}
      {props.variant === 'back' && (
        <div className="flex items-center gap-2 h-11 px-2">
          <div
            className="flex items-center justify-center w-10 h-10 cursor-pointer text-primary"
            onClick={() => navigateBack(navigate)}
          >
            <Icon icon="zi-arrow-left" size={24} />
          </div>
          <span className="font-medium text-title-lg text-primary truncate">{props.title}</span>
        </div>
      )}
      <div className="h-px bg-divider" />
    </div>
  );
};

export default Header;
