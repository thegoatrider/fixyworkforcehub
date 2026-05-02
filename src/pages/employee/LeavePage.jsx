import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const LeavePage = () => {
  const { user } = useAuth();
  const { leaves, addLeave } = useData();
  const [type, setType] = useState('sick');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [reason, setReason] = useState('');

  const myLeaves = leaves.filter(l => l.user_id === user.id).sort((a,b) => new Date(b.date_from) - new Date(a.date_from));

  const handleSubmit = (e) => {
    e.preventDefault();
    addLeave({
      user_id: user.id,
      type,
      date_from: dateFrom,
      date_to: dateTo,
      reason,
      status: 'pending'
    });
    setDateFrom('');
    setDateTo('');
    setReason('');
    alert('Leave request submitted successfully');
  };

  const getStatusBadge = (status) => {
    if (status === 'approved') return <span className="badge success">Approved</span>;
    if (status === 'rejected') return <span className="badge danger">Rejected</span>;
    return <span className="badge warning">Pending</span>;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Leave Management</h2>
      
      <div className="grid-cards" style={{ gridTemplateColumns: 'minmax(300px, 1fr) minmax(400px, 2fr)' }}>
        <div className="card">
          <h3 className="font-semibold text-lg mb-4">Apply for Leave</h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="font-semibold text-sm mb-1 block">Leave Type</label>
              <select value={type} onChange={e => setType(e.target.value)} className="input" required>
                <option value="sick">Sick Leave</option>
                <option value="casual">Casual Leave</option>
                <option value="half day">Half Day</option>
                <option value="emergency">Emergency</option>
              </select>
            </div>
            <div className="flex gap-4">
              <div className="w-full">
                <label className="font-semibold text-sm mb-1 block">From</label>
                <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="input" required />
              </div>
              <div className="w-full">
                <label className="font-semibold text-sm mb-1 block">To</label>
                <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="input" required />
              </div>
            </div>
            <div>
              <label className="font-semibold text-sm mb-1 block">Reason</label>
              <textarea value={reason} onChange={e => setReason(e.target.value)} className="input" rows="3" required></textarea>
            </div>
            <button type="submit" className="mt-2">Submit Request</button>
          </form>
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
            <h3 className="font-semibold text-lg">My Leave History</h3>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th>Reason</th>
                </tr>
              </thead>
              <tbody>
                {myLeaves.length === 0 ? (
                  <tr><td colSpan="4" className="text-center text-muted" style={{ padding: '2rem' }}>No leave requests found.</td></tr>
                ) : myLeaves.map(leave => (
                  <tr key={leave.id}>
                    <td style={{ textTransform: 'capitalize' }}>{leave.type}</td>
                    <td>{leave.date_from} to {leave.date_to}</td>
                    <td>{getStatusBadge(leave.status)}</td>
                    <td className="text-sm">{leave.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeavePage;
