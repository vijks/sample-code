const mongoose = require('mongoose');

const constructionSiteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  location: {
    type: String,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
  },
  budget: {
    type: Number,
    required: true,
  },
});

const ConstructionSite = mongoose.model('ConstructionSite', constructionSiteSchema);

module.exports = ConstructionSite;
