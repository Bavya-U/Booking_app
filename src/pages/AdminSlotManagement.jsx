import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs, addDoc, deleteDoc, doc, query, where } from "firebase/firestore";

const AdminSlotManagement = () => {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [slots, setSlots] = useState([]);

  // Fetch all services
  useEffect(() => {
    const fetchServices = async () => {
      const snap = await getDocs(collection(db, "services"));
      setServices(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchServices();
  }, []);

  // Fetch slots for selected service & date
  useEffect(() => {
    const fetchSlots = async () => {
      if (!selectedService || !date) return;
      const q = query(
        collection(db, "time_slots"),
        where("service_id", "==", selectedService),
        where("date", "==", date)
      );
      const snap = await getDocs(q);
      setSlots(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchSlots();
  }, [selectedService, date]);

  const addSlot = async () => {
    if (!selectedService || !date || !slot) {
      alert("Select service, date & enter slot");
      return;
    }
    await addDoc(collection(db, "time_slots"), {
      service_id: selectedService,
      date,
      slot,
      isBooked: false
    });
    alert("Slot added!");
    setSlot("");
  };

  const deleteSlot = async (id) => {
    if (!window.confirm("Delete this slot?")) return;
    await deleteDoc(doc(db, "time_slots", id));
    setSlots(slots.filter(s => s.id !== id));
  };

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", padding: "1rem" }}>
      <h2>Admin Slot Management</h2>

      <div style={{ marginBottom: "1rem" }}>
        <select value={selectedService} onChange={e => setSelectedService(e.target.value)} style={{ width: "100%", marginBottom: 8 }}>
          <option value="">Select Service</option>
          {services.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ width: "100%", marginBottom: 8 }} />
        <input type="text" value={slot} onChange={e => setSlot(e.target.value)} placeholder="10:00 AM - 11:00 AM" style={{ width: "100%", marginBottom: 8 }} />
        <button onClick={addSlot} style={{ padding: "6px 12px" }}>Add Slot</button>
      </div>

      <h3>Existing Slots</h3>
      <table width="100%" border="1" cellPadding="6" style={{ borderCollapse: "collapse" }}>
        <thead style={{ background: "#f5f5f5" }}>
          <tr>
            <th>Slot</th>
            <th>Booked?</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {slots.map(s => (
            <tr key={s.id}>
              <td>{s.slot}</td>
              <td>{s.isBooked ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => deleteSlot(s.id)} style={{ padding: "4px 8px" }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminSlotManagement;
