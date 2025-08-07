import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
// import '../assets/styles/myLocker.css'; // Make sure this exists

const MyLocker = () => {
  const [files, setFiles] = useState([]);
  const userId = sessionStorage.getItem('userId'); // ✅ Make sure you save userId on login

  useEffect(() => {
    if (userId) {
      axios.get(`http://localhost:5000/api/locker/by-user/${userId}`)
        .then(res => setFiles(res.data))
        .catch(() => setFiles([]));
    }
  }, [userId]);

  return (
    <Layout>
      <div className="fir-form-container">
        <h2>My Documents</h2>
        {files.length === 0 ? (
          <p>No files uploaded yet.</p>
        ) : (
          <div className="file-grid">
            {files.map(file => (
              <div key={file._id} className="file-card">
                <img
                  src={`/uploads/${file.fileName}`}
                  alt={file.originalName}
                  className="file-preview"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/placeholder.png"; // optional fallback
                  }}
                />
                <p>{file.originalName}</p>
                <a href={`/uploads/${file.fileName}`} download className="download-icon">
                  ⬇ Download
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default MyLocker;
