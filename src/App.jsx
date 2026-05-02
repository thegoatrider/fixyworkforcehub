import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import Login from './pages/Login';
import EmployeeLayout from './layouts/EmployeeLayout';
import AdminLayout from './layouts/AdminLayout';

import EmployeeDashboard from './pages/employee/Dashboard';
import LeavePage from './pages/employee/LeavePage';
import Performance from './pages/employee/Performance';

import AdminDashboard from './pages/admin/Dashboard';
import Employees from './pages/admin/Employees';
import LeaveManagement from './pages/admin/LeaveManagement';
import Payroll from './pages/admin/Payroll';
import Productivity from './pages/admin/Productivity';

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
};

const RoleRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (user.role === 'admin') return <Navigate to="/admin" />;
  return <Navigate to="/employee" />;
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<RoleRedirect />} />
            
            {/* Employee Routes */}
            <Route path="/employee" element={<ProtectedRoute role="employee"><EmployeeLayout /></ProtectedRoute>}>
              <Route index element={<EmployeeDashboard />} />
              <Route path="leave" element={<LeavePage />} />
              <Route path="performance" element={<Performance />} />
            </Route>
            
            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
              <Route index element={<AdminDashboard />} />
              <Route path="employees" element={<Employees />} />
              <Route path="leaves" element={<LeaveManagement />} />
              <Route path="payroll" element={<Payroll />} />
              <Route path="productivity" element={<Productivity />} />
            </Route>
          </Routes>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
