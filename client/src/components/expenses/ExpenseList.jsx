import React, { useState, useEffect } from 'react';
import api from '../../api';

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    api.get('/expenses')
      .then(response => {
        setExpenses(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the expenses!', error);
      });
  }, []);

  return (
    <div>
      <h2>Expense List</h2>
      <ul>
        {expenses.map(expense => (
          <li key={expense._id}>{expense.description}</li>
        ))}
      </ul>
    </div>
  );
};

export default ExpenseList;
