import React, { useState, useEffect } from 'react';
import api from '../../api';

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    api.get('/invoices')
      .then(response => {
        setInvoices(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the invoices!', error);
      });
  }, []);

  return (
    <div>
      <h2>Invoice List</h2>
      <ul>
        {invoices.map(invoice => (
          <li key={invoice._id}>{invoice.invoiceNumber}</li>
        ))}
      </ul>
    </div>
  );
};

export default InvoiceList;
