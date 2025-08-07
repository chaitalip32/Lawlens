/** @format */

import React, { useState } from "react";
import Layout from "../components/Layout";
import "../assets/styles/knowYourRights.css";

const rightsCards = [
	{
		title: "Right to File FIR",
		titleHindi: "FIR दर्ज कराने का अधिकार",
		content:
			"Every citizen has the right to file an FIR at any police station, without delay.",
		hindi: "हर नागरिक को किसी भी पुलिस स्टेशन में FIR दर्ज कराने का अधिकार है।",
	},
	{
		title: "Right to Legal Aid",
		titleHindi: "निःशुल्क कानूनी सहायता का अधिकार",
		content:
			"You can get free legal aid from the government if you can't afford a lawyer.",
		hindi:
			"यदि आप वकील का खर्च नहीं उठा सकते हैं तो सरकार से मुफ्त कानूनी सहायता प्राप्त कर सकते हैं।",
	},
	{
		title: "Right Against Unlawful Arrest",
		titleHindi: "गैरकानूनी गिरफ्तारी के खिलाफ अधिकार",
		content: "You can't be arrested without a valid reason or warrant.",
		hindi: "आपको बिना वैध कारण या वारंट के गिरफ्तार नहीं किया जा सकता।",
	},
];

const faqs = [
	{
		question: "Can I refuse arrest without a warrant?",
		answer:
			"Yes, unless it's a cognizable offense, police need a warrant to arrest you.",
		hindi: {
			question: "क्या मैं बिना वारंट गिरफ्तारी से इंकार कर सकता/सकती हूं?",
			answer:
				"हाँ, जब तक अपराध संज्ञेय न हो, पुलिस को गिरफ्तारी के लिए वारंट चाहिए।",
		},
	},
	{
		question: "What are my rights during arrest?",
		answer:
			"You have the right to remain silent, call a lawyer, and be informed of charges.",
		hindi: {
			question: "गिरफ्तारी के दौरान मेरे अधिकार क्या हैं?",
			answer:
				"आपको चुप रहने, वकील बुलाने और आरोपों की जानकारी पाने का अधिकार है।",
		},
	},
];

const KnowYourRights = () => {
	const [lang, setLang] = useState("en");

	const toggleLang = () => setLang(lang === "en" ? "hi" : "en");

	return (
		<Layout>
			<div className="rights-container">
				<div className="rights-header">
					<h2>{lang === "en" ? "Know Your Rights" : "अपने अधिकार जानें"}</h2>
					<button onClick={toggleLang}>
						{lang === "en" ? "Switch to Hindi" : "अंग्रेज़ी में देखें"}
					</button>
				</div>

				<section className="cards-section">
					{rightsCards.map((card, i) => (
						<div key={i} className="right-card">
							<h3>{lang === "en" ? card.title : card.titleHindi}</h3>
							<p>{lang === "en" ? card.content : card.hindi}</p>
						</div>
					))}
				</section>

				<section className="faq-section">
					<h3>
						{lang === "en"
							? "Frequently Asked Questions"
							: "अक्सर पूछे जाने वाले प्रश्न"}
					</h3>
					{faqs.map((faq, i) => (
						<div key={i} className="faq-item">
							<p>
								<strong>Q:</strong>{" "}
								{lang === "en" ? faq.question : faq.hindi.question}
							</p>
							<p>
								<strong>A:</strong>{" "}
								{lang === "en" ? faq.answer : faq.hindi.answer}
							</p>
						</div>
					))}
				</section>
			</div>
		</Layout>
	);
};

export default KnowYourRights;
