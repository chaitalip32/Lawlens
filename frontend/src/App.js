/** @format */

// App.jsx (Main Routing Setup)
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Login from "./auth/Login";
import Register from "./auth/Register";
// import FirFiling from "./pages/FirFiling";
import FormWizard from "./components/FormWizard";
import FIRSuccess from "./pages/FIRSuccess";
import TrackFIRStatus from "./pages/TrackFIRStatus";
import DigitalLocker from "./pages/DigitalLocker";
import MyLocker from "./pages/MyLocker";
import MyFIRs from "./pages/MyFIRs";
import LegalSuggest from "./pages/LegalSuggest";
import KnowYourRights from "./pages/KnowYourRights";
import NearbyPoliceStations from "./components/NearbyPoliceStations";
import AdminDashboard from "./pages/AdminDashboard";
import PoliceDashboard from "./pages/PoliceDashboard";

function App() {
	const handleLogin = () => {
		window.location.href = "/"; // redirect to homepage
	};

	const handleRegister = () => {
		window.location.href = "/login"; // after register, go to login
	};

	return (
		<Router>
			<Layout>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/login" element={<Login onLogin={handleLogin} />} />
					<Route
						path="/register"
						element={<Register onRegister={handleRegister} />}
					/>
					{/* <Route path="/fir-filing" element={<FirFiling />} /> */}
					<Route path="/form-wizard" element={<FormWizard />} />
					<Route path="/fir-success" element={<FIRSuccess />} />
					<Route path="/track-fir" element={<TrackFIRStatus />} />
					<Route path="/digital-locker" element={<DigitalLocker />} />
					<Route path="/my-firs" element={<MyFIRs />} />
					<Route path="/my-locker" element={<MyLocker />} />
					<Route path="/legal-suggest" element={<LegalSuggest />} />
					<Route path="/know-your-rights" element={<KnowYourRights />} />
					<Route path="/nearby-police" element={<NearbyPoliceStations />} />
					<Route path="/admin-dashboard" element={<AdminDashboard />} />
					<Route path="/police-dashboard" element={<PoliceDashboard />} />
				</Routes>
			</Layout>
		</Router>
	);
}

export default App;
