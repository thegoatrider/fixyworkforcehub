import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (login(email, password)) {
      navigate('/');
    } else {
      setError('Invalid credentials');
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
        
        <div className="mt-6 text-sm text-muted text-center flex flex-col gap-2">
          <p>Demo Admin: admin@fixy.com / admin</p>
          <p>Demo Employee: employee@fixy.com / employee</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
