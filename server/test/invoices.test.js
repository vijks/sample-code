const request = require('supertest');
const server = require('../index');
const User = require('../models/User');
const Client = require('../models/Client');
const Project = require('../models/Project');
const chai = require('chai');
const should = chai.should();
const jwt = require('jsonwebtoken');
const db = require('./test-db');

describe('Invoices', function() {
  this.timeout(20000);
  let token;
  let client;
  let project;

  before(async function() {
    this.timeout(20000);
    await db.connect();
    await User.deleteMany({});
    await Client.deleteMany({});
    await Project.deleteMany({});
    let user = new User({ name: 'test', email: 'test@test.com', password: 'password' });
    await user.save();
    token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    let newClient = new Client({ name: "Test Client", email: "test@client.com" });
    client = await newClient.save();
    let newProject = new Project({ name: "Test Project", address: "Test Address", client: client._id, startDate: new Date() });
    project = await newProject.save();
  });

  after(async function() {
    this.timeout(20000);
    await db.closeDatabase();
  });

  it('it should GET all the invoices', (done) => {
    request(server)
      .get('/api/invoices')
      .set('Authorization', `Bearer ${token}`)
      .expect(200)
      .end((err, res) => {
        if (err) return done(err);
        res.body.should.be.a('array');
        done();
      });
  });

  it('it should POST a new invoice', (done) => {
    let invoice = {
      invoiceNumber: "INV-001",
      project: project._id,
      client: client._id,
      amount: 1000,
    }
    request(server)
      .post('/api/invoices')
      .set('Authorization', `Bearer ${token}`)
      .send(invoice)
      .expect(201)
      .end((err, res) => {
        if (err) return done(err);
        res.body.should.have.property('invoiceNumber').eql('INV-001');
        done();
      });
  });
});
