import React from "react";
import "../styles/PoliceHeader.css";

export default function AdminHeader() {
  return (
    <header className="police-header">
      <div className="logo">⚖️ LawLens Police</div>
      <div className="police-info">
        <span>Welcome, Police</span>
        <img src="/police-avatar.png" alt="Police Avatar" />
      </div>
    </header>
  );
}
