const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const { protect } = require('../middleware/authMiddleware');

// GET all expenses
router.get('/', protect, async (req, res) => {
  try {
    const expenses = await Expense.find().populate('project');
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a specific expense
router.get('/:id', protect, getExpense, (req, res) => {
  res.json(res.expense);
});

// CREATE an expense
router.post('/', protect, async (req, res) => {
  const expense = new Expense({
    project: req.body.project,
    category: req.body.category,
    description: req.body.description,
    amount: req.body.amount,
    date: req.body.date,
  });

  try {
    const newExpense = await expense.save();
    res.status(201).json(newExpense);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE an expense
router.patch('/:id', protect, getExpense, async (req, res) => {
    if (req.body.project != null) {
        res.expense.project = req.body.project;
    }
    if (req.body.category != null) {
        res.expense.category = req.body.category;
    }
    if (req.body.description != null) {
        res.expense.description = req.body.description;
    }
    if (req.body.amount != null) {
        res.expense.amount = req.body.amount;
    }
    if (req.body.date != null) {
        res.expense.date = req.body.date;
    }

  try {
    const updatedExpense = await res.expense.save();
    res.json(updatedExpense);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE an expense
router.delete('/:id', protect, getExpense, async (req, res) => {
  try {
    await res.expense.remove();
    res.json({ message: 'Deleted Expense' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

async function getExpense(req, res, next) {
  let expense;
  try {
    expense = await Expense.findById(req.params.id).populate('project');
    if (expense == null) {
      return res.status(404).json({ message: 'Cannot find expense' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.expense = expense;
  next();
}

module.exports = router;
