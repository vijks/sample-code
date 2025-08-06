import React, { useState, useEffect } from 'react';
import api from '../../api';

const ProjectForm = ({ project, onSave }) => {
  const [name, setName] = useState(project ? project.name : '');
  const [address, setAddress] = useState(project ? project.address : '');
  const [client, setClient] = useState(project ? project.client : '');
  const [startDate, setStartDate] = useState(project ? project.startDate : '');
  const [endDate, setEndDate] = useState(project ? project.endDate : '');
  const [budget, setBudget] = useState(project ? project.budget : '');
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const projectData = { name, address, client, startDate, endDate, budget };

    if (project) {
      api.patch(`/projects/${project._id}`, projectData)
        .then(response => {
          onSave(response.data);
        })
        .catch(error => {
          console.error('There was an error updating the project!', error);
        });
    } else {
      api.post('/projects', projectData)
        .then(response => {
          onSave(response.data);
        })
        .catch(error => {
          console.error('There was an error creating the project!', error);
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
        <label>Address</label>
        <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required />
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
        <label>Start Date</label>
        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
      </div>
      <div>
        <label>End Date</label>
        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
      </div>
      <div>
        <label>Budget</label>
        <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} />
      </div>
      <button type="submit">Save</button>
    </form>
  );
};

export default ProjectForm;
