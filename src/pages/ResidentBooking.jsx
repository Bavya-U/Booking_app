import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase.js";
import { collection, getDocs, addDoc, query, where, doc, setDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const ResidentBooking = () => {
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [timeSlots, setTimeSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // ✅ Get user email from Firebase Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) setEmail(user.email);
      else setEmail(""); 
    });
    return () => unsubscribe(); 
  }, []);

  // ✅ Fetch services
  useEffect(() => {
    const fetchServices = async () => {
      const snapshot = await getDocs(collection(db, "services"));
      setServices(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };
    fetchServices();
  }, []);

  // ✅ Fetch available time slots
  useEffect(() => {
    const fetchSlots = async () => {
      if (!selectedService || !selectedDate) return;

      const q = query(
        collection(db, "time_slots"),
        where("service_id", "==", selectedService),
        where("date", "==", selectedDate),
        where("isBooked", "==", false)
      );

      const snapshot = await getDocs(q);
      const slots = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      console.log("Slots found:", slots); // 🔍 Debugging
      setTimeSlots(slots);
    };
    fetchSlots();
  }, [selectedService, selectedDate]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!selectedService || !selectedDate || !selectedSlot) {
      alert("Please select service, date, and slot!");
      return;
    }

    try {
      // ✅ Add booking
      const docRef = await addDoc(collection(db, "bookings"), {
        user_id: auth.currentUser.uid,
        service_id: selectedService,
        date: selectedDate,
        slot: selectedSlot,
        customerName: name,
        email,
        phone,
      });

      // ✅ Mark slot as booked
      const slotDoc = timeSlots.find((s) => s.slot === selectedSlot);
      if (slotDoc) {
        await setDoc(doc(db, "time_slots", slotDoc.id), { ...slotDoc, isBooked: true });
      }

      alert("Booking Successful!");
      navigate(`/booking-confirmation/${docRef.id}`);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto", padding: "2rem" }}>
      <h2>Book a Service</h2>
      <form onSubmit={handleBooking}>
        {/* Service dropdown */}
        <select
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
        >
          <option value="">Select Service</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name ? s.name.trim() : "No Name"}
            </option>
          ))}
        </select>

        {/* Date */}
        {/* <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
        /> */}
<DatePicker
  selected={selectedDate ? new Date(selectedDate) : null}
  onChange={(date) => setSelectedDate(date.toISOString().split("T")[0])}
/>
        {/* Time Slot dropdown */}
        <select
          value={selectedSlot}
          onChange={(e) => setSelectedSlot(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
        >
          <option value="">Select Time Slot</option>
          {timeSlots.length > 0 ? (
            timeSlots.map((slot) => (
              <option key={slot.id} value={slot.slot}>
                {slot.slot}
              </option>
            ))
          ) : (
            <option value="">No slots available</option>
          )}
        </select>

        {/* Name */}
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          readOnly
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem", backgroundColor: "#f0f0f0" }}
        />

        {/* Phone */}
        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
        />

        <button type="submit" style={{ padding: "0.5rem 1rem" }}>
          Book Now
        </button>
      </form>
    </div>
  );
};

export default ResidentBooking;





// import React, { useEffect, useState } from "react";
// import { auth, db } from "../firebase.js";
// import { collection, getDocs, addDoc, query, where } from "firebase/firestore";
// import { onAuthStateChanged } from "firebase/auth";
// import { doc, setDoc } from "firebase/firestore";

// const ResidentBooking = () => {
//   const [services, setServices] = useState([]);
//   console.log(services)
//   const [selectedService, setSelectedService] = useState("");
//   console.log(selectedService)
//   const [selectedDate, setSelectedDate] = useState("");
//   console.log(selectedDate)
//   const [timeSlots, setTimeSlots] = useState([]);
//   console.log(timeSlots)
//   const [selectedSlot, setSelectedSlot] = useState("");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState(auth.currentUser.email);
//   const [phone, setPhone] = useState("");

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       if (user) setEmail(user.email);
//       else setEmail(""); // user logout or null
//     });
//     return () => unsubscribe(); // cleanup listener
//   }, []);
//   // Fetch services
//   useEffect(() => {
//     const fetchServices = async () => {
//       const snapshot = await getDocs(collection(db, "services"));
//       setServices(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
//     };
//     fetchServices();
//   }, []);

//   // Fetch available time slots when service + date selected
//   useEffect(() => {
//     const fetchSlots = async () => {
//       if (!selectedService || !selectedDate) return;
//      const q = query(
//   collection(db, "time_slots"),
//   where("service_id", "==", selectedService),
//   where("date", "==", selectedDate),
//   where("isBooked", "==", false)
// );
//       const snapshot = await getDocs(q);
//       setTimeSlots(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
//     };
//     fetchSlots();
//   }, [selectedService, selectedDate]);

//   const handleBooking = async (e) => {
//     e.preventDefault();
//     if (!selectedService || !selectedDate || !selectedSlot) {
//       alert("Please select service, date, and slot!");
//       return;
//     }

//     try {
//       // Add booking
//       await addDoc(collection(db, "bookings"), {
//         user_id: auth.currentUser.uid,
//         service_id: selectedService,
//         date: selectedDate,
//         slot: selectedSlot,
//         customerName: name,
//         email,
//         phone,
//       });

//       // Mark slot as booked
//       const slotDoc = timeSlots.find((s) => s.slot === selectedSlot);
//       await setDoc(doc(db, "time_slots", slotDoc.id), { ...slotDoc, isBooked: true });

//       alert("Booking Successful!");
//       // reset form
//       setSelectedService("");
//       setSelectedDate("");
//       setSelectedSlot("");
//       setName("");
//       setPhone("");
//       navigate(`/booking-confirmation/${docRef.id}`);
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   return (
//     <div style={{ maxWidth: "500px", margin: "auto", padding: "2rem" }}>
//       <h2>Book a Service</h2>
//       <form onSubmit={handleBooking}>
//         <select
//           value={selectedService}
//           onChange={(e) => setSelectedService(e.target.value)}
//           required
//           style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
//         >
//           <option value="">Select Service</option>
//           {services.map((s) => (
//   <option key={s.id} value={s.id}>
//     {s.name ? s.name.trim() : "No Name"}
//   </option>
// ))}
//         </select>

//         <input
//           type="date"
//           value={selectedDate}
//           onChange={(e) => setSelectedDate(e.target.value)}
//           required
//           style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
//         />

//         <select
//           value={selectedSlot}
//           onChange={(e) => setSelectedSlot(e.target.value)}
//           required
//           style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
//         >
//           <option value="">Select Time Slot</option>
//           {timeSlots.map((slot) => (
//             <option key={slot.id} value={slot.slot}>
//               {slot.slot}
//             </option>
//           ))}
//         </select>

//         <input
//           type="text"
//           placeholder="Your Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//           style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
//         />

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           readOnly
//           style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem", backgroundColor: "#f0f0f0" }}
//         />

//         <input
//           type="text"
//           placeholder="Phone"
//           value={phone}
//           onChange={(e) => setPhone(e.target.value)}
//           required
//           style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
//         />

//         <button type="submit" style={{ padding: "0.5rem 1rem" }}>
//           Book Now
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ResidentBooking;
