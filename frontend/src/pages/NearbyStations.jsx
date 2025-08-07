import React, { useEffect, useState } from 'react';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '500px',
};

const defaultCenter = { lat: 19.0760, lng: 72.8777 }; // Mumbai fallback

function NearbyPoliceMap() {
  const [userLocation, setUserLocation] = useState(defaultCenter);
  const [places, setPlaces] = useState([]);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY, // ✅ correct for CRA
    libraries: ['places'],
  });

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        console.warn("Location permission denied. Using default location.");
      }
    );
  }, []);

  const onLoadMap = (map) => {
    const service = new window.google.maps.places.PlacesService(map);

    const request = {
      location: userLocation,
      radius: 5000,
      keyword: 'police station',
    };

    service.nearbySearch(request, (results, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        setPlaces(results);
      }
    });
  };

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={userLocation}
      zoom={14}
      onLoad={onLoadMap}
    >
      <Marker position={userLocation} />
      {places.map((place, i) => (
        <Marker key={i} position={place.geometry.location} />
      ))}
    </GoogleMap>
  ) : (
    <p>Loading map...</p>
  );
}

export default NearbyPoliceMap;
