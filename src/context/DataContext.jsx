import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [payroll, setPayroll] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch users (only if admin)
      if (user.role === 'admin') {
        const { data: usersData } = await supabase.from('profiles').select('*');
        setUsers(usersData || []);
      }

      // Fetch attendance
      const attQuery = supabase.from('attendance').select('*').order('date', { ascending: false });
      if (user.role !== 'admin') attQuery.eq('user_id', user.id);
      const { data: attData } = await attQuery;
      setAttendance(attData || []);

      // Fetch leaves
      const leavesQuery = supabase.from('leaves').select('*').order('created_at', { ascending: false });
      if (user.role !== 'admin') leavesQuery.eq('user_id', user.id);
      const { data: leavesData } = await leavesQuery;
      setLeaves(leavesData || []);

      // Fetch payroll
      const payrollQuery = supabase.from('payroll').select('*').order('period_end', { ascending: false });
      if (user.role !== 'admin') payrollQuery.eq('user_id', user.id);
      const { data: payrollData } = await payrollQuery;
      setPayroll(payrollData || []);

    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Actions for leaves
  const addLeave = async (leave) => {
    const { data, error } = await supabase
      .from('leaves')
      .insert([{ ...leave, user_id: user.id }])
      .select();
    if (!error && data) setLeaves([data[0], ...leaves]);
    return { data, error };
  };

  const updateLeaveStatus = async (id, status) => {
    const { error } = await supabase
      .from('leaves')
      .update({ status })
      .eq('id', id);
    if (!error) setLeaves(leaves.map(l => l.id === id ? { ...l, status } : l));
    return { error };
  };

  // Actions for attendance
  const clockIn = async (user_id) => {
    const today = new Date().toISOString().split('T')[0];
    // Check if already clocked in today
    const { data: existing } = await supabase
      .from('attendance')
      .select('*')
      .eq('user_id', user_id)
      .eq('date', today)
      .is('clock_out', null)
      .single();

    if (!existing) {
      const { data, error } = await supabase
        .from('attendance')
        .insert([{ 
          user_id, 
          date: today, 
          clock_in: new Date().toLocaleTimeString(), 
          clock_in_time: Date.now()
        }])
        .select();
      
      if (!error && data) setAttendance([data[0], ...attendance]);
      return true;
    }
    return false;
  };
  
  const clockOut = async (user_id) => {
    const today = new Date().toISOString().split('T')[0];
    const { data: log } = await supabase
      .from('attendance')
      .select('*')
      .eq('user_id', user_id)
      .eq('date', today)
      .is('clock_out', null)
      .single();

    if (log) {
      const outTime = new Date().toLocaleTimeString();
      const outTimestamp = Date.now();
      let total_hours = 8;
      if (log.clock_in_time) {
        total_hours = parseFloat(((outTimestamp - log.clock_in_time) / (1000 * 60 * 60)).toFixed(2));
      }

      const { error } = await supabase
        .from('attendance')
        .update({ 
          clock_out: outTime, 
          clock_out_time: outTimestamp, 
          total_hours 
        })
        .eq('id', log.id);

      if (!error) {
        setAttendance(attendance.map(a => a.id === log.id ? { ...a, clock_out: outTime, clock_out_time: outTimestamp, total_hours } : a));
        return true;
      }
    }
    return false;
  };

  const removeEmployee = async (id) => {
    // Supabase will handle related data via ON DELETE CASCADE if set up correctly
    const { error } = await supabase
      .from('profiles')
      .delete()
      .eq('id', id);
    
    if (!error) {
      setUsers(users.filter(u => u.id !== id));
      return true;
    }
    return false;
  };

  const updateEmployeeStatus = async (id, status) => {
    const { error } = await supabase
      .from('profiles')
      .update({ status })
      .eq('id', id);
    
    if (!error) {
      setUsers(users.map(u => u.id === id ? { ...u, status } : u));
      return true;
    }
    return false;
  };

  return (
    <DataContext.Provider value={{ 
      users, setUsers, 
      attendance, setAttendance, 
      leaves, setLeaves, 
      addLeave, updateLeaveStatus, 
      payroll, setPayroll, 
      clockIn, clockOut,
      removeEmployee, updateEmployeeStatus,
      loading
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
