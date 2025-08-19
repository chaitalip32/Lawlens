/** @format */

import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/styles/digitalLocker.css";
import { AiOutlineDownload, AiOutlineDelete } from "react-icons/ai";

const API_BASE = "http://localhost:5000";

const DigitalLocker = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [description, setDescription] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [message, setMessage] = useState("");

  const email = sessionStorage.getItem("userEmail"); // must exist

  // Fetch all uploaded files for this user
  useEffect(() => {
    const fetchFiles = async () => {
      if (!email) return;
      try {
        const res = await axios.get(
          `${API_BASE}/api/locker/by-user-email?email=${email}`
        );
        setUploadedFiles(res.data);
      } catch (err) {
        console.error("Fetch files error:", err);
      }
    };

    fetchFiles();
  }, [email]);

  // Upload file handler
  const handleUpload = async () => {
    if (!selectedFile) return setMessage("Please select a file");
    if (!description) return setMessage("Please enter a description");
    if (!email) return setMessage("No email found in sessionStorage");

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("description", description);
    formData.append("email", email);

    try {
      const res = await axios.post(`${API_BASE}/api/locker/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        setUploadedFiles([res.data.entry, ...uploadedFiles]);
        setMessage("File uploaded successfully!");
        setSelectedFile(null);
        setDescription("");
      } else {
        setMessage(res.data.msg || "Upload failed");
      }
    } catch (err) {
      console.error("Upload error:", err.response?.data || err.message);
      const serverMsg =
        err.response?.data?.msg || "Server error. Upload failed.";
      setMessage(serverMsg);
    }
  };

  // Delete file handler
  const handleDelete = async (fileId) => {
    if (!window.confirm("Are you sure you want to delete this file?")) return;

    try {
      const res = await axios.delete(`${API_BASE}/api/locker/${fileId}`);
      if (res.data.success) {
        setUploadedFiles(uploadedFiles.filter((file) => file._id !== fileId));
        setMessage("File deleted successfully!");
      } else {
        setMessage(res.data.msg || "Failed to delete file");
      }
    } catch (err) {
      console.error("Delete error:", err.response?.data || err.message);
      setMessage("Server error. Could not delete file.");
    }
  };

  // File preview component
  const renderFilePreview = (file) => {
    const fileUrl = `${API_BASE}/uploads/${file.fileName}`;
    const ext = file.originalName.split(".").pop().toLowerCase();

    if (["png", "jpg", "jpeg"].includes(ext)) {
      return (
        <img src={fileUrl} alt={file.originalName} className="file-preview" />
      );
    } else if (ext === "pdf") {
      return (
        <iframe
          src={fileUrl}
          width="100%"
          height="200px"
          title={file.originalName}
        ></iframe>
      );
    } else {
      return <p>📄 {file.originalName}</p>;
    }
  };

  return (
    <div className="locker-container">
      <h2>My Documents</h2>

      <div className="upload-box">
        <input
          type="file"
          onChange={(e) => setSelectedFile(e.target.files[0])}
        />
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
            {uploadedFiles.map((file) => (
              <div key={file._id} className="file-card">
                {renderFilePreview(file)}
                <div className="file-name-row">
                  <span className="file-name">{file.originalName}</span>

                  <a
                    href={`${API_BASE}/uploads/${file.fileName}`}
                    download
                    title="Download"
                    style={{
                      marginLeft: "10px",
                      fontSize: "22px",
                      color: "#1e8449",
                    }}
                  >
                    <AiOutlineDownload />
                  </a>

                  <button
                    onClick={() => handleDelete(file._id)}
                    title="Delete"
                    style={{
                      backgroundColor: "transparent",
                      border: "none",
                      fontSize: "22px",
                      color: "red",
                      marginLeft: "10px",
                      cursor: "pointer",
                    }}
                  >
                    <AiOutlineDelete />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DigitalLocker;
