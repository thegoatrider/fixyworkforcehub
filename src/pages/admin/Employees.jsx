import React, { useState } from 'react';
import { useData } from '../../context/DataContext';

const Employees = () => {
  const { users, setUsers } = useData();
  const [showAdd, setShowAdd] = useState(false);
  const [newEmp, setNewEmp] = useState({ name: '', email: '', password: '', hourly_rate: 20 });

  const employees = users.filter(u => u.role === 'employee');

  const handleAdd = (e) => {
    e.preventDefault();
    setUsers([...users, { id: Date.now(), ...newEmp, role: 'employee', status: 'active' }]);
    setNewEmp({ name: '', email: '', password: '', hourly_rate: 20 });
    setShowAdd(false);
  };

  const toggleStatus = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u));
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
            <button type="submit" style={{ flex: '0 0 auto' }}>Save</button>
          </form>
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
              {employees.map(emp => (
                <tr key={emp.id}>
                  <td className="font-semibold">{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>${emp.hourly_rate}/hr</td>
                  <td>
                    <span className={`badge ${emp.status === 'active' ? 'success' : 'danger'}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td>
                    <button className="outline" onClick={() => toggleStatus(emp.id)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                      {emp.status === 'active' ? 'Suspend' : 'Activate'}
                    </button>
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

export default Employees;
