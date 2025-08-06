const request = require('supertest');
const server = require('../index');
const User = require('../models/User');
const chai = require('chai');
const should = chai.should();
const jwt = require('jsonwebtoken');
const db = require('./test-db');

describe('Clients', function() {
  this.timeout(20000);
  let token;

  before(async function() {
    this.timeout(20000);
    await db.connect();
    await User.deleteMany({});
    let user = new User({ name: 'test', email: 'test@test.com', password: 'password' });
    await user.save();
    token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  });

  after(async function() {
    this.timeout(20000);
    await db.closeDatabase();
  });

  it('it should GET all the clients', (done) => {
    request(server)
      .get('/api/clients')
      .set('Authorization', `Bearer ${token}`)
      .expect(200)
      .end((err, res) => {
        if (err) return done(err);
        done();
      });
  });

  it('it should POST a new client', (done) => {
    let client = {
      name: "Test Client",
      email: "test@client.com",
      phone: "1234567890",
      address: "Test Address"
    }
    request(server)
      .post('/api/clients')
      .set('Authorization', `Bearer ${token}`)
      .send(client)
      .expect(201)
      .end((err, res) => {
        if (err) return done(err);
        res.body.should.have.property('name').eql('Test Client');
        done();
      });
  });
});
