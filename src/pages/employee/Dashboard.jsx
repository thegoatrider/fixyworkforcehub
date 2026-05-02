import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const { attendance, clockIn, clockOut } = useData();

  const today = new Date().toISOString().split('T')[0];
  const userLogs = attendance.filter(a => a.user_id === user.id);
  const todayLog = userLogs.find(a => a.date === today);

  // Calculate dynamic stats
  const todayDate = new Date();
  const startOfWeek = new Date(todayDate);
  startOfWeek.setDate(todayDate.getDate() - todayDate.getDay());
  const startOfMonth = new Date(todayDate.getFullYear(), todayDate.getMonth(), 1);

  let weekHours = 0;
  let monthHours = 0;

  userLogs.forEach(log => {
    if (log.total_hours) {
      const logDate = new Date(log.date);
      if (logDate >= startOfMonth) {
        monthHours += log.total_hours;
      }
      if (logDate >= startOfWeek) {
        weekHours += log.total_hours;
      }
    }
  });

  const handleClockIn = async () => {
    await clockIn(user.id);
  };

  const handleClockOut = async () => {
    await clockOut(user.id);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Welcome back, {user.full_name || 'Employee'}</h2>
      
      <div className="grid-cards">
        <div className="card">
          <h3 className="font-semibold text-muted mb-4">Today's Status</h3>
          {!todayLog ? (
            <div className="flex flex-col items-center gap-4 py-4">
              <span className="text-xl font-bold">You haven't clocked in yet.</span>
              <button onClick={handleClockIn} style={{ fontSize: '1.2rem', padding: '1rem 2rem', borderRadius: '50px', backgroundColor: 'var(--success)' }}>
                Clock In Now
              </button>
            </div>
          ) : !todayLog.clock_out ? (
            <div className="flex flex-col items-center gap-4 py-4">
              <span className="text-xl font-bold" style={{ color: 'var(--primary)' }}>Clocked in at {todayLog.clock_in}</span>
              <button onClick={handleClockOut} style={{ fontSize: '1.2rem', padding: '1rem 2rem', borderRadius: '50px', backgroundColor: 'var(--warning)', color: '#fff' }}>
                Clock Out
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="flex items-center gap-2">
                <span className="badge success">Completed</span>
              </div>
              <span className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>Shift Finished</span>
              <p className="text-muted">In: {todayLog.clock_in} | Out: {todayLog.clock_out}</p>
              <p className="font-semibold" style={{ color: 'var(--primary)' }}>{todayLog.total_hours} Hours Logged</p>
            </div>
          )}
        </div>
        
        <div className="card">
          <h3 className="font-semibold text-muted mb-4">Quick Stats</h3>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center pb-2" style={{ borderBottom: '1px solid var(--border-color)'}}>
              <span className="text-muted">Hours this week</span>
              <span className="font-bold text-lg">{weekHours > 0 ? weekHours.toFixed(2) : '0'} hrs</span>
            </div>
            <div className="flex justify-between items-center pb-2" style={{ borderBottom: '1px solid var(--border-color)'}}>
              <span className="text-muted">Hours this month</span>
              <span className="font-bold text-lg">{monthHours > 0 ? monthHours.toFixed(2) : '0'} hrs</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted">Est. Earnings</span>
              <span className="font-bold text-lg" style={{ color: 'var(--success)' }}>${(monthHours * (user.hourly_rate || 0)).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-4 mt-8">Recent Attendance</h3>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Clock In</th>
                <th>Clock Out</th>
                <th>Total Hours</th>
              </tr>
            </thead>
            <tbody>
              {attendance.filter(a => a.user_id === user.id).sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 5).map(log => (
                <tr key={log.id}>
                  <td>{log.date}</td>
                  <td>{log.clock_in || '-'}</td>
                  <td>{log.clock_out || '-'}</td>
                  <td>{log.total_hours ? `${log.total_hours} hrs` : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
