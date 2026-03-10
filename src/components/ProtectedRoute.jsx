import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role, allowedRole }) {

  if (!role) {
    return <Navigate to="/login" />;
  }

  if (role !== allowedRole) {
    return <h2>Unauthorized Access</h2>;
  }

  return children;
}

export default ProtectedRoute;