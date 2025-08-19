import React from "react";
import { Link } from "react-router-dom";
import "../styles/AdminSidebar.css";

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <nav>
        <Link to="/admin/dashboard" className="active">📊 Dashboard</Link>
        <Link to="/admin/manage-stations">🏢 Manage Police Stations</Link>
        <Link to="/admin/add-station">➕ Add Police Station</Link>
        <Link to="/admin/firs">📂 Submitted FIRs</Link>
        <Link to="/admin/manage-users">👥 Manage Users</Link>
        <Link to="/admin/analytics">📈 Crime Analytics</Link>
        <Link to="/admin/system-logs">📝 System Logs</Link>
        <Link to="/admin/profile">⚙️ Profile Settings</Link>
        <Link to="/logout">🚪 Logout</Link>
      </nav>
    </aside>
  );
}
