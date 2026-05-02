import React from 'react';
import { useData } from '../../context/DataContext';

const Productivity = () => {
  const { users, attendance } = useData();

  const employees = users.filter(u => u.role === 'employee');

  const getStats = (emp) => {
    const logs = attendance.filter(a => a.user_id === emp.id);
    const totalHours = logs.reduce((sum, a) => sum + (a.total_hours || 0), 0);
    const attendanceDays = logs.length;
    const avg = attendanceDays > 0 ? (totalHours / attendanceDays) : 0;
    const score = Math.min(Math.round((avg / 8) * 100), 100); 

    return { ...emp, totalHours, attendanceDays, score };
  };

  const leaderboard = employees.map(getStats).sort((a,b) => b.score - a.score);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Productivity Leaderboard</h2>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Employee</th>
                <th>Total Hours</th>
                <th>Attendance (Days)</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((emp, index) => (
                <tr key={emp.id}>
                  <td className="font-bold" style={{ color: index === 0 ? '#fbbf24' : index === 1 ? '#94a3b8' : index === 2 ? '#b45309' : 'var(--text-muted)' }}>
                    #{index + 1}
                  </td>
                  <td className="font-semibold">{emp.name}</td>
                  <td>{emp.totalHours} hrs</td>
                  <td>{emp.attendanceDays} days</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div style={{ flex: 1, backgroundColor: 'var(--border-color)', height: '8px', borderRadius: '4px' }}>
                        <div style={{ width: `${emp.score}%`, backgroundColor: 'var(--primary)', height: '100%', borderRadius: '4px' }}></div>
                      </div>
                      <span className="text-sm font-semibold">{emp.score}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default Productivity;
