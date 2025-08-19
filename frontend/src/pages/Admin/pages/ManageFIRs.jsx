/** @format */

import React, { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import AdminLayout from "../layouts/AdminLayout";
import "../styles/ManageFIRs.css";

export default function ManageFIRs() {
  const [firs, setFirs] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Fetch FIRs
  const fetchFIRs = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/fir/all");
      const data = await res.json();
      if (res.ok) {
        setFirs(data);
      } else {
        setMessage(data.message || "Failed to load FIRs");
        setMessageType("error");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
      setMessageType("error");
    }
  };

  useEffect(() => {
    fetchFIRs();
  }, []);

  // Delete FIR
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this FIR?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/fir/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("FIR deleted successfully");
        setMessageType("success");
        setFirs(firs.filter((fir) => fir._id !== id));
      } else {
        setMessage(data.message || "Failed to delete FIR");
        setMessageType("error");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
      setMessageType("error");
    }
  };

  return (
    <AdminLayout>
      <div className="manage-fir-container">
        <h2>📂 Manage FIRs</h2>

        {message && (
          <div
            className={`message ${messageType}`}
            style={{
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "5px",
              color: messageType === "success" ? "green" : "red",
              backgroundColor:
                messageType === "success" ? "#e6ffe6" : "#ffe6e6",
            }}
          >
            {message}
          </div>
        )}

        <div className="table-container">
          <table className="fir-table">
            <thead>
              <tr>
                <th>FIR Number</th>
                <th>Complainant</th>
                <th>Contact</th>
                <th>Email</th>
                <th>Crime Type</th>
                <th>Location</th>
                <th>Status</th>
                <th>Submitted On</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {firs.length > 0 ? (
                firs.map((fir) => (
                  <tr key={fir._id}>
                    <td>{fir.firNumber}</td>
                    <td>{fir.complainantName}</td>
                    <td>{fir.complainantContact}</td>
                    <td>{fir.complainantEmail}</td>
                    <td>{fir.crimeType}</td>
                    <td>{fir.crimeLocationAddress}</td>
                    <td>{fir.status}</td>
                    <td>{new Date(fir.createdAt).toLocaleString()}</td>
                    <td>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(fir._id)}
                      >
                        <FaTrash/>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center" }}>
                    No FIRs found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
