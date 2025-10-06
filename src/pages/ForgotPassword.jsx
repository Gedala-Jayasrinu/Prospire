import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../axiosInstance';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axiosInstance.post('/auth/forgot-password', { email });
      setMessage(res.data);
      setIsSuccess(true);
    } catch (err) {
      setMessage(err.response?.data || 'Request failed');
      setIsSuccess(false);
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <h2 className="forgot-password-title">Forgot Password?</h2>
        <p className="forgot-password-subtitle">Enter your email to reset your password</p>
        {message && (
          <div className={isSuccess ? 'success-message' : 'error-message'}>
            {message}
          </div>
        )}
        <form onSubmit={handleSubmit} className="forgot-password-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary">Send Reset Link</button>
        </form>
        <div className="forgot-password-links">
          <Link to="/login" className="link">Back to Login</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;