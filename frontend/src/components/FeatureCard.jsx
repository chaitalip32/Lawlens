/** @format */

import React from "react";
import { useNavigate } from "react-router-dom";
import "../assets/styles/featurecard.css";

const FeatureCard = ({ title, description }) => {
	const navigate = useNavigate();

	const handleClick = () => {
		const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";

		// Sanitize class name
		const safeClassName = title
			.toLowerCase()
			.replace(/\s/g, "-")
			.replace(/[()]/g, "");

		const card = document.querySelector(`.feature-card.${safeClassName}`);
		if (card) {
			card.classList.add("clicked");
			setTimeout(() => card.classList.remove("clicked"), 300);
		}

		if (title === "FIR Filing") {
			navigate(isLoggedIn ? "/fir-filing" : "/login");
		} else if (title === "Track FIR Status") {
			navigate(isLoggedIn ? "/track-fir" : "/login");
		} else if (title === "Digital Locker") {
			navigate(isLoggedIn ? "/digital-locker" : "/login");
		} else if (title === "Legal Help (AI)") {
			navigate("/legal-suggest");
		} else if (title === "Know Your Rights") {
			navigate("/know-your-rights");
		} else if (title === "Nearby Police Station") {
			navigate("/nearby-stations");
		}
	};

	const safeClassName = title
		.toLowerCase()
		.replace(/\s/g, "-")
		.replace(/[()]/g, "");

	return (
		<div className={`feature-card ${safeClassName}`} onClick={handleClick}>
			<h3>{title}</h3>
			<p>{description}</p>
		</div>
	);
};

export default FeatureCard;
