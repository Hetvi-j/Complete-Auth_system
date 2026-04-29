// import API from "../services/api";

// export default function Profile() {
//   const handleLogout = async () => {
//     try {
//       await API.post("/logout");

//       localStorage.removeItem("accessToken");

//       alert("Logged out successfully");

//       window.location.href = "/login";
//     } catch (error) {
//       alert("Logout failed");
//     }
//   };

//   return (
//     <div className="profile-container">
//       <div className="profile-card">
//         <h2>User Profile</h2>

//         <p><b>Email:</b> user@example.com</p>

//         <button className="logout-btn" onClick={handleLogout}>
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import API from "../services/api";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("accessToken");

        const res = await API.get("/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(res.data.user); // 🔥 THIS updates UI
      } catch (err) {
        console.log(err);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Profile</h2>

        {user ? (
          <>
            <p><b>ID:</b> {user.id}</p>
            <p><b>Email:</b> {user.email}</p>
          </>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}