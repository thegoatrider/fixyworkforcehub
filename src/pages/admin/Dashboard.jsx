import React from 'react';
import { useData } from '../../context/DataContext';

const AdminDashboard = () => {
  const { users, attendance, leaves } = useData();

  const activeEmployees = users.filter(u => u.role === 'employee' && u.status === 'active').length;
  const pendingLeaves = leaves.filter(l => l.status === 'pending').length;
  
  const today = new Date().toISOString().split('T')[0];
  const hoursToday = attendance.filter(a => a.date === today).reduce((sum, a) => sum + (a.total_hours || 0), 0);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
      
      <div className="grid-cards">
        <div className="card">
          <span className="text-muted font-semibold">Active Employees</span>
          <h3 className="text-3xl font-bold mt-2" style={{ color: 'var(--primary)' }}>{activeEmployees}</h3>
        </div>
        <div className="card">
          <span className="text-muted font-semibold">Hours Today</span>
          <h3 className="text-3xl font-bold mt-2" style={{ color: 'var(--success)' }}>{hoursToday}</h3>
        </div>
        <div className="card">
          <span className="text-muted font-semibold">Pending Leaves</span>
          <h3 className="text-3xl font-bold mt-2" style={{ color: 'var(--warning)' }}>{pendingLeaves}</h3>
        </div>
        <div className="card">
          <span className="text-muted font-semibold">Total Attendance</span>
          <h3 className="text-3xl font-bold mt-2 text-main">{attendance.length} Logs</h3>
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;
