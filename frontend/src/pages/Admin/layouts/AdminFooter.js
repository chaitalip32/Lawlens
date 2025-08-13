import React from "react";
import "../styles/AdminFooter.css";

export default function AdminFooter() {
  return (
    <footer className="admin-footer">
      <span>© {new Date().getFullYear()} LawLens. All rights reserved.</span>
      <div>
        <a href="/admin/terms">Terms</a>
        <a href="/admin/privacy">Privacy</a>
        <a href="/admin/contact">Contact</a>
      </div>
    </footer>
  );
}
