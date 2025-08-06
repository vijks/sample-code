const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { protect } = require('../middleware/authMiddleware');

// GET all projects
router.get('/', protect, async (req, res) => {
  try {
    const projects = await Project.find().populate('client').populate('invoices').populate('expenses');
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a specific project
router.get('/:id', protect, getProject, (req, res) => {
  res.json(res.project);
});

// CREATE a project
router.post('/', protect, async (req, res) => {
  const project = new Project({
    name: req.body.name,
    address: req.body.address,
    client: req.body.client,
    startDate: req.body.startDate,
    endDate: req.body.endDate,
    budget: req.body.budget,
  });

  try {
    const newProject = await project.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE a project
router.patch('/:id', protect, getProject, async (req, res) => {
    if (req.body.name != null) {
        res.project.name = req.body.name;
    }
    if (req.body.address != null) {
        res.project.address = req.body.address;
    }
    if (req.body.client != null) {
        res.project.client = req.body.client;
    }
    if (req.body.startDate != null) {
        res.project.startDate = req.body.startDate;
    }
    if (req.body.endDate != null) {
        res.project.endDate = req.body.endDate;
    }
    if (req.body.budget != null) {
        res.project.budget = req.body.budget;
    }

  try {
    const updatedProject = await res.project.save();
    res.json(updatedProject);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a project
router.delete('/:id', protect, getProject, async (req, res) => {
  try {
    await res.project.remove();
    res.json({ message: 'Deleted Project' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

async function getProject(req, res, next) {
  let project;
  try {
    project = await Project.findById(req.params.id).populate('client').populate('invoices').populate('expenses');
    if (project == null) {
      return res.status(404).json({ message: 'Cannot find project' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.project = project;
  next();
}

module.exports = router;
