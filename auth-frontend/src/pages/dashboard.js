
import { useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  const getProfile = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      const res = await API.get("/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(res.data.user);
    } catch (error) {
      alert("Unauthorized user");
    }
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    window.location.href = "/login";
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px" }}>
      <h2>Dashboard</h2>

      <button onClick={getProfile} style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}>Get Profile</button>

      {user && (
        <div style={{ width: "100%", padding: "8px", marginBottom: "10px" }}>
          <p><b>ID:</b> {user.id}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Email Verified:</b> {String(user.email_verified)}</p>

          <button
            onClick={logout}
            style={{ marginTop: "10px", background: "red", color: "white" }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}