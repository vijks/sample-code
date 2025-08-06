import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Typography,
  TextField,
  Button,
  Paper,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';

const ProfitAndLoss = () => {
  const [sites, setSites] = useState([]);
  const [selectedSite, setSelectedSite] = useState('');
  const [periodStartDate, setPeriodStartDate] = useState('');
  const [periodEndDate, setPeriodEndDate] = useState('');
  const [report, setReport] = useState(null);

  useEffect(() => {
    fetchSites();
  }, []);

  const fetchSites = async () => {
    try {
      const response = await axios.get('/api/construction-sites');
      setSites(response.data);
    } catch (error) {
      console.error('Error fetching construction sites:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/profit-and-loss', {
        constructionSiteId: selectedSite,
        periodStartDate,
        periodEndDate,
      });
      setReport(response.data);
    } catch (error) {
      console.error('Error generating report:', error);
    }
  };

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Profit and Loss Report
      </Typography>

      <form onSubmit={handleSubmit}>
        <FormControl fullWidth margin="normal">
          <InputLabel>Construction Site</InputLabel>
          <Select
            value={selectedSite}
            onChange={(e) => setSelectedSite(e.target.value)}
            required
          >
            {sites.map((site) => (
              <MenuItem key={site._id} value={site._id}>
                {site.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="Start Date"
          type="date"
          value={periodStartDate}
          onChange={(e) => setPeriodStartDate(e.target.value)}
          required
          fullWidth
          margin="normal"
          InputLabelProps={{
            shrink: true,
          }}
        />
        <TextField
          label="End Date"
          type="date"
          value={periodEndDate}
          onChange={(e) => setPeriodEndDate(e.target.value)}
          required
          fullWidth
          margin="normal"
          InputLabelProps={{
            shrink: true,
          }}
        />
        <Button type="submit" variant="contained" color="primary">
          Generate Report
        </Button>
      </form>

      {report && (
        <Paper sx={{ marginTop: 4, padding: 2 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Report for {sites.find(s => s._id === report.constructionSite)?.name}
          </Typography>
          <Typography>
            Period: {new Date(report.periodStartDate).toLocaleDateString()} - {new Date(report.periodEndDate).toLocaleDateString()}
          </Typography>
          <Typography>Total Revenue: ${report.totalRevenue.toFixed(2)}</Typography>
          <Typography>Total Expenses: ${report.totalExpenses.toFixed(2)}</Typography>
          <Typography variant="h6">
            Profit/Loss: ${report.profitOrLoss.toFixed(2)}
          </Typography>
        </Paper>
      )}
    </div>
  );
};

export default ProfitAndLoss;
