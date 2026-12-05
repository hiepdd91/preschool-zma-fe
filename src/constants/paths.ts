export const PATHS = {
  HOME: '/',
  ANNOUNCEMENTS: '/announcements',
  ANNOUNCEMENT_DETAIL: '/announcements/:id',
  FEES: '/fees',
  FEE_DETAIL: '/fees/:id',
  ACCOUNT: '/account',
  LEAVE_REQUESTS: '/leave-requests',
  LEAVE_REQUEST_CREATE: '/leave-requests/new',
  ATTENDANCE: '/attendance',
  COMMENTS: '/comments',
} as const;

export const announcementPath = (id: number): string => `/announcements/${id}`;
export const feePath = (id: number): string => `/fees/${id}`;

export type TabKey = 'home' | 'announcements' | 'fees' | 'account';

export const TAB_PATHS: Record<TabKey, string> = {
  home: PATHS.HOME,
  announcements: PATHS.ANNOUNCEMENTS,
  fees: PATHS.FEES,
  account: PATHS.ACCOUNT,
};

export const PATH_TO_TAB: Record<string, TabKey> = {
  [PATHS.HOME]: 'home',
  [PATHS.ANNOUNCEMENTS]: 'announcements',
  [PATHS.FEES]: 'fees',
  [PATHS.ACCOUNT]: 'account',
};
