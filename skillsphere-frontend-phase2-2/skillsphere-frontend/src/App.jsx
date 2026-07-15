import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

import StudentLayout from './layouts/StudentLayout';
import StudentDashboard from './pages/student/Dashboard';
import Profile from './pages/student/Profile';
import Skills from './pages/student/Skills';
import Certificates from './pages/student/Certificates';
import Projects from './pages/student/Projects';
import Internships from './pages/student/Internships';
import Notifications from './pages/student/Notifications';
import PlacementReadiness from './pages/student/PlacementReadiness';

import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import Students from './pages/admin/Students';
import StudentDetail from './pages/admin/StudentDetail';
import AdminCertificates from './pages/admin/Certificates';
import AdminProjects from './pages/admin/Projects';
import AdminInternships from './pages/admin/Internships';
import Departments from './pages/admin/Departments';
import SkillCategories from './pages/admin/SkillCategories';
import AdminNotifications from './pages/admin/Notifications';

function RootRedirect() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'ROLE_ADMIN' ? '/admin/dashboard' : '/student/dashboard'} replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            <Route path="/student" element={<ProtectedRoute role="ROLE_STUDENT"><StudentLayout /></ProtectedRoute>}>
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="profile" element={<Profile />} />
              <Route path="skills" element={<Skills />} />
              <Route path="certificates" element={<Certificates />} />
              <Route path="projects" element={<Projects />} />
              <Route path="internships" element={<Internships />} />
              <Route path="placement-readiness" element={<PlacementReadiness />} />
              <Route path="notifications" element={<Notifications />} />
            </Route>

            <Route path="/admin" element={<ProtectedRoute role="ROLE_ADMIN"><AdminLayout /></ProtectedRoute>}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="students" element={<Students />} />
              <Route path="students/:id" element={<StudentDetail />} />
              <Route path="certificates" element={<AdminCertificates />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="internships" element={<AdminInternships />} />
              <Route path="departments" element={<Departments />} />
              <Route path="skill-categories" element={<SkillCategories />} />
              <Route path="notifications" element={<AdminNotifications />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
