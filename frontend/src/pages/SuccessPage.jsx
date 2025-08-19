import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../assets/styles/SuccessPage.css";
import { FaCheckCircle } from "react-icons/fa";

export default function SuccessPage() {
  const navigate = useNavigate();
  const query = new URLSearchParams(useLocation().search);
  const firNumber = query.get("firNumber");

  const handleViewFIR = () => {
    // Navigate to FIR details page (you can create this route)
    navigate(`/my-firs?firNumber=${firNumber}`);
  };

  return (
    <div className="success-container">
      <div className="success-card">
        <h2><FaCheckCircle color="#16a34a" size={28} /> FIR Submitted Successfully!</h2>
        <p>Your FIR ID is:</p>
        <h3 className="fir-number">{firNumber}</h3>
        <p>Keep this ID safe for tracking your FIR status.</p>
        <div className="success-actions">
          <button className="btn-primary" onClick={handleViewFIR}>
            View FIR Details
          </button>
          <button className="btn-secondary" onClick={() => navigate("/")}>
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
