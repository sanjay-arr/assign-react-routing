import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: "#2c3e50", padding: "15px" }}>
      
      <NavLink to="/" style={{ marginRight: "20px", color: "white" }}>
        Home
      </NavLink>

      <NavLink to="/about" style={{ marginRight: "20px", color: "white" }}>
        About
      </NavLink>

      <NavLink to="/courses" style={{ marginRight: "20px", color: "white" }}>
        Courses
      </NavLink>

      <NavLink to="/login" style={{ color: "white" }}>
        Login
      </NavLink>

    </nav>
  );
}

export default Navbar;