import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        localStorage.setItem('adminToken', data.data.accessToken);
        navigate('/admin');
      } else {
        setError(data.message || 'Invalid credentials');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Failed to connect to server');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen flex items-center justify-center p-4">
      <div className="glass-panel p-8 md:p-12 rounded-3xl luxury-shadow max-w-md w-full border border-white/20 backdrop-blur-xl">
        <div className="text-center mb-8">
          <span className="material-symbols-outlined text-primary text-4xl mb-2">lock</span>
          <h1 className="font-display-lg text-headline-md text-primary">Admin Access</h1>
          <p className="text-on-surface-variant font-body-md mt-2">Sign in to manage CCK Overnight Stay</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block font-label-md text-primary mb-2">Admin Email</label>
            <input 
              type="email" 
              required
              className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-secondary transition-all text-on-surface font-body-md mb-4"
              placeholder="admin@cckovernightstay.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label className="block font-label-md text-primary mb-2">Admin Password</label>
            <input 
              type="password" 
              required
              className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-secondary transition-all text-on-surface font-body-md"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="text-error font-caption mt-2">{error}</p>}
          </div>
          
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-primary text-on-primary py-4 rounded-xl font-label-md hover:shadow-lg transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {isLoading ? 'Authenticating...' : 'Authenticate'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
