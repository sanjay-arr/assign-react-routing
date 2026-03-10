import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container">
      <h2>Student Dashboard</h2>

      <nav>
        <Link to="profile">Profile</Link> |{" "}
        <Link to="mycourses">My Courses</Link>
      </nav>

      <hr />

      <Outlet />
    </div>
  );
}

export default Dashboard;