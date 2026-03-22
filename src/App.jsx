import React, { useState, useEffect } from "react";
import { db } from "./firebase"; // Isse pehle Firebase setup zaroor kar lena
import { collection, onSnapshot, addDoc, deleteDoc, doc } from "firebase/firestore";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [search, setSearch] = useState("");

  // 1. Database se data lana (Real-time)
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "contacts"), (snapshot) => {
      setContacts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  // 2. Naya contact add karne ka logic
  const handleAdd = async (e) => {
    e.preventDefault();
    if (name && phone) {
      await addDoc(collection(db, "contacts"), { name, phone });
      setName(""); setPhone(""); // Input clear karne ke liye
    }
  };

  // 3. Search logic (Intermediate level logic)
  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="main-container">
      {/* Top White Header */}
      <div className="nav-header">
        <img src="https://www.gstatic.com/mobilesdk/160503_mobilesdk/logo/2x/firebase_28dp.png" alt="fire" />
        <h1>Firebase Contact App</h1>
      </div>

      {/* Search and Input Area */}
      <div className="controls">
        <input 
          className="search-input"
          placeholder="Search Contact..." 
          onChange={(e) => setSearch(e.target.value)} 
        />
        
        <form onSubmit={handleAdd} className="add-form">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" required />
          <button type="submit" className="plus-btn">+</button>
        </form>
      </div>

      {/* Contact List (The Yellow Cards) */}
      <div className="contact-list">
        {filteredContacts.map((c) => (
          <div key={c.id} className="yellow-card">
            <div className="user-info">
              <div className="avatar">{c.name.charAt(0)}</div>
              <div className="details">
                <p className="name-text">{c.name}</p>
                <p className="phone-text">{c.phone}</p>
              </div>
            </div>
            <button className="del-btn" onClick={() => deleteDoc(doc(db, "contacts", c.id))}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;