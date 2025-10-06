import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('jwtToken');
  console.log('PrivateRoute token check:', token); // Debug
  if (!token) {
    console.warn('No token found, redirecting to /login');
    return <Navigate to="/login" />;
  }
  return children;
};

export default PrivateRoute;