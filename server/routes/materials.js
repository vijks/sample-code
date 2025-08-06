const express = require('express');
const router = express.Router();
const Material = require('../models/Material');

// GET all materials
router.get('/', async (req, res) => {
  try {
    const materials = await Material.find().populate('supplier');
    res.json(materials);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single material
router.get('/:id', getMaterial, (req, res) => {
  res.json(res.locals.material);
});

// CREATE a new material
router.post('/', async (req, res) => {
  const material = new Material({
    name: req.body.name,
    supplier: req.body.supplier,
    cost: req.body.cost,
    quantity: req.body.quantity,
  });

  try {
    const newMaterial = await material.save();
    res.status(201).json(newMaterial);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE a material
router.put('/:id', getMaterial, async (req, res) => {
  if (req.body.name != null) {
    res.locals.material.name = req.body.name;
  }
  if (req.body.supplier != null) {
    res.locals.material.supplier = req.body.supplier;
  }
  if (req.body.cost != null) {
    res.locals.material.cost = req.body.cost;
  }
  if (req.body.quantity != null) {
    res.locals.material.quantity = req.body.quantity;
  }
  try {
    const updatedMaterial = await res.locals.material.save();
    res.json(updatedMaterial);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a material
router.delete('/:id', getMaterial, async (req, res) => {
  try {
    await res.locals.material.remove();
    res.json({ message: 'Deleted Material' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Middleware function to get a single material by ID
async function getMaterial(req, res, next) {
  let material;
  try {
    material = await Material.findById(req.params.id).populate('supplier');
    if (material == null) {
      return res.status(404).json({ message: 'Cannot find material' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.locals.material = material;
  next();
}

module.exports = router;
