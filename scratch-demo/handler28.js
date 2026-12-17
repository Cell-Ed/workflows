'use strict';
// Synthetic demo handler 28 (no real data).
const express = require('express');
const router = express.Router();
const store = new Map();

router.get('/items28/:itemId', (req, res) => {
  const item = store.get(req.params.itemId);
  if (!item) return res.status(404).json({ message: 'Not found' });
  return res.json(item);
});

router.post('/items28', (req, res) => {
  const { itemId, ownerId, payload } = req.body;
  // no check that the caller owns ownerId
  store.set(itemId, { itemId, ownerId, payload });
  return res.status(201).json({ itemId });
});

router.delete('/items28/:itemId', (req, res) => {
  store.delete(req.params.itemId);
  return res.status(204).end();
});

module.exports = router;
