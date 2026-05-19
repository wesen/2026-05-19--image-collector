import express from 'express';
import cors from 'cors';
import { items, collections, user } from './data.js';

const app = express();
app.use(cors());
app.use(express.json());

// ── Items ──────────────────────────────────────────────────
app.get('/api/items', (req, res) => {
  res.json({ items });
});

app.get('/api/items/:id', (req, res) => {
  const item = items.find(i => i.id === req.params.id);
  item ? res.json({ item }) : res.status(404).json({ error: 'Not found' });
});

app.post('/api/items', (req, res) => {
  const newItem = { id: `new_${Date.now()}`, ...req.body, date: 'MAY 24', dateFull: 'MAY 24, 2026  12:00' };
  items.push(newItem);
  res.status(201).json({ item: newItem });
});

app.patch('/api/items/:id', (req, res) => {
  const idx = items.findIndex(i => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  items[idx] = { ...items[idx], ...req.body };
  res.json({ item: items[idx] });
});

app.delete('/api/items/:id', (req, res) => {
  const idx = items.findIndex(i => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  items.splice(idx, 1);
  res.json({ success: true });
});

// ── Collections ────────────────────────────────────────────
app.get('/api/collections', (req, res) => {
  res.json({ collections });
});

app.get('/api/collections/:id', (req, res) => {
  const coll = collections.find(c => c.id === req.params.id);
  if (!coll) return res.status(404).json({ error: 'Not found' });
  const collItems = items.filter(i => i.coll === req.params.id);
  res.json({ collection: coll, items: collItems });
});

app.post('/api/collections', (req, res) => {
  const newColl = { id: `new_${Date.now()}`, items: 0, public: false, date: 'MAY 24, 2026', ...req.body };
  collections.push(newColl);
  res.status(201).json({ collection: newColl });
});

app.patch('/api/collections/:id', (req, res) => {
  const idx = collections.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  collections[idx] = { ...collections[idx], ...req.body };
  res.json({ collection: collections[idx] });
});

// ── Search ─────────────────────────────────────────────────
app.get('/api/search', (req, res) => {
  let results = [...items];
  const { q, type, tag, collection } = req.query;
  if (q) {
    const ql = q.toLowerCase();
    results = results.filter(i =>
      i.name.toLowerCase().includes(ql) ||
      i.tags.some(t => t.toLowerCase().includes(ql))
    );
  }
  if (type) {
    const types = type.split(',');
    results = results.filter(i => types.includes(i.type));
  }
  if (tag) {
    const tags = tag.split(',');
    results = results.filter(i => tags.some(t => i.tags.includes(t)));
  }
  if (collection) {
    results = results.filter(i => i.coll === collection);
  }
  res.json({ items: results, total: results.length });
});

// ── User ───────────────────────────────────────────────────
app.get('/api/user', (req, res) => {
  res.json({ user: { ...user, itemCount: items.length, collCount: collections.length } });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Mock API server running at http://localhost:${PORT}`);
});
