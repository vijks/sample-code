const mongoose = require('mongoose');

const vendorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  contactPerson: {
    type: String,
    trim: true,
  },
  phone: {
    type: String,
  },
  email: {
    type: String,
  },
});

const Vendor = mongoose.model('Vendor', vendorSchema);

module.exports = Vendor;
