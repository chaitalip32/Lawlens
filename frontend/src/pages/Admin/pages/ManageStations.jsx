/** @format */
import React, { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import "../styles/ManageStations.css";

export default function ManageStations() {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: "", text: "" });

  const navigate = useNavigate();

  useEffect(() => {
    fetchStations();
  }, []);

  const fetchStations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/stations");
      setStations(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching stations", err);
      setMessage({ type: "error", text: "Failed to load stations." });
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this station?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/stations/${id}`);
      setMessage({ type: "success", text: "Station deleted successfully!" });
      fetchStations();
    } catch (err) {
      console.error("Error deleting station", err);
      setMessage({ type: "error", text: "Failed to delete station." });
    }
  };

  return (
    <AdminLayout>
      <div className="manage-stations">
        <h2>🏢 Manage Police Stations</h2>

        {/* Message Bar */}
        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        <button
          className="add-btn"
          onClick={() => navigate("/admin/add-station")}
        >
          <FaPlus /> Add Station
        </button>

        {loading ? (
          <p>Loading stations...</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Station Code</th>
                  <th>Name</th>
                  <th>Area</th>
                  <th>Location</th>
                  <th>Contact</th>
                  <th>Officers</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {stations.map((station) => (
                  <tr key={station._id}>
                    <td>{station.stationCode}</td>
                    <td>{station.name}</td>
                    <td>{station.area}</td>
                    <td>{station.location}</td>
                    <td>{station.contactNumber}</td>
                    <td>{station.officersCount}</td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(`/admin/edit-station/${station._id}`)
                        }
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(station._id)}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
