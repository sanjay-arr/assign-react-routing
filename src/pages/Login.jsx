import { useNavigate } from "react-router-dom";

function Login({ setRole }) {

  const navigate = useNavigate();

  const loginStudent = () =>{
    setRole("student");
    navigate("/dashboard");
  }

  const loginAdmin = () =>{
    setRole("admin");
    navigate("/admin");
  }

  return(
    <div className="container">

      <h2>Login</h2>

      <button onClick={loginStudent}>
        Login as Student
      </button>

      <br/><br/>

      <button onClick={loginAdmin}>
        Login as Admin
      </button>

    </div>
  )
}

export default Login;