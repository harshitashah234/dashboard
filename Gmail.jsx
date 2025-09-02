import React, { useState } from "react";
import "./Gmail.css";

export default function Gmail() {
  const [currentEmail, setCurrentEmail] = useState("harshitashah234@gmail.com");
  const emails = ["harshitashah234@gmail.com", "abc@gmail.com"];

  return (
    <div className="app">
    <div className="container">
      <div className="section">
        <label className="label">Account</label>
        <select
          value={currentEmail}
          onChange={(e) => setCurrentEmail(e.target.value)}
          className="dropdown"
        >
          {emails.map((email) => (
            <option key={email} value={email}>
              {email}
            </option>
          ))}
        </select>
      </div>
  
      <input type="text" placeholder="Search..." className="search" />
  
      <h2 className="heading">Mailboxes</h2>
      <div className="menu">
        <button className="menu-btn">Inbox</button>
        <button className="menu-btn">Sent</button>
        <button className="menu-btn">Scheduled</button>
        <button className="menu-btn">Drafts</button>
      </div>
  
      <h2 className="heading gmail">Labels</h2>
  
      <div className="scroll-area">
       {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="email-item">
            Folder Name {i + 1}
          </div>
        ))}
      </div>
    </div>
  </div>
  

  );
}
