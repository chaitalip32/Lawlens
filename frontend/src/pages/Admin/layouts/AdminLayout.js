import React from "react";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";
import AdminFooter from "./AdminFooter";
import "../styles/AdminLayout.css";

export default function AdminLayout({ children }) {
  return (
    <div className="admin-container">
      <AdminHeader />
      <div className="admin-body">
        <AdminSidebar />
        <main className="admin-content">{children}</main>
      </div>
      <AdminFooter />
    </div>
  );
}
