const express = require('express');
const router = express.Router();
const axios = require('axios');

const LLAMA_API_KEY = process.env.LLAMA_API_KEY;
const LLAMA_API_URL = process.env.LLAMA_API_URL;

router.post('/legal-suggest', async (req, res) => {
  const { text } = req.body;

  const prompt = `
You are a top-tier AI legal assistant trained extensively in Indian Penal Code (IPC), CrPC, and Indian case law.

Task:
1. Analyze the following user-described incident:
   "${text}"

2. If relevant, suggest:
   - Applicable IPC/CrPC sections
   - Penalties as per Indian law
   - Cognizable or non-cognizable classification
   - Supporting evidence the user should gather to file a case (e.g., documents, CCTV, witness)
   - Clear message: If this qualifies for an FIR, recommend the user file it.

3. If the prompt is unrelated to law or doesn’t describe a legal incident, respond with:
{
  "error": "The input doesn't seem to describe a recognizable legal incident. Please try rephrasing your issue with more specific details."
}

Return only JSON in this format:

{
  "sections": [ "Section 354 - Assault on Woman", ... ],
  "penalty": "Up to 5 years imprisonment or fine",
  "classification": "Cognizable",
  "evidence": [ "Victim statement", "CCTV footage", "Medical report" ],
  "links": [
    { "title": "Section 354 IPC Explanation", "url": "https://indiankanoon.org/doc/12345678/" }
  ],
  "suggestFIR": true
}
`;

  try {
    const response = await axios.post(LLAMA_API_URL, {
      model: 'llama3-70b-8192',
      messages: [
        { role: 'system', content: 'You are an expert legal assistant for Indian criminal law.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.3,
      max_tokens: 1000
    }, {
      headers: {
        'Authorization': `Bearer ${LLAMA_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    const content = response.data.choices[0].message.content;

    // Try to parse JSON
    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch (e) {
      return res.status(500).json({ error: 'AI returned invalid format. Please rephrase your incident.' });
    }

    // Handle user error
    if (parsed.error) {
      return res.status(400).json({ error: parsed.error });
    }

    res.json(parsed);
  } catch (err) {
    console.error('Llama API Error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Your input may not be legally valid or relevant. Please recheck and try again with a valid legal scenario.' });
  }
});

router.post('/section-info', async (req, res) => {
  const { text } = req.body; // Section number or name

  const prompt = `
You are a top-tier AI legal assistant.

Task:
Provide detailed information about the Indian law section "${text}" including:
- Description of the section
- Penalty
- Classification (Cognizable / Non-Cognizable)
- Relevant reference links

Return only JSON in this format:
{
  "section": "Section 354 IPC",
  "description": "Assault or criminal force on a woman...",
  "penalty": "Up to 5 years imprisonment or fine",
  "links": [
    {"title": "Section 354 IPC Explanation", "url": "https://indiankanoon.org/doc/12345678/"}
  ]
}
`;

  try {
    const response = await axios.post(LLAMA_API_URL, {
      model: 'llama3-70b-8192',
      messages: [
        { role: 'system', content: 'You are an expert legal assistant for Indian criminal law.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.3,
      max_tokens: 1000
    }, {
      headers: {
        'Authorization': `Bearer ${LLAMA_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    let parsed;
    try { parsed = JSON.parse(response.data.choices[0].message.content); } 
    catch (e) { return res.status(500).json({ error: 'AI returned invalid format.' }); }

    res.json(parsed);

  } catch (err) {
    console.error('Llama API Error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Could not fetch section information. Try again.' });
  }
});

module.exports = router;
