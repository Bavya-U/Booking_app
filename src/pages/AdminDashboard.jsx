import React from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", padding: "1rem" }}>
      <h2>Admin Dashboard</h2>
      
      <button onClick={() => navigate("/admin-slot-management")} style={{ display: "block", margin: "1rem 0" }}>
        Manage Slots
      </button>

      <button onClick={() => navigate("/admin-service-management")} style={{ display: "block", margin: "1rem 0" }}>
        Manage Services
      </button>

      <button onClick={() => navigate("/admin-bookings")} style={{ display: "block", margin: "1rem 0" }}>
        View All Bookings
      </button>
    </div>
  );
};

export default AdminDashboard;
