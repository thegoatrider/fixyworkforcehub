import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      if (err.message.includes('Email not confirmed')) {
        setError('Login failed: Email not confirmed. Please confirm the user in Supabase dashboard or disable email confirmation in Auth settings.');
      } else if (err.message.includes('Invalid login credentials')) {
        setError('Login failed: Invalid email or password.');
      } else {
        setError('Login error: ' + err.message);
      }
    }
  };

  return (
    <div className="flex items-center justify-center" style={{ minHeight: '100vh', width: '100vw', backgroundColor: 'var(--bg-color)' }}>
      <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="text-2xl font-bold mb-2 text-center" style={{ color: 'var(--primary)' }}>Fixy Workforce Hub</h2>
        <p className="text-muted text-center mb-6">Login to your account</p>
        
        {error && <div className="badge danger mb-4 w-full" style={{ padding: '0.75rem', textAlign: 'center', borderRadius: 'var(--radius-md)' }}>{error}</div>}
        
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="font-semibold text-sm mb-2 block">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input" required />
          </div>
          <div>
            <label className="font-semibold text-sm mb-2 block">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="input" required />
          </div>
          <button type="submit" className="mt-4 w-full" style={{ padding: '0.75rem' }}>Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
