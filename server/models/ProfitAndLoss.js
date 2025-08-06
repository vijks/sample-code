const mongoose = require('mongoose');

const profitAndLossSchema = new mongoose.Schema({
  constructionSite: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ConstructionSite',
    required: true,
  },
  periodStartDate: {
    type: Date,
    required: true,
  },
  periodEndDate: {
    type: Date,
    required: true,
  },
  totalRevenue: {
    type: Number,
    required: true,
  },
  totalExpenses: {
    type: Number,
    required: true,
  },
  profitOrLoss: {
    type: Number,
    required: true,
  },
});

const ProfitAndLoss = mongoose.model('ProfitAndLoss', profitAndLossSchema);

module.exports = ProfitAndLoss;
