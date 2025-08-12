/** @format */

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layouts
import Layout from "./components/Layout";
import AdminLayout from "./pages/Admin/layouts/AdminLayout";

// User Pages
import Home from "./pages/Home";
import Login from "./auth/Login";
import Register from "./auth/Register";
import FIRForm from "./pages/FIRForm";
import FIRSuccess from "./pages/FIRSuccess";
import SuccessPage from "./pages/SuccessPage";
import TrackFIRStatus from "./pages/TrackFIRStatus";
import DigitalLocker from "./pages/DigitalLocker";
import MyLocker from "./pages/MyLocker";
import MyFIRs from "./pages/MyFIRs";
import LegalSuggest from "./pages/LegalSuggest";
import KnowYourRights from "./pages/KnowYourRights";
import NearbyPoliceStations from "./components/NearbyPoliceStations";

// Police Pages
import PoliceDashboard from "./pages/PoliceDashboard";

//Admin
import AddStation from "./pages/Admin/pages/AddStation";
import ManageStations from "./pages/Admin/pages/ManageStations";
import EditStation from "./pages/Admin/pages/EditStation";
function App() {
	const handleLogin = () => {
		window.location.href = "/";
	};

	const handleRegister = () => {
		window.location.href = "/login";
	};

	return (
		<Router>
			<Routes>
				{/* User Routes (wrapped in user Layout) */}
				<Route
					path="/"
					element={
						<Layout>
							<Home />
						</Layout>
					}
				/>
				<Route
					path="/login"
					element={
						<Layout>
							<Login onLogin={handleLogin} />
						</Layout>
					}
				/>
				<Route
					path="/register"
					element={
						<Layout>
							<Register onRegister={handleRegister} />
						</Layout>
					}
				/>
				<Route
					path="/fir-form"
					element={
						<Layout>
							<FIRForm />
						</Layout>
					}
				/>
				<Route
					path="/fir-success"
					element={
						<Layout>
							<FIRSuccess />
						</Layout>
					}
				/>
				<Route
					path="/track-fir"
					element={
						<Layout>
							<TrackFIRStatus />
						</Layout>
					}
				/>
				<Route
					path="/digital-locker"
					element={
						<Layout>
							<DigitalLocker />
						</Layout>
					}
				/>
				<Route
					path="/my-firs"
					element={
						<Layout>
							<MyFIRs />
						</Layout>
					}
				/>
				<Route
					path="/my-locker"
					element={
						<Layout>
							<MyLocker />
						</Layout>
					}
				/>
				<Route
					path="/legal-suggest"
					element={
						<Layout>
							<LegalSuggest />
						</Layout>
					}
				/>
				<Route
					path="/know-your-rights"
					element={
						<Layout>
							<KnowYourRights />
						</Layout>
					}
				/>
				<Route
					path="/nearby-police"
					element={
						<Layout>
							<NearbyPoliceStations />
						</Layout>
					}
				/>

				<Route path="/success" element={<SuccessPage />} />
				{/* Admin Routes (own layout) */}
				<Route path="/admin/*" element={<AdminLayout />} />
				<Route path="/admin/add-station" element={<AddStation />} />
				<Route path="/admin/manage-stations" element={<ManageStations />} />

				{/* Police Routes */}
				<Route path="/police-dashboard" element={<PoliceDashboard />} />
				<Route path="/admin/edit-station/:id" element={<EditStation />} />
			</Routes>
		</Router>
	);
}

export default App;
