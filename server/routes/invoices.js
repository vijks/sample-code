const express = require('express');
const router = express.Router();
const Invoice = require('../models/Invoice');
const { protect } = require('../middleware/authMiddleware');

// GET all invoices
router.get('/', protect, async (req, res) => {
  try {
    const invoices = await Invoice.find().populate('project').populate('client');
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a specific invoice
router.get('/:id', protect, getInvoice, (req, res) => {
  res.json(res.invoice);
});

// CREATE an invoice
router.post('/', protect, async (req, res) => {
  const invoice = new Invoice({
    invoiceNumber: req.body.invoiceNumber,
    project: req.body.project,
    client: req.body.client,
    amount: req.body.amount,
    dueDate: req.body.dueDate,
    status: req.body.status,
  });

  try {
    const newInvoice = await invoice.save();
    res.status(201).json(newInvoice);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE an invoice
router.patch('/:id', protect, getInvoice, async (req, res) => {
    if (req.body.invoiceNumber != null) {
        res.invoice.invoiceNumber = req.body.invoiceNumber;
    }
    if (req.body.project != null) {
        res.invoice.project = req.body.project;
    }
    if (req.body.client != null) {
        res.invoice.client = req.body.client;
    }
    if (req.body.amount != null) {
        res.invoice.amount = req.body.amount;
    }
    if (req.body.dueDate != null) {
        res.invoice.dueDate = req.body.dueDate;
    }
    if (req.body.status != null) {
        res.invoice.status = req.body.status;
    }

  try {
    const updatedInvoice = await res.invoice.save();
    res.json(updatedInvoice);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE an invoice
router.delete('/:id', protect, getInvoice, async (req, res) => {
  try {
    await res.invoice.remove();
    res.json({ message: 'Deleted Invoice' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

async function getInvoice(req, res, next) {
  let invoice;
  try {
    invoice = await Invoice.findById(req.params.id).populate('project').populate('client');
    if (invoice == null) {
      return res.status(404).json({ message: 'Cannot find invoice' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.invoice = invoice;
  next();
}

module.exports = router;
