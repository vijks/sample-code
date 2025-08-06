const express = require('express');
const router = express.Router();
const Invoice = require('../models/Invoice');
const Expense = require('../models/Expense');
const Project = require('../models/Project');
const { protect } = require('../middleware/authMiddleware');

// GET profit and loss
router.get('/profit-and-loss', protect, async (req, res) => {
  try {
    const totalIncome = await Invoice.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const totalExpenses = await Expense.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const income = totalIncome.length > 0 ? totalIncome[0].total : 0;
    const expenses = totalExpenses.length > 0 ? totalExpenses[0].total : 0;
    const profit = income - expenses;

    res.json({ income, expenses, profit });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET project report
router.get('/project-report', protect, async (req, res) => {
  try {
    const projects = await Project.find().populate('invoices').populate('expenses');
    const report = projects.map(project => {
      const income = project.invoices.reduce((total, invoice) => total + invoice.amount, 0);
      const expenses = project.expenses.reduce((total, expense) => total + expense.amount, 0);
      const profit = income - expenses;
      return {
        _id: project._id,
        name: project.name,
        income,
        expenses,
        profit,
      };
    });
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
