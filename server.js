require('dotenv').config();
const path = require('path');
const express = require('express');
const { addKudos, getAllKudos } = require('./kudos');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/kudos', (req, res) => {
  res.json(getAllKudos());
});

app.post('/api/kudos', (req, res) => {
  try {
    const { name, message } = req.body || {};
    const kudos = addKudos(name, message);
    res.status(201).json(kudos);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Team Kudos Board running at http://localhost:${PORT}`);
});
