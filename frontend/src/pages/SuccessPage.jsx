import React from "react";
import { useLocation } from "react-router-dom";
import "../assets/styles/SuccessPage.css";

export default function SuccessPage() {
  const query = new URLSearchParams(useLocation().search);
  const firNumber = query.get("firNumber");

  return (
    <div className="success-container">
      <h2>FIR Submitted Successfully!</h2>
      <p>Your FIR ID is: <strong>{firNumber}</strong></p>
    </div>
  );
}
