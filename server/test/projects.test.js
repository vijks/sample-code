const request = require('supertest');
const server = require('../index');
const User = require('../models/User');
const Client = require('../models/Client');
const chai = require('chai');
const should = chai.should();
const jwt = require('jsonwebtoken');
const db = require('./test-db');

describe('Projects', function() {
  this.timeout(20000);
  let token;
  let client;

  before(async function() {
    this.timeout(20000);
    await db.connect();
    await User.deleteMany({});
    await Client.deleteMany({});
    let user = new User({ name: 'test', email: 'test@test.com', password: 'password' });
    await user.save();
    token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    let newClient = new Client({ name: "Test Client", email: "test@client.com" });
    client = await newClient.save();
  });

  after(async function() {
    this.timeout(20000);
    await db.closeDatabase();
  });

  it('it should GET all the projects', (done) => {
    request(server)
      .get('/api/projects')
      .set('Authorization', `Bearer ${token}`)
      .expect(200)
      .end((err, res) => {
        if (err) return done(err);
        res.body.should.be.a('array');
        done();
      });
  });

  it('it should POST a new project', (done) => {
    let project = {
      name: "Test Project",
      address: "Test Address",
      client: client._id,
      startDate: new Date(),
    }
    request(server)
      .post('/api/projects')
      .set('Authorization', `Bearer ${token}`)
      .send(project)
      .expect(201)
      .end((err, res) => {
        if (err) return done(err);
        res.body.should.have.property('name').eql('Test Project');
        done();
      });
  });
});
