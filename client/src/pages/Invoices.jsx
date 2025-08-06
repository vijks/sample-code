import React, { useState } from 'react';
import InvoiceList from '../components/invoices/InvoiceList';
import InvoiceForm from '../components/invoices/InvoiceForm';

const Invoices = () => {
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleSave = () => {
    setSelectedInvoice(null);
    setRefresh(!refresh);
  };

  return (
    <div>
      <h1>Invoices</h1>
      <InvoiceForm invoice={selectedInvoice} onSave={handleSave} />
      <InvoiceList key={refresh} />
    </div>
  );
};

export default Invoices;
