import React, { useState } from 'react';
import Layout from '../components/Layout';
import '../assets/styles/fir.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FirFiling = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    incident: '',
    location: '',
    datetime: '',
    suspect: '',
    otp: ''
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpStatus, setOtpStatus] = useState('');
  const [otpError, setOtpError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendOTP = async () => {
    try {
      await axios.post('http://localhost:5000/api/otp/send-otp', { email: formData.email });
      setOtpSent(true);
      setOtpStatus('OTP sent successfully.');
      setOtpError('');
    } catch {
      setOtpError('Failed to send OTP.');
      setOtpStatus('');
    }
  };

  const verifyOTP = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/otp/verify-otp', {
        email: formData.email,
        otp: formData.otp
      });
      if (res.data.success) {
        setOtpVerified(true);
        setOtpStatus('OTP verified successfully. You can now submit the FIR.');
        setOtpError('');
      } else {
        setOtpError('Invalid OTP.');
        setOtpStatus('');
      }
    } catch {
      setOtpError('Error verifying OTP.');
      setOtpStatus('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otpVerified) {
      setOtpError('Please verify OTP before submitting FIR');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/fir/submit', formData);
      navigate('/fir-success');
    } catch {
      setOtpError('Failed to submit FIR.');
    }
  };

  return (
    <Layout>
      <div className="fir-form-container">
        <h2>FIR Filing Form</h2>

        <form onSubmit={handleSubmit}>
          <fieldset>
            <legend>Personal Details</legend>
            <input name="fullName" onChange={handleChange} placeholder="Full Name" required />
            <input name="email" onChange={handleChange} placeholder="Email" type="email" required />
            <input name="phone" onChange={handleChange} placeholder="Phone Number" required />
          </fieldset>

          <fieldset>
            <legend>Incident Details</legend>
            <textarea name="incident" onChange={handleChange} placeholder="Describe the incident" required />
            <input name="location" onChange={handleChange} placeholder="Location" />
            <input name="datetime" onChange={handleChange} type="datetime-local" required />
          </fieldset>

          <fieldset>
            <legend>Suspect Details (Optional)</legend>
            <input name="suspect" onChange={handleChange} placeholder="Name / Description" />
          </fieldset>

          <fieldset>
            <legend>Email / OTP Confirmation</legend>
            <input name="otp" onChange={handleChange} placeholder="Enter OTP" />
            <div className="otp-btns">
              <button type="button" onClick={sendOTP} disabled={otpSent}>Send OTP</button>
              <button type="button" onClick={verifyOTP} disabled={otpVerified}>Verify OTP</button>
            </div>
            {otpStatus && <div className="otp-status success">{otpStatus}</div>}
            {otpError && <div className="otp-status error">{otpError}</div>}
          </fieldset>

          <fieldset>
            <legend>Disclaimer</legend>
            <p>By submitting, you confirm that the information provided is true to the best of your knowledge.</p>
          </fieldset>

          <button type="submit" disabled={!otpVerified}>Submit FIR</button>
        </form>
      </div>
    </Layout>
  );
};

export default FirFiling;
