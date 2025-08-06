const express = require('express');
const router = express.Router();
const ConstructionSite = require('../models/ConstructionSite');
const Material = require('../models/Material');
const Addon = require('../models/Addon');
const ProfitAndLoss = require('../models/ProfitAndLoss');

router.post('/', async (req, res) => {
  const { constructionSiteId, periodStartDate, periodEndDate } = req.body;

  try {
    const site = await ConstructionSite.findById(constructionSiteId);
    if (!site) {
      return res.status(404).json({ message: 'Cannot find construction site' });
    }

    const totalRevenue = site.budget;

    const materials = await Material.find({
      createdAt: {
        $gte: new Date(periodStartDate),
        $lte: new Date(periodEndDate),
      },
    });
    const addons = await Addon.find({
      createdAt: {
        $gte: new Date(periodStartDate),
        $lte: new Date(periodEndDate),
      },
    });

    const totalMaterialCost = materials.reduce((sum, material) => sum + material.cost * material.quantity, 0);
    const totalAddonCost = addons.reduce((sum, addon) => sum + addon.cost, 0);
    const totalExpenses = totalMaterialCost + totalAddonCost;

    const profitOrLoss = totalRevenue - totalExpenses;

    const profitAndLossRecord = new ProfitAndLoss({
      constructionSite: constructionSiteId,
      periodStartDate,
      periodEndDate,
      totalRevenue,
      totalExpenses,
      profitOrLoss,
    });

    await profitAndLossRecord.save();

    res.json(profitAndLossRecord);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
