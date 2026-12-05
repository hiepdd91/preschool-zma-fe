import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { App, ZMPRouter, SnackbarProvider, BottomNavigation } from 'zmp-ui';
import { configAppView } from 'zmp-sdk';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import HomePage from '@/pages/HomePage';
import AnnouncementsPage from '@/pages/AnnouncementsPage';
import AnnouncementDetailPage from '@/pages/AnnouncementDetailPage';
import FeesPage from '@/pages/FeesPage';
import FeeDetailPage from '@/pages/FeeDetailPage';
import AccountPage from '@/pages/AccountPage';
import LeaveRequestsPage from '@/pages/LeaveRequestsPage';
import LeaveRequestCreatePage from '@/pages/LeaveRequestCreatePage';
import AttendancePage from '@/pages/AttendancePage';
import CommentsPage from '@/pages/CommentsPage';
import EmptyState from '@/components/EmptyState';
import Header from '@/components/Header';
import { BellNavIcon, HomeNavIcon, UserNavIcon, WalletNavIcon } from '@/components/NavIcons';
import { navigateTab, getNavigationDirection } from '@/utils/navigation';
import { PATHS, PATH_TO_TAB, TabKey } from '@/constants/paths';
import { SelectedChildProvider } from '@/features/me/selected-child';
import { useUnreadAnnouncementCount } from '@/features/announcements/announcements.query';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

const TAB_TITLES: Record<TabKey, string> = {
  home: '',
  announcements: 'Thông báo',
  fees: 'Học phí',
  account: 'Tài khoản',
};

const WithBadge: React.FC<{ count: number; children: React.ReactNode }> = ({ count, children }) => (
  <span className="relative inline-flex">
    {children}
    {count > 0 && (
      <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 rounded-full bg-danger text-white text-[10px] font-semibold flex items-center justify-center">
        {count}
      </span>
    )}
  </span>
);

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const direction = getNavigationDirection();
  const activeTab = PATH_TO_TAB[location.pathname];
  const unread = useUnreadAnnouncementCount();

  React.useEffect(() => {
    configAppView({
      headerColor: '#ffffff',
      headerTextColor: 'black',
      actionBar: { hide: true },
    }).catch(() => {});
  }, []);

  return (
    <div className="flex flex-col h-screen">
      {activeTab === 'home' && <Header variant="logo" />}
      {activeTab && activeTab !== 'home' && (
        <Header variant="title" title={TAB_TITLES[activeTab]} />
      )}
      <TransitionGroup
        className={`page-transition-group flex-1 ${direction === 'forward' ? 'slide-forward' : 'slide-backward'}`}
      >
        <CSSTransition key={location.pathname} classNames="page" timeout={300}>
          <Routes location={location}>
            <Route path={PATHS.HOME} element={<HomePage />} />
            <Route path={PATHS.ANNOUNCEMENTS} element={<AnnouncementsPage />} />
            <Route path={PATHS.ANNOUNCEMENT_DETAIL} element={<AnnouncementDetailPage />} />
            <Route path={PATHS.FEES} element={<FeesPage />} />
            <Route path={PATHS.FEE_DETAIL} element={<FeeDetailPage />} />
            <Route path={PATHS.ACCOUNT} element={<AccountPage />} />
            <Route path={PATHS.LEAVE_REQUESTS} element={<LeaveRequestsPage />} />
            <Route path={PATHS.LEAVE_REQUEST_CREATE} element={<LeaveRequestCreatePage />} />
            <Route path={PATHS.ATTENDANCE} element={<AttendancePage />} />
            <Route path={PATHS.COMMENTS} element={<CommentsPage />} />
            <Route
              path="*"
              element={<EmptyState icon="zi-warning-circle" title="Không tìm thấy trang" />}
            />
          </Routes>
        </CSSTransition>
      </TransitionGroup>
      {activeTab && (
        <BottomNavigation
          fixed
          activeKey={activeTab}
          onChange={(key) => navigateTab(navigate, activeTab, key)}
        >
          <BottomNavigation.Item
            key="home"
            label="Trang chủ"
            icon={<HomeNavIcon />}
            activeIcon={<HomeNavIcon active />}
          />
          <BottomNavigation.Item
            key="announcements"
            label="Thông báo"
            icon={
              <WithBadge count={unread}>
                <BellNavIcon />
              </WithBadge>
            }
            activeIcon={
              <WithBadge count={unread}>
                <BellNavIcon active />
              </WithBadge>
            }
          />
          <BottomNavigation.Item
            key="fees"
            label="Học phí"
            icon={<WalletNavIcon />}
            activeIcon={<WalletNavIcon active />}
          />
          <BottomNavigation.Item
            key="account"
            label="Tài khoản"
            icon={<UserNavIcon />}
            activeIcon={<UserNavIcon active />}
          />
        </BottomNavigation>
      )}
    </div>
  );
};

const MyApp: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <SelectedChildProvider>
      <App>
        <SnackbarProvider>
          <ZMPRouter>
            <AnimatedRoutes />
          </ZMPRouter>
        </SnackbarProvider>
      </App>
    </SelectedChildProvider>
  </QueryClientProvider>
);

export default MyApp;
