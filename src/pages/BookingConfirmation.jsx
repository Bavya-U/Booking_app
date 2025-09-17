import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "../firebase.js";

const BookingConfirmation = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(null);
  const [serviceName, setServiceName] = useState("");
  const [user, setUser] = useState(null);

  // 1) protect page: require login
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) {
        navigate("/login");
      } else {
        setUser(u);
      }
    });
    return () => unsub();
  }, [navigate]);

  // 2) fetch booking + service name
  useEffect(() => {
    const fetchBooking = async () => {
      if (!bookingId) return;
      try {
        setLoading(true);
        const bookingRef = doc(db, "bookings", bookingId);
        const bookingSnap = await getDoc(bookingRef);

        if (!bookingSnap.exists()) {
          alert("Booking not found");
          navigate(-1);
          return;
        }

        const bookingData = bookingSnap.data();

        // If you want only owner (or admin) to view:
        if (user && bookingData.user_id && bookingData.user_id !== user.uid) {
          // optional: block non-owners
          // alert("You are not allowed to view this booking");
          // navigate(-1);
          // return;
          // For now we let them view but you can enable the block above.
        }

        setBooking(bookingData);

        // fetch service name for display (if service_id stored)
        if (bookingData.service_id) {
          const serviceRef = doc(db, "services", bookingData.service_id);
          const serviceSnap = await getDoc(serviceRef);
          if (serviceSnap.exists()) setServiceName(serviceSnap.data().name || "");
        }
      } catch (err) {
        console.error(err);
        alert("Failed to load booking. See console.");
      } finally {
        setLoading(false);
      }
    };

    // ensure we fetch after we know user auth state (optional)
    fetchBooking();
  }, [bookingId, user, navigate]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (!booking) return null;

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(bookingId);
      alert("Booking ID copied to clipboard");
    } catch {
      alert("Copy failed");
    }
  };

  const handlePrint = () => window.print();

  return (
    <div style={{ maxWidth: 680, margin: "2rem auto", padding: "1.5rem", border: "1px solid #eee", borderRadius: 8 }}>
      <h2 style={{ marginTop: 0 }}>Booking Confirmed ✅</h2>

      <div style={{ marginBottom: 12 }}>
        <strong>Booking ID:</strong>{" "}
        <span style={{ fontFamily: "monospace", background: "#f5f5f5", padding: "2px 6px", borderRadius: 4 }}>
          {bookingId}
        </span>
        {"  "}
        <button onClick={copyId} style={{ marginLeft: 8, padding: "4px 8px" }}>Copy ID</button>
        <button onClick={handlePrint} style={{ marginLeft: 8, padding: "4px 8px" }}>Print</button>
      </div>

      <div style={{ lineHeight: 1.6 }}>
        <p><strong>Name:</strong> {booking.customerName || "—"}</p>
        <p><strong>Email:</strong> {booking.email || "—"}</p>
        <p><strong>Phone:</strong> {booking.phone || "—"}</p>
        <p><strong>Service:</strong> {serviceName || booking.service_id}</p>
        <p><strong>Date:</strong> {booking.date}</p>
        <p><strong>Time Slot:</strong> {booking.slot}</p>
      </div>

      <div style={{ marginTop: 18 }}>
        <button onClick={() => navigate("/resident-dashboard")} style={{ padding: "6px 12px" }}>
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default BookingConfirmation;





// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { doc, getDoc } from "firebase/firestore";
// import { db } from "../firebase.js";

// const BookingConfirmation = () => {
//   const { bookingId } = useParams();
//   const [booking, setBooking] = useState(null);

//   useEffect(() => {
//     const fetchBooking = async () => {
//       const docRef = doc(db, "bookings", bookingId);
//       const docSnap = await getDoc(docRef);
//       if (docSnap.exists()) {
//         setBooking(docSnap.data());
//       } else {
//         alert("Booking not found!");
//       }
//     };
//     fetchBooking();
//   }, [bookingId]);

//   if (!booking) return <p>Loading...</p>;

//   return (
//     <div style={{ maxWidth: "500px", margin: "auto", padding: "2rem" }}>
//       <h2>Booking Confirmed!</h2>
//       <p><strong>Booking ID:</strong> {bookingId}</p>
//       <p><strong>Name:</strong> {booking.customerName}</p>
//       <p><strong>Email:</strong> {booking.email}</p>
//       <p><strong>Phone:</strong> {booking.phone}</p>
//       <p><strong>Service:</strong> {booking.service_id}</p>
//       <p><strong>Date:</strong> {booking.date}</p>
//       <p><strong>Time Slot:</strong> {booking.slot}</p>
//     </div>
//   );
// };

// export default BookingConfirmation;
