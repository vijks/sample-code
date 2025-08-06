require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
if (process.env.NODE_ENV !== 'test') {
  const dbURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/construction-accounting';
  mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true });
  const db = mongoose.connection;
  db.on('error', (error) => console.error(error));
  db.once('open', () => console.log('Connected to Database'));
}

// Routes
const clientsRouter = require('./routes/clients');
const projectsRouter = require('./routes/projects');
const invoicesRouter = require('./routes/invoices');
const expensesRouter = require('./routes/expenses');
const reportingRouter = require('./routes/reporting');
const authRouter = require('./routes/auth');

app.use('/api/clients', clientsRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/invoices', invoicesRouter);
app.use('/api/expenses', expensesRouter);
app.use('/api/reporting', reportingRouter);
app.use('/api/auth', authRouter);

// Start server
const server = app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});

module.exports = server;
