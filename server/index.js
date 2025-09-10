require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const DYTE_API_KEY = process.env.DYTE_API_KEY;
const PRESET_NAME = process.env.PRESET_NAME || 'default';
const PORT = process.env.PORT || 4000;

app.post('/api/create-meeting', async (req, res) => {
  try {
    const title = req.body.title || '1-on-1 demo meeting';
    console.log('.......', DYTE_API_KEY)
    const response = await axios.post(
      'https://api.dyte.io/v2/meetings',
      { title },
      {
        headers: {
          Authorization: `${DYTE_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );
    res.json(response.data.data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create meeting', details: err.response?.data || err.message });
  }
});

app.post('/api/meetings/:meetingId/add-participant', async (req, res) => {
  try {
    const meetingId = req.params.meetingId;
    console.log('Meeting ID:', meetingId);
    const name = req.body.name || 'Guest';

    const payload = {
      "name": name,
      "picture": "https://i.imgur.com/test.jpg",
      "preset_name": PRESET_NAME,
      "custom_participant_id": "shra1234"
    }
    const response = await axios.post(
      `https://api.dyte.io/v2/meetings/${meetingId}/participants`,
      payload,
      { headers: { Authorization: `${DYTE_API_KEY}` } }
    );
    res.json(response.data.data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add participant', details: err.response?.data || err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
