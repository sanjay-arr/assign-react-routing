import { useState } from "react";

function AddCourse({ courses, setCourses }) {

  const [courseName, setCourseName] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [instructor, setInstructor] = useState("");

  const handleAddCourse = () => {

    if (!courseName) {
      alert("Please enter course name");
      return;
    }

    const newCourse = {
      id: courses.length + 1,
      name: courseName,
      description: description,
      duration: duration,
      instructor: instructor
    };

    setCourses([...courses, newCourse]);

    setCourseName("");
    setDescription("");
    setDuration("");
    setInstructor("");

    alert("Course Added Successfully!");
  };

  return (
    <div className="container">

      <h2>Add New Course</h2>

      <input
        type="text"
        placeholder="Course Name"
        value={courseName}
        onChange={(e) => setCourseName(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Course Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Duration (Example: 8 Weeks)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Instructor Name"
        value={instructor}
        onChange={(e) => setInstructor(e.target.value)}
      />

      <br /><br />

      <button onClick={handleAddCourse}>
        Add Course
      </button>

    </div>
  );
}

export default AddCourse;