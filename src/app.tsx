import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { App, ZMPRouter, SnackbarProvider, BottomNavigation } from 'zmp-ui';
import { configAppView } from 'zmp-sdk';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import GuestHomePage from '@/pages/guest/GuestHomePage';
import LoginPage from '@/pages/auth/LoginPage';
import LoginPhonePage from '@/pages/auth/LoginPhonePage';
import LoginNotFoundPage from '@/pages/auth/LoginNotFoundPage';
import ChooseRolePage from '@/pages/auth/ChooseRolePage';
import AccountPage from '@/pages/AccountPage';
import HomePage from '@/pages/guardian/HomePage';
import AnnouncementsPage from '@/pages/guardian/AnnouncementsPage';
import AnnouncementDetailPage from '@/pages/guardian/AnnouncementDetailPage';
import FeesPage from '@/pages/guardian/FeesPage';
import FeeDetailPage from '@/pages/guardian/FeeDetailPage';
import LeaveRequestsPage from '@/pages/guardian/LeaveRequestsPage';
import LeaveRequestCreatePage from '@/pages/guardian/LeaveRequestCreatePage';
import AttendancePage from '@/pages/guardian/AttendancePage';
import CommentsPage from '@/pages/guardian/CommentsPage';
import CareNotesPage from '@/pages/guardian/CareNotesPage';
import CareNoteCreatePage from '@/pages/guardian/CareNoteCreatePage';
import TeacherHomePage from '@/pages/teacher/TeacherHomePage';
import TeacherAttendancePage from '@/pages/teacher/TeacherAttendancePage';
import TeacherLeaveRequestsPage from '@/pages/teacher/TeacherLeaveRequestsPage';
import TeacherCommentsPage from '@/pages/teacher/TeacherCommentsPage';
import TeacherAnnouncementsPage from '@/pages/teacher/TeacherAnnouncementsPage';
import TeacherAnnouncementCreatePage from '@/pages/teacher/TeacherAnnouncementCreatePage';
import TeacherCareNotesPage from '@/pages/teacher/TeacherCareNotesPage';
import EmptyState from '@/components/EmptyState';
import Header from '@/components/Header';
import {
  BellNavIcon,
  CheckNavIcon,
  HomeNavIcon,
  UserNavIcon,
  WalletNavIcon,
} from '@/components/NavIcons';
import { navigateTab, getNavigationDirection } from '@/utils/navigation';
import { PATHS } from '@/constants/paths';
import { Mode, SessionProvider, useSession } from '@/features/auth/session';
import type { Role } from '@/features/auth/auth.types';
import { SelectedChildProvider } from '@/features/me/selected-child';
import { SelectedClassProvider } from '@/features/teacher/selected-class';
import { useUnreadAnnouncementCount } from '@/features/announcements/announcements.query';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

interface Tab {
  path: string;
  label: string;
  /** Tiêu đề trên header; trang chủ hiện logo trường thay cho tiêu đề. */
  title?: string;
  Icon: React.FC<{ active?: boolean }>;
}

const TABS: Record<'guest' | Role, Tab[]> = {
  guest: [
    { path: PATHS.HOME, label: 'Trang chủ', Icon: HomeNavIcon },
    { path: PATHS.ACCOUNT, label: 'Tài khoản', title: 'Tài khoản', Icon: UserNavIcon },
  ],
  guardian: [
    { path: PATHS.HOME, label: 'Trang chủ', Icon: HomeNavIcon },
    { path: PATHS.ANNOUNCEMENTS, label: 'Thông báo', title: 'Thông báo', Icon: BellNavIcon },
    { path: PATHS.FEES, label: 'Học phí', title: 'Học phí', Icon: WalletNavIcon },
    { path: PATHS.ACCOUNT, label: 'Tài khoản', title: 'Tài khoản', Icon: UserNavIcon },
  ],
  teacher: [
    { path: PATHS.HOME, label: 'Trang chủ', Icon: HomeNavIcon },
    { path: PATHS.TEACHER_ATTENDANCE, label: 'Điểm danh', title: 'Điểm danh', Icon: CheckNavIcon },
    {
      path: PATHS.TEACHER_ANNOUNCEMENTS,
      label: 'Thông báo',
      title: 'Thông báo đã gửi',
      Icon: BellNavIcon,
    },
    { path: PATHS.ACCOUNT, label: 'Tài khoản', title: 'Tài khoản', Icon: UserNavIcon },
  ],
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

const UnreadBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <WithBadge count={useUnreadAnnouncementCount()}>{children}</WithBadge>
);

const TabBar: React.FC<{ mode: 'guest' | Role; tabs: Tab[]; activeIndex: number }> = ({
  mode,
  tabs,
  activeIndex,
}) => {
  const navigate = useNavigate();
  const icon = (tab: Tab, active: boolean): React.ReactNode =>
    mode === 'guardian' && tab.path === PATHS.ANNOUNCEMENTS ? (
      <UnreadBadge>
        <tab.Icon active={active} />
      </UnreadBadge>
    ) : (
      <tab.Icon active={active} />
    );

  return (
    <BottomNavigation
      fixed
      activeKey={tabs[activeIndex].path}
      onChange={(path) => {
        const target = tabs.findIndex((t) => t.path === path);
        if (target !== activeIndex)
          navigateTab(navigate, path, target > activeIndex ? 'forward' : 'backward');
      }}
    >
      {tabs.map((tab, i) => (
        <BottomNavigation.Item
          key={tab.path}
          label={tab.label}
          icon={icon(tab, false)}
          activeIcon={icon(tab, i === activeIndex)}
        />
      ))}
    </BottomNavigation>
  );
};

