/** @format */
import React, { useEffect, useState } from "react";
import AdminLayout from "../layouts/PoliceLayout";
import "../styles/ManageFIRs.css";

export default function ManageFIRs() {
	const [firs, setFirs] = useState([]);
	const [message, setMessage] = useState("");
	const [messageType, setMessageType] = useState("");
	const [filterStatus, setFilterStatus] = useState("Pending"); // ✅ default is Pending now

	// Fetch FIRs
	// ✅ Example: hardcoded stationCode "ANDHERI001"
	// Later you can pull stationCode from logged-in admin’s session/JWT
	const fetchFIRs = async () => {
		try {
			const res = await fetch("http://localhost:5000/api/fir/station/B-1234");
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

	// Update FIR Status
	const handleStatusChange = async (id, newStatus) => {
		try {
			const res = await fetch(`http://localhost:5000/api/fir/${id}/status`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ status: newStatus }),
			});

			if (!res.ok) {
				const text = await res.text(); // fallback
				throw new Error(`Failed: ${res.status} - ${text}`);
			}

			const updatedFIR = await res.json(); // ✅ renamed and used properly
			setMessage("FIR status updated successfully");
			setMessageType("success");

			setFirs(
				(prev) => prev.map((fir) => (fir._id === id ? updatedFIR : fir)) // ✅ update with backend response
			);
		} catch (err) {
			console.error("Error in handleStatusChange:", err);
			setMessage("Server error");
			setMessageType("error");
		}
	};

	// 🔥 Filtered FIRs based on dropdown/tabs
	const filteredFIRs =
		filterStatus === "All"
			? firs
			: firs.filter((fir) => fir.status === filterStatus);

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
						}}>
						{message}
					</div>
				)}

				{/* 🔥 Filter Buttons */}
				<div className="filter-buttons" style={{ marginBottom: "15px" }}>
					{[
						"All",
						"Pending",
						"In Review",
						"Accepted",
						"Rejected",
						"Solved",
						"Closed",
					].map((status) => (
						<button
							key={status}
							className={`filter-btn ${
								filterStatus === status ? "active" : ""
							}`}
							onClick={() => setFilterStatus(status)}>
							{status}
						</button>
					))}
				</div>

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
							{filteredFIRs.length > 0 ? (
								filteredFIRs.map((fir, index) => (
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
											<select
												value={fir.status || "Pending"}
												onChange={(e) =>
													handleStatusChange(fir._id, e.target.value)
												}>
												<option value="Pending">Pending</option>
												<option value="In Review">In Review</option>
												<option value="Accepted">Accepted</option>
												<option value="Rejected">Rejected</option>
												<option value="Solved">Solved</option>
												<option value="Closed">Closed</option>
											</select>
										</td>
									</tr>
								))
							) : (
								<tr key="no-firs">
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
