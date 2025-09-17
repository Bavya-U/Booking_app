import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";

const AdminServiceManagement = () => {
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // Fetch services
  useEffect(() => {
    const fetchServices = async () => {
      const snap = await getDocs(collection(db, "services"));
      setServices(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    };
    fetchServices();
  }, []);

  // Add new service
  const handleAddService = async () => {
    if (!name) return alert("Service name required");
    await addDoc(collection(db, "services"), { name, description });
    alert("Service added!");
    setName(""); setDescription("");
    // refresh list
    const snap = await getDocs(collection(db, "services"));
    setServices(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  };

  // Edit service
  const handleEditService = async (id) => {
    const newName = prompt("Enter new name:", services.find(s => s.id === id).name);
    const newDesc = prompt("Enter new description:", services.find(s => s.id === id).description);
    if (!newName) return;
    await updateDoc(doc(db, "services", id), { name: newName, description: newDesc });
    alert("Service updated!");
    setServices(prev => prev.map(s => s.id === id ? { ...s, name: newName, description: newDesc } : s));
  };

  // Delete service
  const handleDeleteService = async (id) => {
    if (!window.confirm("Delete this service?")) return;
    await deleteDoc(doc(db, "services", id));
    setServices(prev => prev.filter(s => s.id !== id));
    alert("Service deleted!");
  };

  return (
    <div style={{ padding: "2rem", maxWidth: 700, margin: "0 auto" }}>
      <h2>Admin Service Management</h2>

      <input
        type="text"
        placeholder="Service Name"
        value={name}
        onChange={e => setName(e.target.value)}
        style={{ width: "100%", padding: "0.5rem", marginBottom: "0.5rem" }}
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        style={{ width: "100%", padding: "0.5rem", marginBottom: "0.5rem" }}
      />
      <button onClick={handleAddService} style={{ padding: "0.5rem 1rem" }}>Add Service</button>

      <h3 style={{ marginTop: "2rem" }}>Existing Services</h3>
      {services.length === 0 ? <p>No services found</p> :
        <table width="100%" border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
          <thead style={{ background: "#f5f5f5" }}>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map(s => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.description}</td>
                <td>
                  <button onClick={() => handleEditService(s.id)} style={{ marginRight: 8 }}>Edit</button>
                  <button onClick={() => handleDeleteService(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    </div>
  );
};

export default AdminServiceManagement;
