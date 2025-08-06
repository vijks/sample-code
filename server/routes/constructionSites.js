const express = require('express');
const router = express.Router();
const ConstructionSite = require('../models/ConstructionSite');

// GET all construction sites
router.get('/', async (req, res) => {
  try {
    const sites = await ConstructionSite.find();
    res.json(sites);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single construction site
router.get('/:id', getConstructionSite, (req, res) => {
  res.json(res.locals.constructionSite);
});

// CREATE a new construction site
router.post('/', async (req, res) => {
  const site = new ConstructionSite({
    name: req.body.name,
    location: req.body.location,
    startDate: req.body.startDate,
    endDate: req.body.endDate,
    budget: req.body.budget,
  });

  try {
    const newSite = await site.save();
    res.status(201).json(newSite);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE a construction site
router.put('/:id', getConstructionSite, async (req, res) => {
  if (req.body.name != null) {
    res.locals.constructionSite.name = req.body.name;
  }
  if (req.body.location != null) {
    res.locals.constructionSite.location = req.body.location;
  }
  if (req.body.startDate != null) {
    res.locals.constructionSite.startDate = req.body.startDate;
  }
  if (req.body.endDate != null) {
    res.locals.constructionSite.endDate = req.body.endDate;
  }
  if (req.body.budget != null) {
    res.locals.constructionSite.budget = req.body.budget;
  }
  try {
    const updatedSite = await res.locals.constructionSite.save();
    res.json(updatedSite);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a construction site
router.delete('/:id', getConstructionSite, async (req, res) => {
  try {
    await res.locals.constructionSite.remove();
    res.json({ message: 'Deleted Construction Site' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Middleware function to get a single construction site by ID
async function getConstructionSite(req, res, next) {
  let constructionSite;
  try {
    constructionSite = await ConstructionSite.findById(req.params.id);
    if (constructionSite == null) {
      return res.status(404).json({ message: 'Cannot find construction site' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.locals.constructionSite = constructionSite;
  next();
}

module.exports = router;
