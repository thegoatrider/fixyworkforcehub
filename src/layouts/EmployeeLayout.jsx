import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, TrendingUp, LogOut } from 'lucide-react';

const EmployeeLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/employee', icon: <LayoutDashboard size={20} /> },
    { name: 'My Leaves', path: '/employee/leave', icon: <Calendar size={20} /> },
    { name: 'Performance', path: '/employee/performance', icon: <TrendingUp size={20} /> },
  ];

  return (
    <div className="flex" style={{ minHeight: '100vh', width: '100%' }}>
      {/* Sidebar */}
      <div style={{ width: '260px', backgroundColor: 'var(--panel-bg)', borderRight: '1px solid var(--border-color)', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-bold" style={{ color: 'var(--primary)' }}>Fixy Hub</h2>
        </div>
        
        <nav className="flex flex-col gap-2 flex-grow">
          {navLinks.map(link => {
            const isActive = location.pathname === link.path;
            return (
              <Link key={link.path} to={link.path} className="flex items-center gap-4" style={{ 
                padding: '0.75rem 1rem', 
                borderRadius: 'var(--radius-md)',
                backgroundColor: isActive ? 'var(--bg-color)' : 'transparent',
                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                fontWeight: isActive ? '600' : '500',
                transition: 'all 0.2s'
              }}>
                {link.icon}
                <span>{link.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto">
          <div className="flex items-center gap-4 mb-4" style={{ padding: '1rem', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {user?.name?.charAt(0)}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold" style={{ color: 'var(--text-main)' }}>{user?.name}</span>
              <span className="text-xs text-muted">Employee</span>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center justify-center gap-2 w-full outline" style={{ padding: '0.75rem' }}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
        <Outlet />
      </div>
    </div>
  );
};

export default EmployeeLayout;
