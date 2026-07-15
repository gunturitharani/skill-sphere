import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { initials } from '../utils/format';

const NAV = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: '◆' },
  { to: '/admin/students', label: 'Students', icon: '●' },
  { to: '/admin/certificates', label: 'Certificates', icon: '▣' },
  { to: '/admin/projects', label: 'Projects', icon: '◫' },
  { to: '/admin/internships', label: 'Internships', icon: '◨' },
  { to: '/admin/departments', label: 'Departments', icon: '▦' },
  { to: '/admin/skill-categories', label: 'Skill Categories', icon: '▲' },
  { to: '/admin/notifications', label: 'Announcements', icon: '○' },
];

export default function AdminLayout() {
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
        <div className="sidebar-section-label">Admin Portal</div>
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
              <div className="sidebar-user-role">Administrator</div>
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
