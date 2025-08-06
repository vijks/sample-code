import React, { useState, useEffect } from 'react';
import api from '../../api';

const InvoiceForm = ({ invoice, onSave }) => {
  const [invoiceNumber, setInvoiceNumber] = useState(invoice ? invoice.invoiceNumber : '');
  const [project, setProject] = useState(invoice ? invoice.project : '');
  const [client, setClient] = useState(invoice ? invoice.client : '');
  const [amount, setAmount] = useState(invoice ? invoice.amount : '');
  const [dueDate, setDueDate] = useState(invoice ? invoice.dueDate : '');
  const [status, setStatus] = useState(invoice ? invoice.status : 'draft');
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);

  useEffect(() => {
    api.get('/projects')
      .then(response => {
        setProjects(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the projects!', error);
      });

    api.get('/clients')
      .then(response => {
        setClients(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the clients!', error);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const invoiceData = { invoiceNumber, project, client, amount, dueDate, status };

    if (invoice) {
      api.patch(`/invoices/${invoice._id}`, invoiceData)
        .then(response => {
          onSave(response.data);
        })
        .catch(error => {
          console.error('There was an error updating the invoice!', error);
        });
    } else {
      api.post('/invoices', invoiceData)
        .then(response => {
          onSave(response.data);
        })
        .catch(error => {
          console.error('There was an error creating the invoice!', error);
        });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Invoice Number</label>
        <input type="text" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} required />
      </div>
      <div>
        <label>Project</label>
        <select value={project} onChange={(e) => setProject(e.target.value)} required>
          <option value="">Select a project</option>
          {projects.map(p => (
            <option key={p._id} value={p._id}>{p.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label>Client</label>
        <select value={client} onChange={(e) => setClient(e.target.value)} required>
          <option value="">Select a client</option>
          {clients.map(c => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label>Amount</label>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required />
      </div>
      <div>
        <label>Due Date</label>
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      </div>
      <div>
        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="draft">Draft</option>
          <option value="sent">Sent</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>
      <button type="submit">Save</button>
    </form>
  );
};

export default InvoiceForm;
