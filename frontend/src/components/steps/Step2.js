// src/components/steps/Step2.js
import React, { useState } from "react";
import "../../assets/styles/FormWizard.css";

export default function Step2({ state, dispatch, onNext, onPrev }) {
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE",
      payload: { [e.target.name]: e.target.value },
    });
  };

  const handleFile = (e) => {
    const files = Array.from(e.target.files);
    dispatch({ type: "ADD_FILES", payload: files });
  };

  const removeFile = (i) => {
    dispatch({ type: "REMOVE_FILE", payload: i });
  };

  const validateStep = () => {
    let newErrors = {};

    if (!state.victimName?.trim()) {
      newErrors.victimName = "Please enter the victim's full name.";
    }
    if (!state.victimGender) {
      newErrors.victimGender = "Please select the victim's gender.";
    }
    if (!state.victimDOB) {
      newErrors.victimDOB = "Please select the victim's date of birth.";
    }
    if (!state.victimContact?.trim()) {
      newErrors.victimContact = "Please enter the victim's contact number.";
    } else if (!/^\d{10}$/.test(state.victimContact)) {
      newErrors.victimContact = "Contact number must be exactly 10 digits.";
    }
    if (!state.suspectDetails?.trim()) {
      newErrors.suspectDetails = "Please provide suspect details or write 'Unknown'.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      onNext();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="form-container">
      {/* Victim Info */}
      <div className="form-grid">
        <div className="form-row">
          <label>Victim Name</label>
          <input
            name="victimName"
            value={state.victimName || ""}
            onChange={handleChange}
          />
          {errors.victimName && <p className="error">{errors.victimName}</p>}
        </div>

        <div className="form-row">
          <label>Victim Gender</label>
          <select
            name="victimGender"
            value={state.victimGender || ""}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
            <option>Prefer Not to Say</option>
          </select>
          {errors.victimGender && <p className="error">{errors.victimGender}</p>}
        </div>
      </div>

      <div className="form-grid">
        <div className="form-row">
          <label>Victim DOB</label>
          <input
  type="date"
  name="victimDOB"
  value={state.victimDOB || ""}
  max={new Date().toISOString().split("T")[0]}
  onChange={handleChange}
/>

          {errors.victimDOB && <p className="error">{errors.victimDOB}</p>}
        </div>

        <div className="form-row">
          <label>Victim Contact</label>
          <input
            name="victimContact"
            value={state.victimContact || ""}
            onChange={handleChange}
          />
          {errors.victimContact && <p className="error">{errors.victimContact}</p>}
        </div>
      </div>

      <div className="form-row">
        <label>Suspect Details</label>
        <textarea
          name="suspectDetails"
          value={state.suspectDetails || ""}
          onChange={handleChange}
        />
        {errors.suspectDetails && <p className="error">{errors.suspectDetails}</p>}
      </div>

      {/* Media Upload */}
      <div className="form-row">
        <label>Attach Media (optional)</label>
        <input type="file" multiple onChange={handleFile} />
        <div className="file-preview">
          {state.mediaFiles?.map((f, i) => (
            <div key={i} className="file-chip">
              {f.name}
              <button
                type="button"
                style={{ marginLeft: 8 }}
                onClick={() => removeFile(i)}
              >
                x
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="button-group">
        <button className="btn ghost" onClick={onPrev}>
          Back
        </button>
        <button className="btn" onClick={handleNext}>
          Next
        </button>
      </div>
    </div>
  );
}
