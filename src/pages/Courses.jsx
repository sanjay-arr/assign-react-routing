import { Link } from "react-router-dom";

function Courses({ courses }) {
  return (
    <div className="container">

      <h2>Courses</h2>

      {courses.map((course) => (
        <div key={course.id} className="course-card">
          <Link to={`/courses/${course.id}`}>
            {course.name}
          </Link>
        </div>
      ))}

    </div>
  );
}

export default Courses;