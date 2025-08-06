const express = require('express');
const router = express.Router();
const Vendor = require('../models/Vendor');

// GET all vendors
router.get('/', async (req, res) => {
  try {
    const vendors = await Vendor.find();
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single vendor
router.get('/:id', getVendor, (req, res) => {
  res.json(res.locals.vendor);
});

// CREATE a new vendor
router.post('/', async (req, res) => {
  const vendor = new Vendor({
    name: req.body.name,
    contactPerson: req.body.contactPerson,
    phone: req.body.phone,
    email: req.body.email,
  });

  try {
    const newVendor = await vendor.save();
    res.status(201).json(newVendor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE a vendor
router.put('/:id', getVendor, async (req, res) => {
  if (req.body.name != null) {
    res.locals.vendor.name = req.body.name;
  }
  if (req.body.contactPerson != null) {
    res.locals.vendor.contactPerson = req.body.contactPerson;
  }
  if (req.body.phone != null) {
    res.locals.vendor.phone = req.body.phone;
  }
  if (req.body.email != null) {
    res.locals.vendor.email = req.body.email;
  }
  try {
    const updatedVendor = await res.locals.vendor.save();
    res.json(updatedVendor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a vendor
router.delete('/:id', getVendor, async (req, res) => {
  try {
    await res.locals.vendor.remove();
    res.json({ message: 'Deleted Vendor' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Middleware function to get a single vendor by ID
async function getVendor(req, res, next) {
  let vendor;
  try {
    vendor = await Vendor.findById(req.params.id);
    if (vendor == null) {
      return res.status(404).json({ message: 'Cannot find vendor' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.locals.vendor = vendor;
  next();
}

module.exports = router;
