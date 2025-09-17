import React, { useState } from "react";
import { auth } from "../firebase.js";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { doc, setDoc, getFirestore } from "firebase/firestore";

const db = getFirestore();

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(""); // Admin / Resident
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!role) {
      alert("Please select a role!");
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Save role to Firestore
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        role: role,
      });

      alert("Signup Successful!");
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "2rem" }}>
      <h2>Signup</h2>

      {/* Role Selection */}
      <div style={{ marginBottom: "1rem" }}>
        <button
          type="button"
          onClick={() => setRole("Admin")}
          style={{
            marginRight: "1rem",
            backgroundColor: role === "Admin" ? "blue" : "gray",
            color: "white",
          }}
        >
          Admin
        </button>
        <button
          type="button"
          onClick={() => setRole("Resident")}
          style={{
            backgroundColor: role === "Resident" ? "blue" : "gray",
            color: "white",
          }}
        >
          Resident
        </button>
      </div>

      <form onSubmit={handleSignup}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
        />
        <button type="submit" style={{ padding: "0.5rem 1rem" }}>
          Signup
        </button>
      </form>
    </div>
  );
};

export default Signup;



// import React, { useState } from "react";
// import { auth } from "../firebase";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { useNavigate } from "react-router-dom";

// const Signup = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     try {
//       await createUserWithEmailAndPassword(auth, email, password);
//       alert("Signup Successful!");
//       navigate("/login"); // login page-ku redirect
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   return (
//     <div style={{ maxWidth: "400px", margin: "auto", padding: "2rem" }}>
//       <h2>Signup</h2>
//       <form onSubmit={handleSignup}>
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
//         />
//         <button type="submit" style={{ padding: "0.5rem 1rem" }}>Signup</button>
//       </form>
//     </div>
//   );
// };

// export default Signup;
