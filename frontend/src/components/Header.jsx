// src/components/Header.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../assets/styles/header.css';
import { FaUserCircle } from 'react-icons/fa';
import GoogleTranslate from './GoogleTranslate';

const Header = () => {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  const userEmail = sessionStorage.getItem('userEmail');
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/login');
  };

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="nav-brand">LawLens</Link>
        <GoogleTranslate />

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          {isLoggedIn ? (
            <li ref={profileRef} className="profile-icon">
              <div
                className="profile-trigger"
                onClick={() => setShowProfile(!showProfile)}
              >
                <FaUserCircle size={28} />
              </div>
              {showProfile && (
                <div className="profile-dropdown">
                  <div className="profile-header">
                    <FaUserCircle size={50} className="profile-avatar" />
                    <p className="profile-email">{userEmail}</p>
                  </div>
                  <Link className="profile-link" to="/my-firs">📄 My FIRs</Link>
                  <Link className="profile-link" to="/digital-locker">📂 My Documents</Link>
                  <button className="logout-btn" onClick={handleLogout}>Logout</button>
                </div>
              )}
            </li>
          ) : (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
