import { useParams } from "react-router-dom";

function CourseDetails({ courses }) {

  const { id } = useParams();

  const course = courses.find(c => c.id === parseInt(id));

  if(!course){
    return <h2>Course Not Found</h2>;
  }

  return(
    <div className="container">

      <div className="course-details">

        <h2>{course.name}</h2>

        <p><b>Description:</b> {course.description}</p>

        <p><b>Duration:</b> {course.duration}</p>

        <p><b>Instructor:</b> {course.instructor}</p>

      </div>

    </div>
  );
}

export default CourseDetails;