import React from "react";
import "../styles/PoliceFooter.css";

export default function AdminFooter() {
  return (
    <footer className="police-footer">
      <span>© {new Date().getFullYear()} LawLens. All rights reserved.</span>
      <div>
        <a href="/police/terms">Terms</a>
        <a href="/police/privacy">Privacy</a>
        <a href="/police/contact">Contact</a>
      </div>
    </footer>
  );
}
