const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = process.env.PORT || 5000;

mongoose.connect('mongodb://localhost/construction-co', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connected to MongoDB...'))
  .catch(err => console.error('Could not connect to MongoDB...', err));

app.use(express.json());

const constructionSitesRouter = require('./routes/constructionSites');
app.use('/api/construction-sites', constructionSitesRouter);

const vendorsRouter = require('./routes/vendors');
app.use('/api/vendors', vendorsRouter);

const materialsRouter = require('./routes/materials');
app.use('/api/materials', materialsRouter);

const addonsRouter = require('./routes/addons');
app.use('/api/addons', addonsRouter);

const profitAndLossRouter = require('./routes/profitAndLoss');
app.use('/api/profit-and-loss', profitAndLossRouter);

app.get('/api/hello', (req, res) => {
  res.send({ express: 'Hello From Express' });
});

app.listen(port, () => console.log(`Listening on port ${port}`));
