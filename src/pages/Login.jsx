import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login Successful!");
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Farmer Login</h2>

        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Enter Username" required />
          <input type="password" placeholder="Enter Password" required />

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;