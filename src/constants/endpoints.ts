// Đường dẫn tính từ /api/app, theo design doc của backend.
export const ENDPOINTS = {
  ME: '/me',
  ANNOUNCEMENTS: '/announcements',
  ANNOUNCEMENT: (id: number) => `/announcements/${id}`,
  LEAVE_REQUESTS: (childId: number) => `/children/${childId}/leave-requests`,
  ATTENDANCES: (childId: number) => `/children/${childId}/attendances`,
  COMMENTS: (childId: number) => `/children/${childId}/comments`,
  INVOICES: (childId: number) => `/children/${childId}/invoices`,
} as const;
