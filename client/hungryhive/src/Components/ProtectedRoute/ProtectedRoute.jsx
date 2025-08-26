import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem('token'); // Retrieve JWT token

  if (!token) {
    // If no token, redirect to login
    return <Navigate to="/login" replace />;
  }

  try {
    // Decode the token (you can use jwt-decode library if needed)
    const payload = JSON.parse(atob(token.split('.')[1])); // Base64 decode the payload
    const userRole = payload.role; // Get user role from the token

    if (allowedRoles.includes(userRole)) {
      // If role matches, allow access
      return <Outlet />;
    } else {
      // Redirect unauthorized users
      return <Navigate to="/login" replace />;
    }
  } catch (err) {
    console.error('Invalid token:', err);
    // Redirect to login if token is invalid
    return <Navigate to="/login" replace />;
  }
}

export default ProtectedRoute;
