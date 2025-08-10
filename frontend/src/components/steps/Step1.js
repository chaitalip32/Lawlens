/** @format */

// src/components/Step1.js
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "../../assets/styles/FormWizard.css";

const schema = yup.object().shape({
	complainantType: yup
		.string()
		.required("Please select who is filing the complaint."),
	complainantName: yup
		.string()
		.required("Full name is required.")
		.min(3, "Name must be at least 3 characters long."),
	complainantContact: yup
		.string()
		.required("Phone number is required.")
		.matches(/^\d{10}$/, "Phone number must be exactly 10 digits."),
	complainantEmail: yup
		.string()
		.required("Email is required.")
		.email("Please enter a valid email address."),
	crimeType: yup.string().required("Please select the crime type."),
	crimeDescription: yup
		.string()
		.required("Please describe the incident.")
		.min(10, "Description must be at least 10 characters."),
	crimeLocationAddress: yup.string().required("Crime location is required."),
});

export default function Step1({ state, dispatch, onNext }) {
	const [locating, setLocating] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
	} = useForm({
		resolver: yupResolver(schema),
		defaultValues: state,
	});

	useEffect(() => {
		// set defaults from state
		for (const key of [
			"complainantType",
			"complainantName",
			"complainantContact",
			"complainantEmail",
			"crimeType",
			"crimeDescription",
			"crimeLocationAddress",
		]) {
			setValue(key, state[key] || "");
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const onSubmit = (data) => {
		dispatch({ type: "UPDATE", payload: data });
		onNext();
	};

	const useMyLocation = () => {
		if (!navigator.geolocation) return alert("Geolocation not supported");
		setLocating(true);
		navigator.geolocation.getCurrentPosition(
			async (pos) => {
				const lat = pos.coords.latitude;
				const lng = pos.coords.longitude;
				try {
					const res = await fetch(
						`${
							process.env.REACT_APP_API_URL || "http://localhost:5000/api"
						}/geocode/reverse?lat=${lat}&lng=${lng}`
					);
					const json = await res.json();
					const addr = json.display_name || json.address || `${lat}, ${lng}`;
					setValue("crimeLocationAddress", addr);
					dispatch({
						type: "UPDATE",
						payload: {
							crimeLocationAddress: addr,
							crimeLocationCoordinates: { lat, lng },
						},
					});
				} catch (e) {
					const fallbackAddr = `${lat}, ${lng}`;
					setValue("crimeLocationAddress", fallbackAddr);
					dispatch({
						type: "UPDATE",
						payload: {
							crimeLocationAddress: fallbackAddr,
							crimeLocationCoordinates: { lat, lng },
						},
					});
				} finally {
					setLocating(false);
				}
			},
			(err) => {
				alert("Unable to fetch location: " + err.message);
				setLocating(false);
			}
		);
	};

	return (
		<div className="form-container">
			<form
				onSubmit={handleSubmit(onSubmit)}
				aria-label="Step 1 - Essential details">
				<div className="form-row">
					<label>Who is filing</label>
					<select {...register("complainantType")}>
						<option value="">Select</option>
						<option>Victim</option>
						<option>Relative of Victim</option>
						<option>Eyewitness</option>
						<option>Other Citizen</option>
					</select>
					<div className="error">{errors.complainantType?.message}</div>
				</div>

				<div className="form-grid">
					<div className="form-row">
						<label>Full Name</label>
						<input
							{...register("complainantName")}
							placeholder="Enter your full name"
						/>
						<div className="error">{errors.complainantName?.message}</div>
					</div>
					<div className="form-row">
						<label>Contact Number</label>
						<input
							{...register("complainantContact")}
							placeholder="10-digit phone number"
						/>
						<div className="error">{errors.complainantContact?.message}</div>
					</div>
				</div>

				<div className="form-row">
					<label>Email</label>
					<input
						type="email"
						{...register("complainantEmail")}
						placeholder="you@example.com"
					/>
					<div className="error">{errors.complainantEmail?.message}</div>
				</div>

				<div className="form-row">
					<label>Crime Type</label>
					<select {...register("crimeType")}>
						<option value="">Select</option>
						<option>Theft</option>
						<option>Assault</option>
						<option>Cybercrime</option>
						<option>Vandalism</option>
						<option>Missing Person</option>
						<option>Fraud</option>
						<option>Other</option>
					</select>
					<div className="error">{errors.crimeType?.message}</div>
				</div>

				<div className="form-row">
					<label>Crime Description</label>
					<textarea
						{...register("crimeDescription")}
						placeholder="Describe the incident..."
					/>
					<div className="error">{errors.crimeDescription?.message}</div>
				</div>

				<div className="form-row">
					<label>Crime Location (address)</label>
					<input
						{...register("crimeLocationAddress")}
						placeholder="Enter or use my location"
					/>
					<div className="inline" style={{ marginTop: 8 }}>
						<button
							type="button"
							className="btn ghost"
							onClick={useMyLocation}
							disabled={locating}>
							{locating ? "Fetching..." : "Use My Location"}
						</button>
						<span className="small">or type address manually</span>
					</div>
					<div className="error">{errors.crimeLocationAddress?.message}</div>
				</div>

				<div className="buttons">
					<div></div>
					<button type="submit" className="btn">
						Next
					</button>
				</div>
			</form>
		</div>
	);
}
