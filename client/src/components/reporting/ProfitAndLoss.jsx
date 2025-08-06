import React, { useState, useEffect } from 'react';
import api from '../../api';

const ProfitAndLoss = () => {
  const [data, setData] = useState({ income: 0, expenses: 0, profit: 0 });

  useEffect(() => {
    api.get('/reporting/profit-and-loss')
      .then(response => {
        setData(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the profit and loss data!', error);
      });
  }, []);

  return (
    <div>
      <h2>Profit and Loss</h2>
      <p>Total Income: ${data.income}</p>
      <p>Total Expenses: ${data.expenses}</p>
      <p>Profit: ${data.profit}</p>
    </div>
  );
};

export default ProfitAndLoss;
