import { useNavigate } from "react-router-dom";

function ResidentDashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Resident Dashboard</h2>
      
      <button 
        onClick={() => navigate("/resident-booking")} 
        style={{ margin: "10px", padding: "10px" }}
      >
        Book a Service
      </button>

      <button 
        onClick={() => navigate("/resident-my-bookings")} 
        style={{ margin: "10px", padding: "10px" }}
      >
        My Bookings
      </button>
    </div>
  );
}

export default ResidentDashboard;
