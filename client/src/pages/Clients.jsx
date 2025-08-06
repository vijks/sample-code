import React, { useState } from 'react';
import ClientList from '../components/clients/ClientList';
import ClientForm from '../components/clients/ClientForm';

const Clients = () => {
  const [selectedClient, setSelectedClient] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleSave = () => {
    setSelectedClient(null);
    setRefresh(!refresh);
  };

  return (
    <div>
      <h1>Clients</h1>
      <ClientForm client={selectedClient} onSave={handleSave} />
      <ClientList key={refresh} />
    </div>
  );
};

export default Clients;
