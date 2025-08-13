import React from "react";
import "../styles/AdminHeader.css";

export default function AdminHeader() {
  return (
    <header className="admin-header">
      <div className="logo">⚖️ LawLens Admin</div>
      <div className="admin-info">
        <span>Welcome, Super Admin</span>
        <img src="/admin-avatar.png" alt="Admin Avatar" />
      </div>
    </header>
  );
}
