const express = require('express');
const router = express.Router();
const Addon = require('../models/Addon');

// GET all addons
router.get('/', async (req, res) => {
  try {
    const addons = await Addon.find();
    res.json(addons);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single addon
router.get('/:id', getAddon, (req, res) => {
  res.json(res.locals.addon);
});

// CREATE a new addon
router.post('/', async (req, res) => {
  const addon = new Addon({
    name: req.body.name,
    description: req.body.description,
    cost: req.body.cost,
  });

  try {
    const newAddon = await addon.save();
    res.status(201).json(newAddon);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE an addon
router.put('/:id', getAddon, async (req, res) => {
  if (req.body.name != null) {
    res.locals.addon.name = req.body.name;
  }
  if (req.body.description != null) {
    res.locals.addon.description = req.body.description;
  }
  if (req.body.cost != null) {
    res.locals.addon.cost = req.body.cost;
  }
  try {
    const updatedAddon = await res.locals.addon.save();
    res.json(updatedAddon);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE an addon
router.delete('/:id', getAddon, async (req, res) => {
  try {
    await res.locals.addon.remove();
    res.json({ message: 'Deleted Addon' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Middleware function to get a single addon by ID
async function getAddon(req, res, next) {
  let addon;
  try {
    addon = await Addon.findById(req.params.id);
    if (addon == null) {
      return res.status(404).json({ message: 'Cannot find addon' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.locals.addon = addon;
  next();
}

module.exports = router;
