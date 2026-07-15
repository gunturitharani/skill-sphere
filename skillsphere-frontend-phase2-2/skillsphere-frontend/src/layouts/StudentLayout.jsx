import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { initials } from '../utils/format';

const NAV = [
  { to: '/student/dashboard', label: 'Dashboard', icon: '◆' },
  { to: '/student/profile', label: 'Profile', icon: '●' },
  { to: '/student/skills', label: 'Skills', icon: '▲' },
  { to: '/student/certificates', label: 'Certificates', icon: '▣' },
  { to: '/student/projects', label: 'Projects', icon: '◫' },
  { to: '/student/internships', label: 'Internships', icon: '◨' },
  { to: '/student/placement-readiness', label: 'Placement Readiness', icon: '▶' },
  { to: '/student/notifications', label: 'Notifications', icon: '○' },
];

export default function StudentLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="mark">SS</span>
          SkillSphere
        </div>
        <div className="sidebar-section-label">Student Portal</div>
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="avatar">{initials(user?.fullName)}</div>
            <div>
              <div className="sidebar-user-name">{user?.fullName}</div>
              <div className="sidebar-user-role">Student</div>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>Log out</button>
        </div>
      </aside>
      <div className="main-area">
        <Outlet />
      </div>
    </div>
  );
}
