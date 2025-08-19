// File: src/pages/LegalSuggest.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../assets/styles/legalSuggest.css';

const LegalSuggest = () => {
  const [text, setText] = useState('');
  const [sectionQuery, setSectionQuery] = useState('');
  const [result, setResult] = useState(null);
  const [sectionInfo, setSectionInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingSection, setLoadingSection] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await axios.post('http://localhost:5000/api/legal-suggest', { text });
      setResult(res.data);
    } catch (err) {
      setResult({ error: 'Something went wrong. Try again.' });
    }
    setLoading(false);
  };

  const handleSectionSubmit = async (e) => {
    e.preventDefault();
    if (!sectionQuery) return;
    setLoadingSection(true);
    setSectionInfo(null);
    try {
      const res = await axios.post('http://localhost:5000/api/section-info', { text: sectionQuery });
      setSectionInfo(res.data);
    } catch (err) {
      setSectionInfo({ error: 'Could not fetch section info. Try again.' });
    }
    setLoadingSection(false);
  };

  const handleFIRClick = () => {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (isLoggedIn) navigate('/fir-form');
    else navigate('/login', { state: { from: '/fir-filing' } });
  };

  return (
    <div className="legal-container">
      <h2>Legal Section Suggestion</h2>

      {/* Incident Suggestion Form */}
      <form onSubmit={handleSubmit} className="legal-form">
        <textarea
          placeholder="Describe the incident..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Suggest Sections'}
        </button>
      </form>

      {result && (
        <div className="legal-result">
          {result.error ? (
            <p className="error">{result.error}</p>
          ) : (
            <>
              <h3>Suggested Sections</h3>
              <ul>{result.sections.map((sec, i) => <li key={i}>{sec}</li>)}</ul>

              <p><strong>Penalty:</strong> {result.penalty}</p>
              <p><strong>Classification:</strong> {result.classification}</p>

              {result.evidence?.length > 0 && (
                <>
                  <h4>Suggested Evidence</h4>
                  <ul>{result.evidence.map((item, i) => <li key={i}>{item}</li>)}</ul>
                </>
              )}

              {result.links?.length > 0 && (
                <>
                  <h4>References</h4>
                  <ul>
                    {result.links.map((link, i) => (
                      <li key={i}>
                        <a href={link.url} target="_blank" rel="noreferrer">{link.title}</a>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {result.suggestFIR && (
                <button className="file-fir-btn" onClick={handleFIRClick}>File FIR</button>
              )}
            </>
          )}
        </div>
      )}

      <hr />

      {/* Section Info Form */}
      <h2>Get Info About a Section</h2>
      <form onSubmit={handleSectionSubmit} className="legal-form">
        <input
          type="text"
          placeholder="Enter Section Number or Name..."
          value={sectionQuery}
          onChange={(e) => setSectionQuery(e.target.value)}
          required
        />
        <button type="submit" disabled={loadingSection}>
          {loadingSection ? 'Fetching...' : 'Get Section Info'}
        </button>
      </form>

      {sectionInfo && (
        <div className="legal-result">
          {sectionInfo.error ? (
            <p className="error">{sectionInfo.error}</p>
          ) : (
            <>
              <h3>{sectionInfo.section}</h3>
              <p><strong>Description:</strong> {sectionInfo.description}</p>
              <p><strong>Penalty:</strong> {sectionInfo.penalty}</p>
              {sectionInfo.links?.length > 0 && (
                <>
                  <h4>References</h4>
                  <ul>
                    {sectionInfo.links.map((link, i) => (
                      <li key={i}>
                        <a href={link.url} target="_blank" rel="noreferrer">{link.title}</a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default LegalSuggest;
