import React, { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Navigate } from 'react-router-dom';
import { loginStart, loginSuccess } from '../authSlice';
import Input from '../../../components/common/Input/Input';
import Button from '../../../components/common/Button/Button';
import ParallaxBackground from '../../../components/Parallax/ParallaxBackground';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useSelector((s) => s.auth);
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('admin@urbanharvest.com');
  const [password, setPassword] = useState('password123');
  const [fullName, setFullName] = useState('');
  const pageRef = useRef(null);

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginStart());
    setTimeout(() => {
      dispatch(loginSuccess(email));
      navigate('/dashboard');
    }, 700);
  };

  return (
    <div className="login-page parallax-wrap" ref={pageRef}>
      <ParallaxBackground />
      <div className="login-left">
        <div className="login-brand">
          <div className="icon"><span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span></div>
          <div>
            <div className="name">Urban Harvest Systems</div>
            <div className="text-muted" style={{ fontSize: 12 }}>Sustainable farming, smarter management</div>
          </div>
        </div>

        <div className="login-card">
          <h1>{mode === 'signin' ? 'Welcome Back' : 'Create Account'}</h1>
          <p className="subtitle">
            {mode === 'signin' ? 'Sign in to manage your farm operations' : 'Join Urban Harvest in under a minute'}
          </p>

          <div className="login-tabs">
            <button
              type="button"
              className={mode === 'signin' ? 'active' : ''}
              onClick={() => setMode('signin')}
            >Sign In</button>
            <button
              type="button"
              className={mode === 'signup' ? 'active' : ''}
              onClick={() => setMode('signup')}
            >Sign Up</button>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === 'signup' && (
              <Input
                label="Full Name"
                icon="fas fa-user"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jane Doe"
                required
              />
            )}

            <Input
              label="Email Address"
              icon="fas fa-envelope"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@farm.com"
              required
            />

            <Input
              label="Password"
              icon="fas fa-lock"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              togglePassword
              required
            />

            {mode === 'signin' && (
              <div className="between">
                <label className="row" style={{ fontWeight: 500, color: 'var(--text-muted)' }}>
                  <input type="checkbox" defaultChecked style={{ accentColor: 'var(--primary)' }} /> Stay signed in
                </label>
                <a href="#" onClick={(e) => e.preventDefault()}>Forgot password?</a>
              </div>
            )}

            <Button
              variant="primary"
              block
              type="submit"
              iconRight={loading ? 'fas fa-spinner fa-spin' : 'fas fa-arrow-right'}
            >
              {loading ? 'Signing in...' : (mode === 'signin' ? 'Sign In to Dashboard' : 'Create Account')}
            </Button>
          </form>

          <div className="center text-muted mt-24" style={{ fontSize: 12 }}>
            © 2026 Urban Harvest Systems. All rights reserved.
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-hero">
          <h2>Grow smarter. Harvest happier.</h2>
          <p>Manage products, orders, and customers across all your urban farms from a single, focused dashboard.</p>
          <div className="stats">
            <div className="stat"><div className="n">1.2K+</div><div className="l">Orders / mo</div></div>
            <div className="stat"><div className="n">340+</div><div className="l">Farms</div></div>
            <div className="stat"><div className="n">98%</div><div className="l">On-time</div></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
