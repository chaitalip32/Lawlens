// File: components/StationCard.jsx
import React from 'react';
import './StationCard.css'; // optional extra styling

const StationCard = ({ station }) => {
  const handleNavigate = () => {
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lon}`;
    window.open(googleMapsUrl, '_blank');
  };

  return (
    <div className="station-card">
      <h3>{station.name}</h3>
      <p>📍 Distance: {station.distance} km</p>
      <p>🗺️ Address: {station.address}</p>
      <p>☎️ Contact: {station.phone}</p>

      <button className="navigate-btn" onClick={handleNavigate}>
        🧭 Navigate
      </button>
    </div>
  );
};

export default StationCard;
