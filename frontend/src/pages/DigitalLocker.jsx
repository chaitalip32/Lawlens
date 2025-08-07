import React, { useState } from 'react';
import Layout from '../components/Layout';
import '../assets/styles/digitalLocker.css';

const DigitalLocker = () => {
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [message, setMessage] = useState('');

  const handleUpload = async () => {
    if (!file) return setMessage('Please choose a file.');
    if (!description) return setMessage('Please enter a description.');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('description', description);

    const userId = sessionStorage.getItem('userId');
    if (userId) formData.append('userId', userId);

    try {
      const res = await fetch('http://localhost:5000/api/locker/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await res.json();
      if (result.success) {
        setUploadedFiles([...uploadedFiles, result.entry]);
        setMessage('File uploaded successfully!');
        setFile(null);
        setDescription('');
      } else {
        setMessage('Upload failed. Please try again.');
      }
    } catch (error) {
      console.error('Upload Error:', error);
      setMessage('Server error. Upload failed.');
    }
  };

  return (
    <Layout>
      <div className="locker-container">
        <h2>Digital Evidence Locker</h2>

        <div className="upload-box">
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          <textarea
            rows="2"
            placeholder="Enter a brief description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button onClick={handleUpload}>Upload</button>
          {message && <p className="locker-message">{message}</p>}
        </div>

        {uploadedFiles.length > 0 && (
          <div className="uploaded-files-grid">
            <h3>Your Uploaded Files</h3>
            <div className="file-grid">
              {uploadedFiles.map((entry) => {
                const fileUrl = `http://localhost:5000/uploads/${entry.fileName}`;
                const isImage = /\.(jpg|jpeg|png|gif)$/i.test(entry.originalName);
                const isPDF = /\.pdf$/i.test(entry.originalName);

                return (
                  <div key={entry._id} className="file-preview-card">
                    <a href={fileUrl} target="_blank" rel="noreferrer">
                      {isImage ? (
                        <img src={fileUrl} alt={entry.originalName} />
                      ) : isPDF ? (
                        <iframe src={fileUrl} title={entry.originalName} />
                      ) : (
                        <div className="file-icon">📄</div>
                      )}
                    </a>

                    <div className="file-name-row">
                      <span className="file-name">{entry.originalName}</span>
                      <a href={fileUrl} download title="Download">
                        ⬇️
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default DigitalLocker;
