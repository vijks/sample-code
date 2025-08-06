const express = require('express');
const router = express.Router();
const Client = require('../models/Client');
const { protect } = require('../middleware/authMiddleware');

// GET all clients
router.get('/', protect, async (req, res) => {
  try {
    const clients = await Client.find().populate('projects');
    res.json(clients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a specific client
router.get('/:id', protect, getClient, (req, res) => {
  res.json(res.client);
});

// CREATE a client
router.post('/', protect, async (req, res) => {
  const client = new Client({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
  });

  try {
    const newClient = await client.save();
    res.status(201).json(newClient);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE a client
router.patch('/:id', protect, getClient, async (req, res) => {
  if (req.body.name != null) {
    res.client.name = req.body.name;
  }
  if (req.body.email != null) {
    res.client.email = req.body.email;
  }
  if (req.body.phone != null) {
    res.client.phone = req.body.phone;
  }
  if (req.body.address != null) {
    res.client.address = req.body.address;
  }

  try {
    const updatedClient = await res.client.save();
    res.json(updatedClient);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a client
router.delete('/:id', protect, getClient, async (req, res) => {
  try {
    await res.client.remove();
    res.json({ message: 'Deleted Client' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

async function getClient(req, res, next) {
  let client;
  try {
    client = await Client.findById(req.params.id).populate('projects');
    if (client == null) {
      return res.status(404).json({ message: 'Cannot find client' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.client = client;
  next();
}

module.exports = router;
