const express = require('express');
const cors = require('cors');
const db = require('./db');
const Quote = require('./models/Quote');

const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());

async function startApp() {
  await db.sync();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

app.get('/api/quotes', async (req, res) => {
  const quotes = await Quote.findAll({ order: [['createdAt', 'ASC']] });
  res.json(quotes);
});

app.post('/api/quotes', async (req, res) => {
  const { text, author } = req.body;

  if (!text || !author) {
    return res.status(400).json({ error: 'Text and author are required.' });
  }

  const quote = await Quote.create({ text, author });
  res.status(201).json(quote);
});

app.delete('/api/quotes/:id', async (req, res) => {
  const id = Number(req.params.id);
  const quote = await Quote.findByPk(id);

  if (!quote) {
    return res.status(404).json({ error: 'Quote not found.' });
  }

  await quote.destroy();
  res.status(204).send();
});

startApp();
