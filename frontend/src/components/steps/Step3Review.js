/** @format */

import React, { useState } from "react";

export default function Step3Review({ state, stations, onFinalSubmit }) {
	const [selectedStation, setSelectedStation] = useState("");
	const [otp, setOtp] = useState("");
	const [otpSent, setOtpSent] = useState(false);
	const [otpVerified, setOtpVerified] = useState(false);
	const [loading, setLoading] = useState(false);
	const [otpError, setOtpError] = useState("");
	const [otpSuccess, setOtpSuccess] = useState("");

	const handleSendOtp = async () => {
		setOtpError("");
		setOtpSuccess("");

		if (!selectedStation) {
			setOtpError("Please select a police station before sending OTP.");
			return;
		}

		if (!state.complainantEmail) {
			setOtpError("Please provide your email address before sending OTP.");
			return;
		}

		try {
			setLoading(true);
			const res = await fetch("http://localhost:5000/api/otp/send", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email: state.complainantEmail }),
			});

			const data = await res.json();

			if (!res.ok) throw new Error(data.message || "Failed to send OTP");

			setOtpSent(true);
			setOtpSuccess("OTP has been sent to your email.");
		} catch (err) {
			setOtpError(err.message || "Failed to send OTP.");
		} finally {
			setLoading(false);
		}
	};

	const handleVerifyOtp = async () => {
		setOtpError("");
		setOtpSuccess("");

		if (!otp) {
			setOtpError("Please enter the OTP to verify.");
			return;
		}

		try {
			setLoading(true);
			const res = await fetch("http://localhost:5000/api/otp/verify", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email: state.complainantEmail, otp }),
			});

			const data = await res.json();

			if (!res.ok) throw new Error(data.message || "OTP verification failed");

			setOtpVerified(true);
			setOtpSuccess("OTP verified successfully! You can now submit the FIR.");
		} catch (err) {
			setOtpError(err.message || "OTP verification failed.");
		} finally {
			setLoading(false);
		}
	};

	const confirmSubmit = () => {
		if (!otpVerified) {
			setOtpError("Please verify OTP before submitting the FIR.");
			return;
		}

		// Trigger parent submit
		onFinalSubmit({ ...state, assignedStation: selectedStation });
	};

	return (
		<div className="form-container">
			<h2>Step 3: Review & Submit FIR</h2>

			<div>
				<label>Police Station:</label>
				<select
					value={selectedStation}
					onChange={(e) => setSelectedStation(e.target.value)}>
					<option value="">-- Select Police Station --</option>
					{stations.map((s) => (
						<option key={s._id} value={s._id}>
							{s.name} ({s.location})
						</option>
					))}
				</select>
			</div>

			<div style={{ marginTop: "10px" }}>
				<button onClick={handleSendOtp} disabled={loading || otpSent}>
					{loading && !otpSent ? "Sending OTP..." : "Send OTP"}
				</button>
			</div>

			{otpSent && !otpVerified && (
				<div style={{ marginTop: "10px" }}>
					<input
						type="text"
						placeholder="Enter OTP"
						value={otp}
						onChange={(e) => setOtp(e.target.value)}
					/>
					<button onClick={handleVerifyOtp} disabled={loading}>
						{loading ? "Verifying..." : "Verify OTP"}
					</button>
				</div>
			)}

			{otpError && <p style={{ color: "red" }}>{otpError}</p>}
			{otpSuccess && <p style={{ color: "green" }}>{otpSuccess}</p>}

			<div style={{ marginTop: "20px" }}>
				<button onClick={confirmSubmit} disabled={!otpVerified}>
					Submit FIR
				</button>
			</div>
		</div>
	);
}
