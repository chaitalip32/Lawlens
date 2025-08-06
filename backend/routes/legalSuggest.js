// backend/index.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { exec } = require('child_process');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post('/api/legal-suggest', async (req, res) => {
  const { text } = req.body;

  const prompt = `
You are a legal assistant. A user describes an incident in plain language. Suggest applicable Indian laws:

Incident: "${text}"

Return this in JSON format:
{
  "sections": [ "Section Name - Description" ],
  "penalty": "Penalty details",
  "classification": "Cognizable / Non-cognizable",
  "links": [ { "title": "Title of case or resource", "url": "https://example.com" } ]
}
`;

  try {
    const ollamaCmd = `ollama run mistral -p ${JSON.stringify(prompt)}`;
    exec(ollamaCmd, (error, stdout, stderr) => {
      if (error) {
        console.error(error);
        return res.json({ error: 'Failed to generate suggestions' });
      }
      try {
        const jsonStart = stdout.indexOf('{');
        const jsonString = stdout.slice(jsonStart).trim();
        const data = JSON.parse(jsonString);
        res.json(data);
      } catch (e) {
        console.error('Parsing error:', e);
        res.json({ error: 'Invalid response from model' });
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
