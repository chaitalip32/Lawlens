/** @format */
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import AdminLayout from "../layouts/AdminLayout";

export default function EditStation() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [station, setStation] = useState({
    stationCode: "",
    name: "",
    area: "",
    location: "",
    contactNumber: "",
    officersCount: "",
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: "", type: "" }); // {text: "...", type: "success"|"error"}

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/stations/${id}`)
      .then((res) => {
        setStation(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching station", err);
        setMessage({ text: "Failed to load station data", type: "error" });
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setStation({ ...station, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:5000/api/stations/${id}`, station)
      .then(() => {
        setMessage({ text: "✅ Station updated successfully!", type: "success" });
        setTimeout(() => navigate("/admin/manage-stations"), 1500); // Redirect after 1.5s
      })
      .catch((err) => {
        console.error("Error updating station", err);
        setMessage({ text: "❌ Failed to update station", type: "error" });
      });
  };

  return (
    <AdminLayout>
      <div className="edit-station">
        <h2>✏️ Edit Station</h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <form onSubmit={handleSubmit}>
            {message.text && (
              <p
                className={`message ${message.type}`}
                style={{
                  color: message.type === "success" ? "green" : "red",
                  fontWeight: "bold",
                  marginBottom: "10px",
                }}
              >
                {message.text}
              </p>
            )}

            <input
						type="text"
						name="stationCode"
						value={station.stationCode}
						onChange={handleChange}
						required
						maxLength="50"
					/>
            <input
              type="text"
              name="name"
              placeholder="Station Name"
              value={station.name}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="area"
              placeholder="Area"
              value={station.area}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={station.location}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="contactNumber"
              placeholder="Contact Number"
              value={station.contactNumber}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="officersCount"
              placeholder="Officers Count"
              value={station.officersCount}
              onChange={handleChange}
              required
            />
            <button type="submit">Update Station</button>
          </form>
        )}
      </div>
    </AdminLayout>
  );
}
