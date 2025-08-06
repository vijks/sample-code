import React, { useState, useEffect } from 'react';
import api from '../../api';

const ExpenseForm = ({ expense, onSave }) => {
  const [project, setProject] = useState(expense ? expense.project : '');
  const [category, setCategory] = useState(expense ? expense.category : 'materials');
  const [description, setDescription] = useState(expense ? expense.description : '');
  const [amount, setAmount] = useState(expense ? expense.amount : '');
  const [date, setDate] = useState(expense ? expense.date : '');
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api.get('/projects')
      .then(response => {
        setProjects(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the projects!', error);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const expenseData = { project, category, description, amount, date };

    if (expense) {
      api.patch(`/expenses/${expense._id}`, expenseData)
        .then(response => {
          onSave(response.data);
        })
        .catch(error => {
          console.error('There was an error updating the expense!', error);
        });
    } else {
      api.post('/expenses', expenseData)
        .then(response => {
          onSave(response.data);
        })
        .catch(error => {
          console.error('There was an error creating the expense!', error);
        });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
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
        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="materials">Materials</option>
          <option value="labor">Labor</option>
          <option value="subcontractors">Subcontractors</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label>Description</label>
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div>
        <label>Amount</label>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required />
      </div>
      <div>
        <label>Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <button type="submit">Save</button>
    </form>
  );
};

export default ExpenseForm;
