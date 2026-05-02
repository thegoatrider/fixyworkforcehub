import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, CalendarDays, DollarSign, LogOut, Activity } from 'lucide-react';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Employees', path: '/admin/employees', icon: <Users size={20} /> },
    { name: 'Leaves', path: '/admin/leaves', icon: <CalendarDays size={20} /> },
    { name: 'Payroll', path: '/admin/payroll', icon: <DollarSign size={20} /> },
    { name: 'Productivity', path: '/admin/productivity', icon: <Activity size={20} /> },
  ];

  return (
    <div className="flex" style={{ minHeight: '100vh', width: '100%' }}>
      {/* Sidebar */}
      <div style={{ width: '260px', backgroundColor: 'var(--sidebar-bg)', color: 'var(--sidebar-text)', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
        <h2 className="text-xl font-bold mb-8" style={{ color: 'white' }}>Fixy Admin Hub</h2>
        
        <nav className="flex flex-col gap-2 flex-grow">
          {navLinks.map(link => {
            const isActive = location.pathname === link.path;
            return (
              <Link key={link.path} to={link.path} className="flex items-center gap-4" style={{ 
                padding: '0.75rem 1rem', 
                borderRadius: 'var(--radius-md)',
                backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                color: isActive ? 'white' : 'var(--text-muted)',
                transition: 'all 0.2s'
              }}>
                {link.icon}
                <span className="font-medium">{link.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto">
          <div className="flex items-center gap-4 mb-4" style={{ padding: '1rem', backgroundColor: 'var(--sidebar-hover)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {user?.name?.charAt(0)}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold">{user?.name}</span>
              <span className="text-xs" style={{ color: 'var(--text-muted)'}}>Admin</span>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center justify-center gap-2 w-full outline" style={{ padding: '0.75rem', borderColor: 'var(--sidebar-hover)', color: 'var(--sidebar-text)'}}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', backgroundColor: 'var(--bg-color)' }}>
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
