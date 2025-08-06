import React, { useState } from 'react';
import api from '../../api';

const ClientForm = ({ client, onSave }) => {
  const [name, setName] = useState(client ? client.name : '');
  const [email, setEmail] = useState(client ? client.email : '');
  const [phone, setPhone] = useState(client ? client.phone : '');
  const [address, setAddress] = useState(client ? client.address : '');

  const handleSubmit = (e) => {
    e.preventDefault();
    const clientData = { name, email, phone, address };

    if (client) {
      api.patch(`/clients/${client._id}`, clientData)
        .then(response => {
          onSave(response.data);
        })
        .catch(error => {
          console.error('There was an error updating the client!', error);
        });
    } else {
      api.post('/clients', clientData)
        .then(response => {
          onSave(response.data);
        })
        .catch(error => {
          console.error('There was an error creating the client!', error);
        });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div>
        <label>Phone</label>
        <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <div>
        <label>Address</label>
        <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />
      </div>
      <button type="submit">Save</button>
    </form>
  );
};

export default ClientForm;
