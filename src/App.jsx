import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import MyCourses from "./pages/MyCourses";
import Admin from "./pages/Admin";
import AddCourse from "./pages/AddCourse";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";

import ProtectedRoute from "./components/ProtectedRoute";
function App() {

  const [role, setRole] = useState(null);

  const [courses, setCourses] = useState([
  {
    id: 1,
    name: "React",
    description: "Learn React fundamentals including components, hooks, and routing.",
    duration: "8 Weeks",
    instructor: "John Smith"
  },
  {
    id: 2,
    name: "Java",
    description: "Comprehensive Java programming including OOP, collections, and multithreading.",
    duration: "10 Weeks",
    instructor: "David Miller"
  },
  {
    id: 3,
    name: "Python",
    description: "Python programming for beginners including automation and scripting.",
    duration: "6 Weeks",
    instructor: "Sarah Johnson"
  },
  {
    id: 4,
    name: "Data Structures",
    description: "Learn arrays, linked lists, stacks, queues, trees, and algorithms.",
    duration: "9 Weeks",
    instructor: "Michael Brown"
  },
  {
    id: 5,
    name: "Machine Learning",
    description: "Introduction to machine learning algorithms and AI concepts.",
    duration: "12 Weeks",
    instructor: "Emily Davis"
  }
]);

  return (
    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login setRole={setRole} />} />     

        <Route path="/courses" element={<Courses courses={courses} />} />

        <Route path="/courses/:id" element={<CourseDetails courses={courses} />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role={role} allowedRole="admin">
              <Admin />
            </ProtectedRoute>
          }
        >
          <Route
            path="addcourse"
            element={<AddCourse courses={courses} setCourses={setCourses} />}
          />
        </Route>

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role={role} allowedRole="student">
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route path="profile" element={<Profile />} />
          <Route path="mycourses" element={<MyCourses courses={courses} />} />
        </Route>

      </Routes>
    </>
  );
}

export default App;