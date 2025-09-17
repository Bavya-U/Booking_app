import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { collection, getDocs, query, where, doc, getDoc, deleteDoc } from "firebase/firestore";

const ResidentMyBookings = () => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Watch auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u) {
        setBookings([]);
      }
    });
    return () => unsub();
  }, []);

  // Fetch bookings of logged in user
  useEffect(() => {
    const fetchBookings = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const q = query(collection(db, "bookings"), where("user_id", "==", user.uid));
        const snap = await getDocs(q);

        const data = await Promise.all(
          snap.docs.map(async (d) => {
            const booking = { id: d.id, ...d.data() };
            // fetch service name
            if (booking.service_id) {
              const serviceRef = doc(db, "services", booking.service_id);
              const serviceSnap = await getDoc(serviceRef);
              if (serviceSnap.exists()) booking.serviceName = serviceSnap.data().name;
            }
            return booking;
          })
        );

        setBookings(data);
      } catch (err) {
        console.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  // Cancel booking
  const cancelBooking = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;
    try {
      await deleteDoc(doc(db, "bookings", id));
      setBookings((prev) => prev.filter((b) => b.id !== id));
      alert("Booking cancelled");
    } catch (err) {
      alert("Cancel failed");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 800, margin: "2rem auto", padding: "1rem" }}>
      <h2>My Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <table width="100%" border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
          <thead style={{ background: "#f5f5f5" }}>
            <tr>
              <th>Booking ID</th>
              <th>Service</th>
              <th>Date</th>
              <th>Slot</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.serviceName || b.service_id}</td>
                <td>{b.date}</td>
                <td>{b.slot}</td>
                <td>
                  <button onClick={() => cancelBooking(b.id)} style={{ padding: "4px 8px" }}>
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ResidentMyBookings;
