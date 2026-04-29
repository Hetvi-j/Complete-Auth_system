import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/login", { email, password });

      localStorage.setItem("accessToken", res.data.accessToken);

      alert("Login successful");
      navigate("/dashboard");

    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px" }}>
      <h2>Login</h2>
      <input onChange={e => setEmail(e.target.value)} placeholder="Email" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />
      <input type="password" onChange={e => setPassword(e.target.value)} placeholder="Password" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />
      <button onClick={handleLogin}  style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}>Login</button>
      <p>
        Forgot Password? <Link to="/forgot-password">Click here</Link>
      </p>
      <p>
        New User? <Link to="/">Register</Link>
      </p>
    </div>
  );
}