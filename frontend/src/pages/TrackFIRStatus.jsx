import React, { useState } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';
import '../assets/styles/fir.css';
import '../assets/styles/firStatusTracking.css';

const TrackFIRStatus = () => {
  const [searchInput, setSearchInput] = useState('');
  const [firs, setFirs] = useState([]);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false); // 🆕 track if user searched

  const handleSearch = async () => {
    try {
      setError('');
      setSearched(true); // user triggered search
      let res;

      if (/^[A-Z0-9]{8}$/i.test(searchInput.trim())) {
        res = await axios.get(`http://localhost:5000/api/fir/status/${searchInput.trim()}`);
        setFirs([res.data]);
      } else if (searchInput.includes('@')) {
        res = await axios.get(`http://localhost:5000/api/fir/by-user?email=${searchInput.trim()}`);
        setFirs(res.data);
      } else {
        res = await axios.get(`http://localhost:5000/api/fir/by-user?phone=${searchInput.trim()}`);
        setFirs(res.data);
      }
    } catch (err) {
      console.error(err);
      setFirs([]);
      setError('Failed to fetch FIR status. Please check the input or try again.');
    }
  };

  return (
    <Layout>
      <div className="fir-track-wrapper">
        <div className="fir-form-container">
          <h2>Track FIR Status</h2>

          <div className="search-group">
            <input
              type="text"
              placeholder="Enter FIR ID, Email or Phone"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button onClick={handleSearch}>Search</button>
          </div>

          {error && <p className="error-msg">{error}</p>}

          {firs.length > 0 && firs.map(fir => (
            <div key={fir.firId || fir._id} className="fir-status-card">
              <h4>FIR ID: {fir.firId}</h4>
              <p>Status: <strong>{fir.status}</strong></p>
              <h5>Timeline:</h5>
              <ul>
                {fir.statusHistory?.map((entry, i) => (
                  <li key={i}>
                    {entry.status} - {new Date(entry.timestamp).toLocaleString()}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {searched && firs.length === 0 && !error && (
            <p className="no-records">No FIR records found. Please check your input.</p>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default TrackFIRStatus;
  