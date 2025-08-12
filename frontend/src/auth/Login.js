import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  // Validation + status messages
  const [errors, setErrors] = useState({});
  const [serverMessage, setServerMessage] = useState('');

  // Real-time validation
  const validateField = (name, value) => {
    let message = '';
    if (name === 'email') {
      if (!value) message = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        message = 'Invalid email format';
    }
    if (name === 'password') {
      if (!value) message = 'Password is required';
    }
    setErrors((prev) => ({ ...prev, [name]: message }));
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  // Submit login form
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Final validation check
    let hasError = false;
    Object.keys(formData).forEach((key) => {
      validateField(key, formData[key]);
      if (!formData[key]) hasError = true;
    });
    if (hasError) return;

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData, {
        withCredentials: true, // for session cookies
      });

      // Store user in sessionStorage
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('userRole', res.data.user.role);
      sessionStorage.setItem('userName', res.data.user.fullName);
      sessionStorage.setItem('userName', res.data.user.fullName);
      sessionStorage.setItem('userEmail', res.data.user.email); // ✅ Store email
      // Redirect based on role
      if (res.data.user.role === 'Admin') navigate('/admin/');
      else if (res.data.user.role === 'Police') navigate('/police-dashboard');
      else navigate('/');

    } catch (err) {
      setServerMessage(err.response?.data?.msg || 'Login failed. Try again.');
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      {serverMessage && <div className="auth-error">{serverMessage}</div>}

      <form onSubmit={handleSubmit}>
        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className="auth-error">{errors.email}</span>}

        {/* Password */}
        <div className="password-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Password"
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

        <div className="forgot-password">
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>

        <button type="submit">Login</button>
      </form>

      <div className="auth-switch-wrapper">
        <p className="auth-switch-text">
          Not registered? <Link to="/register">Sign up here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
