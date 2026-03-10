import React from "react";
import { Link, Outlet } from "react-router-dom";

function Admin() {
  return (
    <div>
      <h2>Admin Panel</h2>

      <nav>
        <Link to="addcourse">Add Course</Link>
      </nav>

      <Outlet />
    </div>
  );
}

export default Admin;