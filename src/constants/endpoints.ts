// Đường dẫn tính từ /api/app. Phần phụ huynh theo design doc của backend;
// phần trường công khai, đăng nhập theo vai trò và giáo viên là đề xuất, backend chưa có.
export const ENDPOINTS = {
  SCHOOL: '/school',
  AUTH_ZALO: '/auth/zalo',
  AUTH_PHONE: '/auth/phone',
  LOGOUT: '/auth/logout',

  ME: '/me',
  ANNOUNCEMENTS: '/announcements',
  ANNOUNCEMENT: (id: number) => `/announcements/${id}`,
  LEAVE_REQUESTS: (childId: number) => `/children/${childId}/leave-requests`,
  ATTENDANCES: (childId: number) => `/children/${childId}/attendances`,
  COMMENTS: (childId: number) => `/children/${childId}/comments`,
  INVOICES: (childId: number) => `/children/${childId}/invoices`,

  TEACHER_CLASSES: '/teacher/classes',
  TEACHER_ATTENDANCES: (classId: number) => `/teacher/classes/${classId}/attendances`,
  TEACHER_COMMENTS: (classId: number) => `/teacher/classes/${classId}/comments`,
  TEACHER_LEAVE_REQUESTS: '/teacher/leave-requests',
  TEACHER_LEAVE_REQUEST: (id: number) => `/teacher/leave-requests/${id}`,
  TEACHER_ANNOUNCEMENTS: '/teacher/announcements',
} as const;
