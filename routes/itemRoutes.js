const express = require('express');
const Item = require('../models/Item');

const router = express.Router();

// GET all items
router.get('/', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// GET item by ID
router.get('/:id', async (req, res) => {
  const item = await Item.findById(req.params.id);
  res.json(item);
});

// POST create item
router.post('/', async (req, res) => {
  const newItem = new Item({
    name: req.body.name,
  });
  const savedItem = await newItem.save();
  res.json(savedItem);
});

// PUT update item
router.put('/:id', async (req, res) => {
  const updatedItem = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedItem);
});

// DELETE item
router.delete('/:id', async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: 'Item deleted' });
});

module.exports = router;
