import React from 'react';
import { useData } from '../../context/DataContext';

const Payroll = () => {
  const { users, attendance, payroll, setPayroll } = useData();

  const employees = users.filter(u => u.role === 'employee');
  const thisMonth = new Date().toISOString().slice(0, 7);

  const calcEmployeePayroll = (emp) => {
    const logs = attendance.filter(a => a.user_id === emp.id && a.date.startsWith(thisMonth));
    const totalHours = logs.reduce((sum, a) => sum + (a.total_hours || 0), 0);
    const amount = totalHours * (emp.hourly_rate || 0);

    const record = payroll.find(p => p.user_id === emp.id && p.month === thisMonth);
    return { ...emp, totalHours, amount, status: record?.status || 'pending', recordId: record?.id };
  };

  const payrollData = employees.map(calcEmployeePayroll);

  const markPaid = (emp) => {
    if (emp.recordId) {
      setPayroll(payroll.map(p => p.id === emp.recordId ? { ...p, status: 'paid' } : p));
    } else {
      setPayroll([...payroll, { id: Date.now(), user_id: emp.id, month: thisMonth, total_hours: emp.totalHours, amount: emp.amount, status: 'paid' }]);
    }
  };

  const exportCSV = () => {
    const header = "Employee,Email,Hours,Rate,Total,Status\n";
    const csv = payrollData.map(p => `${p.full_name},${p.email},${p.totalHours},${p.hourly_rate},${p.amount},${p.status}`).join('\n');
    const blob = new Blob([header + csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Payroll_${thisMonth}.csv`;
    a.click();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Payroll - {thisMonth}</h2>
        <button onClick={exportCSV} style={{ backgroundColor: 'var(--success)' }}>Export CSV</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Hours Logged</th>
                <th>Rate ($/hr)</th>
                <th>Total Pay ($)</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {payrollData.map(p => (
                <tr key={p.id}>
                  <td className="font-semibold">{p.full_name}</td>
                  <td>{p.totalHours}</td>
                  <td>${p.hourly_rate}</td>
                  <td className="font-bold" style={{ color: 'var(--text-main)' }}>${p.amount.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${p.status === 'paid' ? 'success' : 'warning'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td>
                    {p.status !== 'paid' && p.amount > 0 && (
                      <button onClick={() => markPaid(p)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Mark Paid</button>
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
export default Payroll;
