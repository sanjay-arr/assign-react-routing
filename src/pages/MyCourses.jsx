import React from "react";

function MyCourses({ courses }) {

  return (
    <div className="container">

      <h2>My Courses</h2>

      {courses.length === 0 ? (
        <p>No courses available</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course.id}>
              {course.name}
            </li>
          ))}
        </ul>
      )}

    </div>
  );
}

export default MyCourses;