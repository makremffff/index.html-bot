// server.js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const users = new Map();

function ensureUser(id) {
  if (!users.has(id)) {
    users.set(id, {
      clicks: 0,
      usdt: 0,
      counter: 30,
      autoClickEnabled: false,
      timeLeft: 10800,
      mysteryLastClaim: 0,
      quickLastClaim: 0,
      joined: false
    });
  }
}

app.get('/api/user/:id', (req, res) => {
  const id = Number(req.params.id);
  ensureUser(id);
  res.json(users.get(id));
});

app.post('/api/user/:id', (req, res) => {
  const id = Number(req.params.id);
  ensureUser(id);
  Object.assign(users.get(id), req.body);
  res.json({ success: true, user: users.get(id) });
});

module.exports = app;