/** Màn chỉ dành cho một vai trò: khách được mời đăng nhập, vai trò khác thấy thông báo. */
const RequireRole: React.FC<{ role: Role; mode: Mode; children: React.ReactNode }> = ({
  role,
  mode,
  children,
}) => {
  if (mode === 'guest') return <Navigate to={PATHS.LOGIN} replace />;
  if (mode === 'choosing') return <Navigate to={PATHS.CHOOSE_ROLE} replace />;
  if (mode !== role) return <EmptyState icon="zi-lock" title="Màn này dành cho vai trò khác" />;
  return <>{children}</>;
};

const HOME: Record<Mode, React.ReactNode> = {
  guest: <GuestHomePage />,
  guardian: <HomePage />,
  teacher: <TeacherHomePage />,
  choosing: <Navigate to={PATHS.CHOOSE_ROLE} replace />,
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const direction = getNavigationDirection();
  const { mode } = useSession();
  const tabMode = mode === 'choosing' ? null : mode;
  const tabs = tabMode ? TABS[tabMode] : [];
  const activeIndex = tabs.findIndex((t) => t.path === location.pathname);
  const activeTab = activeIndex >= 0 ? tabs[activeIndex] : null;

  React.useEffect(() => {
    configAppView({
      headerColor: '#ffffff',
      headerTextColor: 'black',
      actionBar: { hide: true },
    }).catch(() => {});
  }, []);

  const guardian = (el: React.ReactNode) => (
    <RequireRole role="guardian" mode={mode}>
      {el}
    </RequireRole>
  );
  const teacher = (el: React.ReactNode) => (
    <RequireRole role="teacher" mode={mode}>
      {el}
    </RequireRole>
  );

  return (
    <div className="flex flex-col h-screen">
      {activeTab &&
        (activeTab.title ? (
          <Header variant="title" title={activeTab.title} />
        ) : (
          <Header variant="logo" />
        ))}
      <TransitionGroup
        className={`page-transition-group flex-1 ${direction === 'forward' ? 'slide-forward' : 'slide-backward'}`}
      >
        <CSSTransition key={`${mode}:${location.pathname}`} classNames="page" timeout={300}>
          <Routes location={location}>
            <Route path={PATHS.HOME} element={HOME[mode]} />
            <Route path={PATHS.ACCOUNT} element={<AccountPage />} />

            <Route path={PATHS.LOGIN} element={<LoginPage />} />
            <Route path={PATHS.LOGIN_PHONE} element={<LoginPhonePage />} />
            <Route path={PATHS.LOGIN_NOT_FOUND} element={<LoginNotFoundPage />} />
            <Route path={PATHS.CHOOSE_ROLE} element={<ChooseRolePage />} />

            <Route path={PATHS.ANNOUNCEMENTS} element={guardian(<AnnouncementsPage />)} />
            <Route
              path={PATHS.ANNOUNCEMENT_DETAIL}
              element={guardian(<AnnouncementDetailPage />)}
            />
            <Route path={PATHS.FEES} element={guardian(<FeesPage />)} />
            <Route path={PATHS.FEE_DETAIL} element={guardian(<FeeDetailPage />)} />
            <Route path={PATHS.LEAVE_REQUESTS} element={guardian(<LeaveRequestsPage />)} />
            <Route
              path={PATHS.LEAVE_REQUEST_CREATE}
              element={guardian(<LeaveRequestCreatePage />)}
            />
            <Route path={PATHS.ATTENDANCE} element={guardian(<AttendancePage />)} />
            <Route path={PATHS.COMMENTS} element={guardian(<CommentsPage />)} />
            <Route path={PATHS.CARE_NOTES} element={guardian(<CareNotesPage />)} />
            <Route path={PATHS.CARE_NOTE_CREATE} element={guardian(<CareNoteCreatePage />)} />

            <Route path={PATHS.TEACHER_ATTENDANCE} element={teacher(<TeacherAttendancePage />)} />
            <Route
              path={PATHS.TEACHER_LEAVE_REQUESTS}
              element={teacher(<TeacherLeaveRequestsPage />)}
            />
            <Route path={PATHS.TEACHER_COMMENTS} element={teacher(<TeacherCommentsPage />)} />
            <Route
              path={PATHS.TEACHER_ANNOUNCEMENTS}
              element={teacher(<TeacherAnnouncementsPage />)}
            />
            <Route
              path={PATHS.TEACHER_ANNOUNCEMENT_CREATE}
              element={teacher(<TeacherAnnouncementCreatePage />)}
            />
            <Route path={PATHS.TEACHER_CARE_NOTES} element={teacher(<TeacherCareNotesPage />)} />

            <Route
              path="*"
              element={<EmptyState icon="zi-warning-circle" title="Không tìm thấy trang" />}
            />
          </Routes>
        </CSSTransition>
      </TransitionGroup>
      {tabMode && activeTab && <TabBar mode={tabMode} tabs={tabs} activeIndex={activeIndex} />}
    </div>
  );
};

const MyApp: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <SessionProvider>
      <SelectedChildProvider>
        <SelectedClassProvider>
          <App>
            <SnackbarProvider>
              <ZMPRouter>
                <AnimatedRoutes />
              </ZMPRouter>
            </SnackbarProvider>
          </App>
        </SelectedClassProvider>
      </SelectedChildProvider>
    </SessionProvider>
  </QueryClientProvider>
);

export default MyApp;
