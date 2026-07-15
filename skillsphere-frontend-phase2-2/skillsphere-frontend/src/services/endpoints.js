import api from './api';

// ---------- Auth ----------
export const authApi = {
  register: (payload) => api.post('/api/auth/register', payload),
  login: (payload) => api.post('/api/auth/login', payload),
  forgotPassword: (payload) => api.post('/api/auth/forgot-password', payload),
  resetPassword: (payload) => api.post('/api/auth/reset-password', payload),
};

// ---------- Student ----------
export const studentApi = {
  getProfile: () => api.get('/api/student/profile'),
  updateProfile: (payload) => api.put('/api/student/profile', payload),
  getDashboard: () => api.get('/api/student/dashboard'),

  getSkills: () => api.get('/api/student/skills'),
  addSkill: (payload) => api.post('/api/student/skills', payload),
  updateSkill: (id, payload) => api.put(`/api/student/skills/${id}`, payload),
  deleteSkill: (id) => api.delete(`/api/student/skills/${id}`),

  getCertificates: () => api.get('/api/student/certificates'),
  addCertificate: (payload) => api.post('/api/student/certificates', payload),
  updateCertificate: (id, payload) => api.put(`/api/student/certificates/${id}`, payload),
  deleteCertificate: (id) => api.delete(`/api/student/certificates/${id}`),

  getProjects: () => api.get('/api/student/projects'),
  addProject: (payload) => api.post('/api/student/projects', payload),
  updateProject: (id, payload) => api.put(`/api/student/projects/${id}`, payload),
  deleteProject: (id) => api.delete(`/api/student/projects/${id}`),

  getInternships: () => api.get('/api/student/internships'),
  addInternship: (payload) => api.post('/api/student/internships', payload),
  deleteInternship: (id) => api.delete(`/api/student/internships/${id}`),

  getNotifications: () => api.get('/api/student/notifications'),
  markNotificationRead: (id) => api.put(`/api/student/notifications/${id}/read`),

  getPlacementReadiness: () => api.get('/api/student/placement-readiness'),
};

// ---------- Admin ----------
export const adminApi = {
  getDashboard: () => api.get('/api/admin/dashboard'),

  getStudents: (page = 0, size = 10, search = '') =>
    api.get('/api/admin/students', { params: { page, size, search: search || undefined } }),
  getStudent: (id) => api.get(`/api/admin/students/${id}`),
  getStudentSkills: (id) => api.get(`/api/admin/students/${id}/skills`),
  activateStudent: (userId) => api.put(`/api/admin/students/${userId}/activate`),
  deactivateStudent: (userId) => api.put(`/api/admin/students/${userId}/deactivate`),
  deleteStudent: (id) => api.delete(`/api/admin/students/${id}`),

  getCategories: () => api.get('/api/admin/skill-categories'),
  createCategory: (name, description) =>
    api.post('/api/admin/skill-categories', null, { params: { name, description } }),
  deleteCategory: (id) => api.delete(`/api/admin/skill-categories/${id}`),

  getDepartments: () => api.get('/api/admin/departments'),
  createDepartment: (payload) => api.post('/api/admin/departments', payload),
  updateDepartment: (id, payload) => api.put(`/api/admin/departments/${id}`, payload),
  deleteDepartment: (id) => api.delete(`/api/admin/departments/${id}`),

  getCertificates: (status, page = 0, size = 10) =>
    api.get('/api/admin/certificates', { params: { status: status || undefined, page, size } }),
  reviewCertificate: (id, payload) => api.put(`/api/admin/certificates/${id}/review`, payload),

  getProjects: (status, page = 0, size = 10) =>
    api.get('/api/admin/projects', { params: { status: status || undefined, page, size } }),
  reviewProject: (id, payload) => api.put(`/api/admin/projects/${id}/review`, payload),

  getInternships: (page = 0, size = 10) =>
    api.get('/api/admin/internships', { params: { page, size } }),
  reviewInternship: (id, payload) => api.put(`/api/admin/internships/${id}/review`, payload),

  broadcast: (title, message, type) =>
    api.post('/api/admin/notifications/broadcast', null, { params: { title, message, type } }),
};

// ---------- Public (departments for registration) ----------
export const publicApi = {
  getDepartments: () => api.get('/api/departments'),
};
