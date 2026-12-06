export const PATHS = {
  HOME: '/',
  ACCOUNT: '/account',

  LOGIN: '/login',
  LOGIN_PHONE: '/login/phone',
  LOGIN_NOT_FOUND: '/login/not-found',
  CHOOSE_ROLE: '/choose-role',

  ANNOUNCEMENTS: '/announcements',
  ANNOUNCEMENT_DETAIL: '/announcements/:id',
  FEES: '/fees',
  FEE_DETAIL: '/fees/:id',
  LEAVE_REQUESTS: '/leave-requests',
  LEAVE_REQUEST_CREATE: '/leave-requests/new',
  ATTENDANCE: '/attendance',
  COMMENTS: '/comments',
  CARE_NOTES: '/care-notes',
  CARE_NOTE_CREATE: '/care-notes/new',

  TEACHER_ATTENDANCE: '/teacher/attendance',
  TEACHER_LEAVE_REQUESTS: '/teacher/leave-requests',
  TEACHER_COMMENTS: '/teacher/comments',
  TEACHER_ANNOUNCEMENTS: '/teacher/announcements',
  TEACHER_ANNOUNCEMENT_CREATE: '/teacher/announcements/new',
  TEACHER_CARE_NOTES: '/teacher/care-notes',
} as const;

export const announcementPath = (id: number): string => `/announcements/${id}`;
export const feePath = (id: number): string => `/fees/${id}`;
