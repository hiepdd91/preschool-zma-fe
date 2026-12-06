// Đường dẫn tính từ /api/app. Backend đã có: trường công khai, đăng nhập, /me và /teacher/*.
// Chưa có: xin nghỉ, điểm danh, nhận xét, thông báo, học phí của phụ huynh (xem VITE_MOCK_PARENT).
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
  CARE_NOTES: (childId: number) => `/children/${childId}/care-notes`,
  CARE_NOTE: (childId: number, id: number) => `/children/${childId}/care-notes/${id}`,

  TEACHER_CLASSES: '/teacher/classes',
  TEACHER_ATTENDANCES: (classId: number) => `/teacher/classes/${classId}/attendances`,
  TEACHER_COMMENTS: (classId: number) => `/teacher/classes/${classId}/comments`,
  TEACHER_LEAVE_REQUESTS: '/teacher/leave-requests',
  TEACHER_LEAVE_REQUEST: (id: number) => `/teacher/leave-requests/${id}`,
  TEACHER_ANNOUNCEMENTS: '/teacher/announcements',
  TEACHER_CARE_NOTES: '/teacher/care-notes',
  TEACHER_CARE_NOTE: (id: number) => `/teacher/care-notes/${id}`,
} as const;
