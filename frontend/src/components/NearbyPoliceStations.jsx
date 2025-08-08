/** @format */

// File: components/NearbyPoliceStations.jsx
import React, { useEffect, useState } from "react";
import "../assets/styles/NearbyPoliceStations.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import * as turf from "@turf/turf";
import axios from "axios";
import StationCard from "./StationCard";
import Layout from "./Layout";

// Fix Leaflet marker icon issue in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
	iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
	iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
	shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const NearbyPoliceStations = () => {
	const [userLocation, setUserLocation] = useState(null);
	const [stations, setStations] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const radius = 20000; // in meters (20 km)
	const radiusKm = radius / 1000;

	const fetchStations = async (lat, lon) => {
		const overpassQuery = `
            [out:json];
            node
                ["amenity"="police"]
                (around:${radius}, ${lat}, ${lon});
            out body;
        `;

		try {
			const response = await axios.post(
				"https://overpass-api.de/api/interpreter",
				`data=${encodeURIComponent(overpassQuery)}`,
				{
					headers: { "Content-Type": "application/x-www-form-urlencoded" },
				}
			);

			const results = response.data.elements;

			if (!results.length) {
				setStations([]);
				return;
			}

			const enrichedStations = await Promise.all(
				results.map(async (station) => {
					const distance = turf.distance(
						turf.point([lon, lat]),
						turf.point([station.lon, station.lat]),
						{ units: "kilometers" }
					);

					// Get the best possible phone tag from OSM
					const tags = station.tags || {};
					const phone =
						tags["contact:phone"] || tags.phone || tags.contact || "N/A";

					let address = "Address not available";
					try {
						const geoRes = await axios.get(
							`https://nominatim.openstreetmap.org/reverse`,
							{
								params: {
									lat: station.lat,
									lon: station.lon,
									format: "json",
								},
								headers: {
									"Accept-Language": "en",
								},
							}
						);
						address = geoRes.data.display_name || address;
					} catch (e) {
						console.warn(`Failed to fetch address for station ${station.id}`);
					}

					return {
						id: station.id,
						name: tags.name || "Unnamed Police Station",
						lat: station.lat,
						lon: station.lon,
						phone,
						distance: distance.toFixed(2),
						address,
					};
				})
			);

			setStations(enrichedStations);
		} catch (err) {
			setError("Failed to fetch police stations.");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (!navigator.geolocation) {
			setError("Geolocation not supported by your browser.");
			setLoading(false);
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(position) => {
				const { latitude, longitude } = position.coords;
				setUserLocation({ lat: latitude, lon: longitude });
				fetchStations(latitude, longitude);
			},
			() => {
				setError("Unable to retrieve your location.");
				setLoading(false);
			}
		);
	}, []);

	return (
        <Layout>
		<div className="nearby-container">
			<h2>Nearby Police Stations</h2>

			{loading && <p className="info">Loading map and police stations...</p>}
			{error && <p className="error">{error}</p>}

			{!loading && userLocation && (
				<MapContainer
					center={[userLocation.lat, userLocation.lon]}
					zoom={13}
					scrollWheelZoom={true}
					className="map"
				>
					<TileLayer
						attribution="&copy; OpenStreetMap contributors"
						url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					/>
					<Marker position={[userLocation.lat, userLocation.lon]}>
						<Popup>Your Location</Popup>
					</Marker>

					{stations.map((station) => (
						<Marker key={station.id} position={[station.lat, station.lon]}>
							<Popup>
								<strong>{station.name}</strong>
								<br />
								📍 {station.distance} km
								<br />
								🗺️ {station.address}
								<br />
								☎️ {station.phone}
							</Popup>
						</Marker>
					))}
				</MapContainer>
			)}

			{!loading && stations.length > 0 && (
				<div className="station-list">
					{stations.map((station) => (
						<StationCard key={station.id} station={station} />
					))}
				</div>
			)}

			{!loading && stations.length === 0 && !error && (
				<p className="info">
					No nearby police stations found within {radiusKm} km.
				</p>
			)}
		</div>
        </Layout>
	);
};

export default NearbyPoliceStations;
