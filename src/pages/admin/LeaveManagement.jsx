import React from 'react';
import { useData } from '../../context/DataContext';

const LeaveManagement = () => {
  const { leaves, updateLeaveStatus, users } = useData();

  const getEmpName = (id) => users.find(u => u.id === id)?.full_name || 'Unknown';

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Leave Requests</h2>
      
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Date</th>
                <th>Type</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.sort((a,b) => new Date(b.date_from) - new Date(a.date_from)).map(leave => (
                <tr key={leave.id}>
                  <td className="font-semibold">{getEmpName(leave.user_id)}</td>
                  <td>{leave.date_from} to {leave.date_to}</td>
                  <td style={{ textTransform: 'capitalize' }}>{leave.type}</td>
                  <td className="text-sm">{leave.reason}</td>
                  <td>
                    <span className={`badge ${leave.status === 'approved' ? 'success' : leave.status === 'rejected' ? 'danger' : 'warning'}`}>
                      {leave.status}
                    </span>
                  </td>
                  <td>
                    {leave.status === 'pending' && (
                      <div className="flex gap-2">
                        <button onClick={() => updateLeaveStatus(leave.id, 'approved')} style={{ backgroundColor: 'var(--success)', padding: '0.4rem 0.8rem', fontSize: '0.8rem', border: 'none' }}>Approve</button>
                        <button onClick={() => updateLeaveStatus(leave.id, 'rejected')} style={{ backgroundColor: 'var(--danger)', padding: '0.4rem 0.8rem', fontSize: '0.8rem', border: 'none' }}>Reject</button>
                      </div>
                    )}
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

export default LeaveManagement;
