import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

// Mock Initial Data
const mockUsers = [
  { id: 1, name: 'System Admin', email: 'admin@fixy.com', password: 'admin', role: 'admin', status: 'active', hourly_rate: null },
  { id: 2, name: 'John Doe', email: 'employee@fixy.com', password: 'employee', role: 'employee', status: 'active', hourly_rate: 20 },
  { id: 3, name: 'Jane Smith', email: 'jane@fixy.com', password: 'password123', role: 'employee', status: 'active', hourly_rate: 25 },
];

const mockAttendance = [
  { id: 1, user_id: 2, date: new Date().toISOString().split('T')[0], clock_in: '09:00:00 AM', clock_in_time: Date.now() - 8 * 60 * 60 * 1000, clock_out: null, clock_out_time: null, total_hours: null }
];

const mockLeaves = [
  { id: 1, user_id: 2, type: 'sick', status: 'pending', date_from: '2026-05-01', date_to: '2026-05-02', reason: 'Flu' }
];

const mockPayroll = [];

export const DataProvider = ({ children }) => {
  const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem('fixyUsers')) || mockUsers);
  const [attendance, setAttendance] = useState(() => JSON.parse(localStorage.getItem('fixyAttendance')) || mockAttendance);
  const [leaves, setLeaves] = useState(() => JSON.parse(localStorage.getItem('fixyLeaves')) || mockLeaves);
  const [payroll, setPayroll] = useState(() => JSON.parse(localStorage.getItem('fixyPayroll')) || mockPayroll);

  useEffect(() => localStorage.setItem('fixyUsers', JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem('fixyAttendance', JSON.stringify(attendance)), [attendance]);
  useEffect(() => localStorage.setItem('fixyLeaves', JSON.stringify(leaves)), [leaves]);
  useEffect(() => localStorage.setItem('fixyPayroll', JSON.stringify(payroll)), [payroll]);

  // Actions for leaves
  const addLeave = (leave) => setLeaves([{ ...leave, id: Date.now() }, ...leaves]);
  const updateLeaveStatus = (id, status) => setLeaves(leaves.map(l => l.id === id ? { ...l, status } : l));

  // Actions for attendance
  const clockIn = (user_id) => {
    const today = new Date().toISOString().split('T')[0];
    const existing = attendance.find(a => a.user_id === user_id && a.date === today);
    if (!existing) {
      setAttendance([...attendance, { 
        id: Date.now(), 
        user_id, 
        date: today, 
        clock_in: new Date().toLocaleTimeString(), 
        clock_in_time: Date.now(),
        clock_out: null, 
        clock_out_time: null,
        total_hours: null 
      }]);
      return true; // Success
    }
    return false; // Already clocked in today
  };
  
  const clockOut = (user_id) => {
    const today = new Date().toISOString().split('T')[0];
    const log = attendance.find(a => a.user_id === user_id && a.date === today && !a.clock_out);
    if (log) {
      const outTime = new Date().toLocaleTimeString();
      let total_hours = 8; // fallback
      if (log.clock_in_time) {
        total_hours = ((Date.now() - log.clock_in_time) / (1000 * 60 * 60)).toFixed(2);
      }
      setAttendance(attendance.map(a => a.id === log.id ? { ...a, clock_out: outTime, clock_out_time: Date.now(), total_hours: parseFloat(total_hours) } : a));
      return true;
    }
    return false;
  };

  return (
    <DataContext.Provider value={{ users, setUsers, attendance, setAttendance, leaves, setLeaves, addLeave, updateLeaveStatus, payroll, setPayroll, clockIn, clockOut }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
