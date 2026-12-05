const express = require('express');
const { version } = require('../package.json');

const items = [
  { id: 1, name: 'Linux' },
  { id: 2, name: 'Git' },
  { id: 3, name: 'GitHub Actions' },
];

const app = express();

app.get('/', (req, res) => {
  res.type('text').send(`DevOps App v${version}\n`);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', version });
});

app.get('/api/items', (req, res) => {
  res.json(items);
});

app.get('/api/items/:id', (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) {
    return res.status(404).json({ error: 'not found' });
  }
  res.json(item);
});

module.exports = app;
