  import React, { useState, useEffect } from "react";
  import axios from "axios";
  import { useNavigate } from "react-router-dom"; // ✅ import this
  import "../assets/styles/FIRForm.css";

  export default function FIRForm() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [stations, setStations] = useState([]);
    const [otpSent, setOtpSent] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);
    const [formData, setFormData] = useState({
      complainantType: "",
      complainantName: "",
      complainantContact: "",
      complainantEmail: "",
      crimeType: "",
      crimeDescription: "",
      crimeLocationAddress: "",
      victimName: "",
      victimGender: "",
      victimDOB: "",
      victimContact: "",
      suspectDetails: "",
      assignedStation: ""
    });
    const [errors, setErrors] = useState({});
    const [otp, setOtp] = useState("");

    useEffect(() => {
      axios.get("http://localhost:5000/api/stations").then(res => setStations(res.data));
    }, []);

    const validateStep1 = () => {
      let temp = {};
      if (!formData.complainantType) temp.complainantType = "Select complainant type";
      if (!formData.complainantName) temp.complainantName = "Enter name";
      if (!/^\d{10}$/.test(formData.complainantContact)) temp.complainantContact = "Enter valid 10-digit contact";
      if (!/^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.complainantEmail)) temp.complainantEmail = "Enter valid email";
      if (!formData.crimeType) temp.crimeType = "Select crime type";
      if (!formData.crimeDescription) temp.crimeDescription = "Enter description";
      if (!formData.crimeLocationAddress) temp.crimeLocationAddress = "Enter crime address";
      if (!formData.assignedStation) temp.assignedStation = "Select station";
      setErrors(temp);
      return Object.keys(temp).length === 0;
    };

    const sendOtp = () => {
      axios.post("http://localhost:5000/api/fir/send-otp", { email: formData.complainantEmail })
        .then(() => setOtpSent(true))
        .catch(() => alert("Error sending OTP"));
    };

    const verifyOtp = () => {
      axios.post("http://localhost:5000/api/fir/verify-otp", { email: formData.complainantEmail, otp })
        .then(() => setOtpVerified(true))
        .catch(() => alert("Invalid OTP"));
    };

    const submitFIR = () => {
    axios.post("http://localhost:5000/api/fir/submit", formData)
      .then(res => {
        navigate(`/success?firNumber=${res.data.firNumber}`); // SPA redirect
      })
      .catch(err => {
        alert(err.response?.data?.message || "Error submitting FIR");
      });
  };


    return (
      <div className="fir-form-container">
        {step === 1 && (
          <div>
            <h2>Step 1: Complainant & Crime Details</h2>
            <select name="complainantType" value={formData.complainantType}
              onChange={e => setFormData({ ...formData, complainantType: e.target.value })}>
              <option value="">Select Complainant Type</option>
              <option value="Victim">Victim</option>
              <option value="Witness">Witness</option>
            </select>
            {errors.complainantType && <p className="error">{errors.complainantType}</p>}

            <input type="text" placeholder="Complainant Name"
              value={formData.complainantName}
              onChange={e => setFormData({ ...formData, complainantName: e.target.value })} />
            {errors.complainantName && <p className="error">{errors.complainantName}</p>}

            <input type="text" placeholder="Contact Number"
              value={formData.complainantContact}
              onChange={e => setFormData({ ...formData, complainantContact: e.target.value })} />
            {errors.complainantContact && <p className="error">{errors.complainantContact}</p>}

            <input type="email" placeholder="Email"
              value={formData.complainantEmail}
              onChange={e => setFormData({ ...formData, complainantEmail: e.target.value })} />
            {errors.complainantEmail && <p className="error">{errors.complainantEmail}</p>}

            <select name="crimeType" value={formData.crimeType}
              onChange={e => setFormData({ ...formData, crimeType: e.target.value })}>
              <option value="">Select Crime Type</option>
              <option value="Theft">Theft</option>
              <option value="Assault">Assault</option>
              <option value="Fraud">Fraud</option>
            </select>
            {errors.crimeType && <p className="error">{errors.crimeType}</p>}

            <textarea placeholder="Crime Description"
              value={formData.crimeDescription}
              onChange={e => setFormData({ ...formData, crimeDescription: e.target.value })}></textarea>
            {errors.crimeDescription && <p className="error">{errors.crimeDescription}</p>}

            <input type="text" placeholder="Crime Location Address"
              value={formData.crimeLocationAddress}
              onChange={e => setFormData({ ...formData, crimeLocationAddress: e.target.value })} />
            {errors.crimeLocationAddress && <p className="error">{errors.crimeLocationAddress}</p>}

            <select name="assignedStation" value={formData.assignedStation}
              onChange={e => setFormData({ ...formData, assignedStation: e.target.value })}>
              <option value="">Select Station</option>
              {stations.map(st => (
                <option key={st._id} value={st.name}>{st.name}</option>
              ))}
            </select>
            {errors.assignedStation && <p className="error">{errors.assignedStation}</p>}

            <button onClick={() => { if (validateStep1()) setStep(2) }}>Next</button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2>Step 2: Victim & OTP Verification</h2>
            <input type="text" placeholder="Victim Name"
              value={formData.victimName}
              onChange={e => setFormData({ ...formData, victimName: e.target.value })} />

            <select value={formData.victimGender}
              onChange={e => setFormData({ ...formData, victimGender: e.target.value })}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <input type="date" value={formData.victimDOB}
              max={new Date().toISOString().split("T")[0]} // ✅ disables future dates in picker
              onChange={e => setFormData({ ...formData, victimDOB: e.target.value })} />

            <input type="text" placeholder="Victim Contact"
              value={formData.victimContact}
              onChange={e => setFormData({ ...formData, victimContact: e.target.value })} />

            <textarea placeholder="Suspect Details"
              value={formData.suspectDetails}
              onChange={e => setFormData({ ...formData, suspectDetails: e.target.value })}></textarea>

            {!otpSent && <button onClick={sendOtp}>Get OTP</button>}
            {otpSent && !otpVerified && (
              <>
                <input type="text" placeholder="Enter OTP" value={otp} onChange={e => setOtp(e.target.value)} />
                <button onClick={verifyOtp}>Verify OTP</button>
              </>
            )}

            {otpVerified && <p className="success">OTP Verified! You can now submit the FIR.</p>}

            <p className="disclaimer">By submitting this FIR, you confirm all information provided is true to your knowledge.</p>

            <button onClick={() => setStep(1)}>Back</button>
            <button onClick={submitFIR} disabled={!otpVerified}>Submit FIR</button>
          </div>
        )}
      </div>
    );
  }
