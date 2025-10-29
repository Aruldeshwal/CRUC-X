"use client";

import * as React from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  // Check for the presence of the JWT token
  const token = localStorage.getItem('token'); 

  if (!token) {
    // If no token is found, redirect them to the login page.
    return <Navigate to="/login" replace />;
  }

  // If the token exists, grant access to the requested component (e.g., Dashboard)
  return <>{children}</>;
};

export default ProtectedRoute;