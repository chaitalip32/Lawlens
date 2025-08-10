//frontend/src/auth/Register.js
import React, { useState } from 'react';
import axios from 'axios';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    dob: '',
    password: '',
    confirmPassword: '',
    role: 'Citizen',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverMessage, setServerMessage] = useState('');

  // Validation
  const validateField = (name, value) => {
    let message = '';
    switch (name) {
      case 'fullName':
        if (!value.trim()) message = 'Full Name is required';
        break;
      case 'email':
        if (!value) message = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          message = 'Invalid email format';
        break;
      case 'phone':
        if (!value) message = 'Phone is required';
        else if (!/^\d{10}$/.test(value))
          message = 'Phone must be 10 digits';
        break;
      case 'password':
        if (value.length < 6)
          message = 'Password must be at least 6 characters';
        break;
      case 'confirmPassword':
        if (value !== formData.password)
          message = 'Passwords do not match';
        break;
      default:
        break;
    }
    setErrors((prev) => ({ ...prev, [name]: message }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let hasError = false;
    Object.keys(formData).forEach((key) => {
      validateField(key, formData[key]);
      if (!formData[key]) hasError = true;
    });
    if (hasError) return;

    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
      setServerMessage(res.data.msg || 'Registration successful!');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        dob: '',
        password: '',
        confirmPassword: '',
        role: 'Citizen',
      });
      setErrors({});
    } catch (err) {
      setServerMessage(err.response?.data?.msg || 'Registration failed.');
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      {serverMessage && (
        <div className={serverMessage.includes('success') ? 'auth-success' : 'auth-error'}>
          {serverMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={handleChange}
        />
        {errors.fullName && <span className="auth-error">{errors.fullName}</span>}

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className="auth-error">{errors.email}</span>}

        <label>Phone Number</label>
        <input
          type="text"
          name="phone"
          placeholder="10-digit phone number"
          value={formData.phone}
          onChange={handleChange}
        />
        {errors.phone && <span className="auth-error">{errors.phone}</span>}

        <label>Address</label>
        <input
          type="text"
          name="address"
          placeholder="Enter your address"
          value={formData.address}
          onChange={handleChange}
        />

        <label>Date of Birth</label>
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
        />

        <label>Password</label>
        <div className="password-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="toggle-password"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>
        {errors.password && <span className="auth-error">{errors.password}</span>}

        <label>Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          placeholder="Re-enter password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && (
          <span className="auth-error">{errors.confirmPassword}</span>
        )}

        {/* Role Selection */}
        <div className="role-section">
          <label className="role-label">Choose Your Role</label>
          <p className="role-helper-text">
            Pick the role that best describes your position. This will decide your access level in the system.
          </p>
          <div className="role-options">
            <label>
              <input
                type="radio"
                name="role"
                value="Citizen"
                checked={formData.role === 'Citizen'}
                onChange={handleChange}
              />
              Citizen
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="Police"
                checked={formData.role === 'Police'}
                onChange={handleChange}
              />
              Police
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="Admin"
                checked={formData.role === 'Admin'}
                onChange={handleChange}
              />
              Admin
            </label>
          </div>
        </div>

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default Register;
