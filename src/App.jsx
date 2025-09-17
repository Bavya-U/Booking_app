import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ResidentDashboard from "./pages/ResidentDashboard";
import ResidentBooking from "./pages/ResidentBooking";
import BookingConfirmation from "./pages/BookingConfirmation";
import ResidentMyBookings from "./pages/ResidentMyBookings";
import AdminSlotManagement from "./pages/AdminSlotManagement";
import AdminServiceManagement from "./pages/AdminServiceManagement";
import AdminAllBookings from "./pages/AdminAllBooking";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/resident-dashboard" element={<ResidentDashboard />} />
        <Route path="/resident-booking" element={<ResidentBooking />} />   
        <Route path="/booking-confirmation/:bookingId" element={<BookingConfirmation />} />
        <Route path="/resident-my-bookings" element={<ResidentMyBookings />} />
        <Route path="/admin-slot-management" element={<AdminSlotManagement />} />
        <Route path="/admin-service-management" element={<AdminServiceManagement />} />
        <Route path="/admin-bookings" element={<AdminAllBookings />} />

      </Routes>
    </Router>
  );
}

export default App;
