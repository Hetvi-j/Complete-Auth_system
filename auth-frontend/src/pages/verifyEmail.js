import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("Verifying your email...");
  const [error, setError] = useState("");
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await API.post("/verify-email", {});
        setMessage(res.data.message);
        setIsVerified(true);
        setTimeout(() => navigate("/login"), 2000);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Email verification failed. The link may have expired."
        );
      }
    };

    verifyEmail();
  }, [navigate]);

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", textAlign: "center" }}>
      <h2>Email Verification</h2>

      {error && (
        <div style={{ color: "red", padding: "10px", backgroundColor: "#ffe6e6", borderRadius: "4px" }}>
          <p>{error}</p>
          <button
            onClick={() => navigate("/register")}
            style={{
              padding: "8px 16px",
              backgroundColor: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Back to Register
          </button>
        </div>
      )}

      {isVerified && (
        <div style={{ color: "green", padding: "10px", backgroundColor: "#e6ffe6", borderRadius: "4px" }}>
          <p>{message}</p>
          <p>Redirecting to login...</p>
        </div>
      )}

      {!isVerified && !error && (
        <div style={{ padding: "20px" }}>
          <p>{message}</p>
          <div style={{ marginTop: "20px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                border: "4px solid #007bff",
                borderTop: "4px solid transparent",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
                margin: "0 auto",
              }}
            />
          </div>
          <style>
            {`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}
          </style>
        </div>
      )}
    </div>
  );
}