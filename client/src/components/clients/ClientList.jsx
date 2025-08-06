import React, { useState, useEffect } from 'react';
import api from '../../api';

const ClientList = () => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    api.get('/clients')
      .then(response => {
        setClients(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the clients!', error);
      });
  }, []);

  return (
    <div>
      <h2>Client List</h2>
      <ul>
        {clients.map(client => (
          <li key={client._id}>{client.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default ClientList;
