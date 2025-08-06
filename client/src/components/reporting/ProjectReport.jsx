import React, { useState, useEffect } from 'react';
import api from '../../api';

const ProjectReport = () => {
  const [report, setReport] = useState([]);

  useEffect(() => {
    api.get('/reporting/project-report')
      .then(response => {
        setReport(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the project report!', error);
      });
  }, []);

  return (
    <div>
      <h2>Project Report</h2>
      <table>
        <thead>
          <tr>
            <th>Project</th>
            <th>Income</th>
            <th>Expenses</th>
            <th>Profit</th>
          </tr>
        </thead>
        <tbody>
          {report.map(project => (
            <tr key={project._id}>
              <td>{project.name}</td>
              <td>${project.income}</td>
              <td>${project.expenses}</td>
              <td>${project.profit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectReport;
