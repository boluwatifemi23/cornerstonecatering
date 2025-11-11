import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  // If still checking the cookie/session
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-white text-lg">
        Checking authentication...
      </div>
    );
  }

  // If not authenticated, redirect to landing page
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Otherwise, render the protected page
  return children;
};

export default ProtectedRoute;
