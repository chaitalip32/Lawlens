import React from "react";
import PoliceHeader from "./PoliceHeader";
import PoliceSidebar from "./PoliceSidebar";
import PoliceFooter from "./PoliceFooter"
import "../styles/PoliceLayout.css";

export default function AdminLayout({ children }) {
  return (
    <div className="police-container">
      <PoliceHeader />
      <div className="police-body">
        <PoliceSidebar />
        <main className="police-content">{children}</main>
      </div>
      <PoliceFooter />
    </div>
  );
}
