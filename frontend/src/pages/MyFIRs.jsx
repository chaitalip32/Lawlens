import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';

const MyFIRs = () => {
  const [firs, setFirs] = useState([]);
  const email = sessionStorage.getItem('userEmail');

  useEffect(() => {
    if (email) {
      axios.get(`http://localhost:5000/api/fir/by-user?email=${email}`)
        .then(res => setFirs(res.data))
        .catch(() => setFirs([]));
    }
  }, [email]);

  return (
    <Layout>
      <div className="fir-form-container">
        <h2>My Submitted FIRs</h2>
        {firs.length === 0 ? (
          <p>No FIRs submitted yet.</p>
        ) : (
          firs.map(fir => (
            <div key={fir._id} className="fir-status-card">
              <h4>FIR ID: {fir.firId}</h4>
              <p>Status: <strong>{fir.status}</strong></p>
              <p>Incident: {fir.incident}</p>
              <p>Location: {fir.location}</p>
              <p>Submitted on: {new Date(fir.datetime).toLocaleString()}</p>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
};

export default MyFIRs;
