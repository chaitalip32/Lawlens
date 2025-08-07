// File: src/pages/LegalSuggest.jsx
import React, { useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import { useNavigate } from 'react-router-dom';
import '../assets/styles/legalSuggest.css';

const LegalSuggest = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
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

  const handleFIRClick = () => {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (isLoggedIn) {
      navigate('/fir-filing');
    } else {
      navigate('/login', { state: { from: '/fir-filing' } }); // <== Redirect path passed here
    }
  };

  return (
    <Layout>
      <div className="legal-container">
        <h2>Legal Section Suggestion</h2>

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
                <ul>
                  {result.sections.map((sec, i) => <li key={i}>{sec}</li>)}
                </ul>

                <p><strong>Penalty:</strong> {result.penalty}</p>
                <p><strong>Classification:</strong> {result.classification}</p>

                {result.evidence && (
                  <>
                    <h4>Suggested Evidence</h4>
                    <ul>
                      {result.evidence.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </>
                )}

                {result.links && result.links.length > 0 && (
                  <>
                    <h4>References</h4>
                    <ul>
                      {result.links.map((link, i) => (
                        <li key={i}>
                          <a href={link.url} target="_blank" rel="noreferrer">
                            {link.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {result.suggestFIR && (
                  <button className="file-fir-btn" onClick={handleFIRClick}>
                    File FIR
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default LegalSuggest;
