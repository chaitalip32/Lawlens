/** @format */

import React, { useState } from "react";
import "../styles/AddStation.css";
import AdminLayout from "../layouts/AdminLayout";

export default function AddStation() {
	const [formData, setFormData] = useState({
		stationCode: "",
		name: "",
		area: "",
		location: "",
		contactNumber: "",
		email: "",
		officersCount: "",
	});

	const [message, setMessage] = useState("");
	const [messageType, setMessageType] = useState("");

	const handleChange = (e) => {
		const { name, value } = e.target;

		// Remove spinner for contact number and officers count
		if (name === "contactNumber") {
			if (!/^\d{0,10}$/.test(value)) return; // allow only up to 10 digits
		}
		if (name === "officersCount") {
			if (!/^\d*$/.test(value)) return; // allow only integers
		}

		setFormData({
			...formData,
			[name]: value,
		});
	};

	const validateForm = () => {
		if (!formData.stationCode.trim()) return "Station code is required";
		if (!formData.name.trim()) return "Station name is required";
		if (!formData.location.trim()) return "Location is required";

		if (formData.contactNumber && !/^\d{10}$/.test(formData.contactNumber)) {
			return "Contact number must be exactly 10 digits";
		}

		if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
			return "Invalid email format";
		}

		if (
			formData.officersCount &&
			(!/^\d+$/.test(formData.officersCount) ||
				Number(formData.officersCount) < 0)
		) {
			return "Officers count must be a positive number";
		}

		return null;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		const errorMsg = validateForm();
		if (errorMsg) {
			setMessage(errorMsg);
			setMessageType("error");
			return;
		}

		const payload = {
			...formData,
			stationCode: formData.stationCode.trim(),
			name: formData.name.trim(),
			area: formData.area.trim(),
			location: formData.location.trim(),
			contactNumber: formData.contactNumber
				? Number(formData.contactNumber)
				: undefined,
			email: formData.email.trim(),
			officersCount: formData.officersCount
				? Number(formData.officersCount)
				: undefined,
		};

		try {
			const res = await fetch("http://localhost:5000/api/stations/add", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});

			const data = await res.json();
			if (res.ok) {
				setMessage("Police Station added successfully!");
				setMessageType("success");
				setFormData({
					stationCode: "",
					name: "",
					area: "",
					location: "",
					contactNumber: "",
					email: "",
					officersCount: "",
				});
				setTimeout(() => setMessage(""), 3000);
			} else {
				setMessage(data.error || "Failed to add station");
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
			<div className="add-station-container">
				<h2>➕ Add Police Station</h2>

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

				<form onSubmit={handleSubmit} className="add-station-form">
					<label>
						Station Code<span className="required-asterisk">*</span>
					</label>
					<input
						type="text"
						name="stationCode"
						value={formData.stationCode}
						onChange={handleChange}
						required
						maxLength="50"
					/>

					<label>
						Name<span className="required-asterisk">*</span>
					</label>
					<input
						type="text"
						name="name"
						value={formData.name}
						onChange={handleChange}
						required
						maxLength="100"
					/>

					<label>
						Area<span className="required-asterisk">*</span>
					</label>
					<input
						type="text"
						name="area"
						value={formData.area}
						onChange={handleChange}
						required
						maxLength="100"
					/>

					<label>
						Location<span className="required-asterisk">*</span>
					</label>
					<input
						type="text"
						name="location"
						value={formData.location}
						onChange={handleChange}
						required
						maxLength="200"
					/>

					<label>
						Contact number<span className="required-asterisk">*</span>
					</label>
					<input
						type="tel"
						name="contactNumber"
						value={formData.contactNumber}
						onChange={handleChange}
						placeholder="10-digit number"
						required
						pattern="[0-9]{10}"
						maxLength="10"
					/>

					<label>
						Email<span className="required-asterisk">*</span>
					</label>
					<input
						type="email"
						name="email"
						value={formData.email}
						onChange={handleChange}
						required
						maxLength="100"
					/>

					<label>
						Officers Count<span className="required-asterisk">*</span>
					</label>
					<input
						type="text"
						name="officersCount"
						value={formData.officersCount}
						onChange={handleChange}
						required
					/>

					<button type="submit" className="btn-submit">
						Save Station
					</button>
				</form>
			</div>
		</AdminLayout>
	);
}
