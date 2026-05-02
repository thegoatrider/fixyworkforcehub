import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { supabase } from '../../lib/supabase';

const Employees = () => {
  const { users, removeEmployee, updateEmployeeStatus } = useData();
  const [showAdd, setShowAdd] = useState(false);
  const [newEmp, setNewEmp] = useState({ name: '', email: '', password: '', hourly_rate: 20 });
  const [msg, setMsg] = useState('');

  const employees = users.filter(u => u.role === 'employee');

  const handleAdd = async (e) => {
    e.preventDefault();
    setMsg('Creating employee...');
    try {
      // In a real app, you'd use a service role or edge function to create users without signing out.
      // For this implementation, we use the client signUp which works but might require verification.
      const { data, error } = await supabase.auth.signUp({
        email: newEmp.email,
        password: newEmp.password,
        options: {
          data: {
            full_name: newEmp.name,
            role: 'employee',
            hourly_rate: parseFloat(newEmp.hourly_rate)
          }
        }
      });

      if (error) throw error;
      
      setMsg('Employee created! Note: They might need to verify their email.');
      setNewEmp({ name: '', email: '', password: '', hourly_rate: 20 });
      setTimeout(() => {
        setShowAdd(false);
        setMsg('');
      }, 3000);
    } catch (err) {
      setMsg('Error: ' + err.message);
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
    await updateEmployeeStatus(id, newStatus);
  };

  const handleRemove = async (id) => {
    if (window.confirm('Are you sure you want to remove this employee? This will delete all their attendance and payroll records.')) {
      await removeEmployee(id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Employees</h2>
        <button onClick={() => setShowAdd(!showAdd)}>+ Add Employee</button>
      </div>

      {showAdd && (
        <div className="card mb-6">
          <h3 className="font-semibold text-lg mb-4">Add New Employee</h3>
          <form onSubmit={handleAdd} className="flex gap-4 items-end flex-wrap">
            <div style={{ flex: '1 1 200px' }}>
              <label className="text-sm font-semibold mb-1 block">Full Name</label>
              <input type="text" className="input" value={newEmp.name} onChange={e => setNewEmp({...newEmp, name: e.target.value})} required />
            </div>
            <div style={{ flex: '1 1 200px' }}>
              <label className="text-sm font-semibold mb-1 block">Email</label>
              <input type="email" className="input" value={newEmp.email} onChange={e => setNewEmp({...newEmp, email: e.target.value})} required />
            </div>
            <div style={{ flex: '1 1 200px' }}>
              <label className="text-sm font-semibold mb-1 block">Password</label>
              <input type="password" className="input" value={newEmp.password} onChange={e => setNewEmp({...newEmp, password: e.target.value})} required />
            </div>
            <div style={{ flex: '1 1 150px' }}>
              <label className="text-sm font-semibold mb-1 block">Hourly Rate ($)</label>
              <input type="number" className="input" value={newEmp.hourly_rate} onChange={e => setNewEmp({...newEmp, hourly_rate: e.target.value})} required />
            </div>
            <button type="submit" style={{ flex: '0 0 auto' }}>Create</button>
          </form>
          {msg && <p className="mt-4 text-sm font-semibold" style={{ color: 'var(--primary)' }}>{msg}</p>}
          <p className="mt-2 text-xs text-muted">Note: By default, Supabase requires email confirmation. You can disable this in Supabase &rarr; Auth &rarr; Providers &rarr; Email.</p>
        </div>
      )}

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Hourly Rate</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-muted">No employees found. Start by adding one.</td>
                </tr>
              ) : (
                employees.map(emp => (
                  <tr key={emp.id}>
                    <td className="font-semibold">{emp.full_name}</td>
                    <td>{emp.email}</td>
                    <td>${emp.hourly_rate}/hr</td>
                    <td>
                      <span className={`badge ${emp.status === 'active' ? 'success' : 'danger'}`}>
                        {emp.status}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button className="outline" onClick={() => handleToggleStatus(emp.id, emp.status)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                          {emp.status === 'active' ? 'Suspend' : 'Activate'}
                        </button>
                        <button className="outline danger" onClick={() => handleRemove(emp.id)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', color: 'var(--danger)', borderColor: 'var(--danger)' }}>
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Employees;
