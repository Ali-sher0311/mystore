import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const currentRole = localStorage.getItem("role");

  if (currentRole !== role) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;