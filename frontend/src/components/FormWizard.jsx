/** @format */
import React, { useReducer, useState, useEffect } from "react";
import Step1 from "./steps/Step1";
import Step2 from "./steps/Step2";
import Step3Review from "./steps/Step3Review";
import SuccessPage from "./SuccessPage";
import api from "../api";

// ===== Initial State =====
const initialState = {
	complainantType: "Victim",
	complainantName: "",
	complainantContact: "",
	complainantEmail: "",
	crimeType: "",
	crimeDescription: "",
	crimeLocationAddress: "",
	crimeLocationCoordinates: null,
	victimName: "",
	victimGender: "",
	victimDOB: "",
	victimContact: "",
	suspectDetails: "",
	mediaFiles: [],
	stationAssignedId: "",
	status: "Under Review",
};

// ===== Reducer =====
function reducer(state, action) {
	switch (action.type) {
		case "UPDATE":
			return { ...state, ...action.payload };
		case "ADD_FILES":
			return { ...state, mediaFiles: [...state.mediaFiles, ...action.payload] };
		case "REMOVE_FILE":
			return {
				...state,
				mediaFiles: state.mediaFiles.filter((_, i) => i !== action.payload),
			};
		case "RESET":
			return initialState;
		default:
			return state;
	}
}

export default function FormWizard() {
	const [state, dispatch] = useReducer(reducer, initialState);
	const [step, setStep] = useState(1);
	const [successData, setSuccessData] = useState(null);
	const [stations, setStations] = useState([]);
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState(null);
	const [otpSent, setOtpSent] = useState(false);

	// ===== Fetch Police Stations =====
	useEffect(() => {
		api.get("/stations")
			.then((r) => setStations(r.data))
			.catch(() => {
				setStations([]);
				setMessage("⚠️ Could not load police stations. Please try again later.");
			});
	}, []);

	// ===== Step Validation =====
	const validateStep = () => {
		if (step === 1) {
			if (!state.complainantName.trim()) return "Please enter your full name.";
			if (!state.complainantContact.trim())
				return "Please enter your contact number.";
			if (!state.complainantEmail.trim())
				return "Email is required for OTP verification.";
		}
		if (step === 2) {
			if (!state.crimeType.trim()) return "Please select the type of crime.";
			if (!state.crimeDescription.trim())
				return "Please provide a short description of the crime.";
			if (!state.crimeLocationAddress.trim())
				return "Please enter the location of the crime.";
		}
		if (step === 3) {
			if (!state.stationAssignedId.trim())
				return "Please select a police station to proceed.";
		}
		return null;
	};

	// ===== Step Navigation =====
	const goNext = () => {
		const error = validateStep();
		if (error) return setMessage(error);
		setMessage(null);
		setStep((s) => Math.min(3, s + 1));
	};

	const goPrev = () => {
		setMessage(null);
		setStep((s) => Math.max(1, s - 1));
	};

	// ===== Send OTP =====
	const sendOtpApi = async () => {
		if (!state.complainantEmail) {
			setMessage("Email is required to send OTP.");
			return false;
		}
		try {
			setLoading(true);
			await api.post("/otp/send", { email: state.complainantEmail });
			setOtpSent(true);
			setMessage("✅ OTP has been sent to your email. Please check inbox/spam.");
			return true;
		} catch (err) {
			setMessage(err.response?.data?.message || "❌ Failed to send OTP.");
			return false;
		} finally {
			setLoading(false);
		}
	};

	// ===== Verify OTP & Submit FIR =====
	const verifyOtpAndSubmitApi = async (otp) => {
		if (!otp) {
			setMessage("Please enter the OTP sent to your email.");
			return false;
		}
		try {
			setLoading(true);
			await api.post("/otp/verify", { email: state.complainantEmail, otp });

			// Prepare FormData
			const formData = new FormData();
			Object.entries({
				...state,
				reportedDateTime: new Date().toISOString(),
			}).forEach(([key, value]) => {
				formData.append(key, value ?? "");
			});
			state.mediaFiles.forEach((file) => formData.append("media", file));

			const res = await api.post("/fir/submit", formData, {
				headers: { "Content-Type": "multipart/form-data" },
			});

			setSuccessData(res.data);
			setStep(4);
			return true;
		} catch (err) {
			setMessage(
				err.response?.data?.message || "❌ Failed to verify OTP or submit FIR."
			);
			return false;
		} finally {
			setLoading(false);
		}
	};

	// ===== Success Page =====
	if (step === 4 && successData) {
		return <SuccessPage fir={successData} />;
	}

	// ===== Render =====
	return (
		<>
			{/* Progress Bar */}
			<div className="progress" role="progressbar" aria-valuenow={step}>
				<div className={`step ${step >= 1 ? "active" : ""}`} />
				<div className={`step ${step >= 2 ? "active" : ""}`} />
				<div className={`step ${step >= 3 ? "active" : ""}`} />
			</div>

			{/* Messages */}
			{message && <div className="alert">{message}</div>}
			{loading && <div className="loading">Processing... Please wait.</div>}

			{/* Steps */}
			{step === 1 && (
				<Step1 state={state} dispatch={dispatch} onNext={goNext} />
			)}
			{step === 2 && (
				<Step2 state={state} dispatch={dispatch} onNext={goNext} onPrev={goPrev} />
			)}
			{step === 3 && (
				<Step3Review
					state={state}
					dispatch={dispatch}
					onPrev={goPrev}
					onEdit={() => setStep(1)}
					sendOtpApi={sendOtpApi}
					verifyOtpApi={verifyOtpAndSubmitApi}
					stations={stations}
					otpSent={otpSent}
					resendOtp={sendOtpApi}
					onSuccess={(data) => {
						setSuccessData(data);
						setStep(4);
					}}
				/>
			)}
		</>
	);
}
