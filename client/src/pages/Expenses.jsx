import React, { useState } from 'react';
import ExpenseList from '../components/expenses/ExpenseList';
import ExpenseForm from '../components/expenses/ExpenseForm';

const Expenses = () => {
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleSave = () => {
    setSelectedExpense(null);
    setRefresh(!refresh);
  };

  return (
    <div>
      <h1>Expenses</h1>
      <ExpenseForm expense={selectedExpense} onSave={handleSave} />
      <ExpenseList key={refresh} />
    </div>
  );
};

export default Expenses;
