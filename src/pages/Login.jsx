import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../axiosInstance';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted:', form);
    setError('');
    try {
      const loginRes = await axiosInstance.post('/auth/login', form);
      console.log('Login response data:', loginRes.data);
      localStorage.setItem('jwtToken', loginRes.data.token);
      const token = localStorage.getItem('jwtToken');
      console.log('Stored token:', token);
      if (!token) {
        throw new Error('Failed to save token');
      }

      let role = '';
      if (loginRes.data.role) {
        role = loginRes.data.role.toString().toUpperCase();
        console.log('Role from response:', loginRes.data.role);
      } else {
        console.warn('No role field in response:', loginRes.data);
        setError('No user role provided by backend. Contact support.');
        return;
      }

      console.log('Extracted Role:', role);
      console.log('Available keys in loginRes.data:', Object.keys(loginRes.data));

      if (role === 'CLIENT') {
        console.log('Navigating to /client/dashboard');
        navigate('/client/dashboard', { replace: true });
      } else if (role === 'FREELANCER') {
        console.log('Navigating to /freelancer/dashboard');
        navigate('/freelancer/dashboard', { replace: true });
      } else {
        console.warn('Unknown role:', role);
        setError(`Invalid user role: "${role}". Please check backend response.`);
      }
    } catch (err) {
      console.error('Login error:', err.response || err.message);
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Login to your account</p>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn-primary">Login</button>
        </form>
        <div className="login-links">
          <Link to="/register" className="link">Don't have an account? Register</Link>
          <Link to="/forgot-password" className="link">Forgot Password?</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;