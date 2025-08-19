import React from "react";
import { Link } from "react-router-dom";
import "../styles/PoliceSidebar.css";

export default function AdminSidebar() {
  return (
    <aside className="police-sidebar">
      <nav>
        {/* <Link to="/police/dashboard" className="active">📊 Dashboard</Link> */}
        {/* <Link to="/police/firs">📂 Submitted FIRs</Link> */}
        <Link to="/police/firs">📂 Submitted FIRs</Link>
        <Link to="/logout">🚪 Logout</Link>
      </nav>
    </aside>
  );
}
