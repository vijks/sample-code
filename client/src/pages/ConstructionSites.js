import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

const ConstructionSites = () => {
  const [sites, setSites] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    startDate: '',
    endDate: '',
    budget: '',
  });
  const [editSite, setEditSite] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEditInputChange = (e) => {
    setEditSite({ ...editSite, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/construction-sites', formData);
      fetchSites();
      setFormData({
        name: '',
        location: '',
        startDate: '',
        endDate: '',
        budget: '',
      });
    } catch (error) {
      console.error('Error creating construction site:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/construction-sites/${id}`);
      fetchSites();
    } catch (error) {
      console.error('Error deleting construction site:', error);
    }
  };

  const handleEdit = (site) => {
    setEditSite(site);
    setIsModalOpen(true);
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`/api/construction-sites/${editSite._id}`, editSite);
      fetchSites();
      setIsModalOpen(false);
      setEditSite(null);
    } catch (error) {
      console.error('Error updating construction site:', error);
    }
  };

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Construction Sites
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          name="name"
          label="Name"
          value={formData.name}
          onChange={handleInputChange}
          required
        />
        <TextField
          name="location"
          label="Location"
          value={formData.location}
          onChange={handleInputChange}
          required
        />
        <TextField
          name="startDate"
          label="Start Date"
          type="date"
          value={formData.startDate}
          onChange={handleInputChange}
          required
          InputLabelProps={{
            shrink: true,
          }}
        />
        <TextField
          name="endDate"
          label="End Date"
          type="date"
          value={formData.endDate}
          onChange={handleInputChange}
          InputLabelProps={{
            shrink: true,
          }}
        />
        <TextField
          name="budget"
          label="Budget"
          type="number"
          value={formData.budget}
          onChange={handleInputChange}
          required
        />
        <Button type="submit" variant="contained" color="primary">
          Add Site
        </Button>
      </form>

      <TableContainer component={Paper} sx={{ marginTop: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Start Date</TableCell>
              <TableCell>End Date</TableCell>
              <TableCell>Budget</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sites.map((site) => (
              <TableRow key={site._id}>
                <TableCell>{site.name}</TableCell>
                <TableCell>{site.location}</TableCell>
                <TableCell>{new Date(site.startDate).toLocaleDateString()}</TableCell>
                <TableCell>{site.endDate ? new Date(site.endDate).toLocaleDateString() : ''}</TableCell>
                <TableCell>{site.budget}</TableCell>
                <TableCell>
                  <Button onClick={() => handleEdit(site)}>Edit</Button>
                  <Button onClick={() => handleDelete(site._id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <DialogTitle>Edit Construction Site</DialogTitle>
        <DialogContent>
          {editSite && (
            <form>
              <TextField
                name="name"
                label="Name"
                value={editSite.name}
                onChange={handleEditInputChange}
                required
                fullWidth
                margin="normal"
              />
              <TextField
                name="location"
                label="Location"
                value={editSite.location}
                onChange={handleEditInputChange}
                required
                fullWidth
                margin="normal"
              />
              <TextField
                name="startDate"
                label="Start Date"
                type="date"
                value={editSite.startDate ? new Date(editSite.startDate).toISOString().split('T')[0] : ''}
                onChange={handleEditInputChange}
                required
                fullWidth
                margin="normal"
                InputLabelProps={{
                  shrink: true,
                }}
              />
              <TextField
                name="endDate"
                label="End Date"
                type="date"
                value={editSite.endDate ? new Date(editSite.endDate).toISOString().split('T')[0] : ''}
                onChange={handleEditInputChange}
                fullWidth
                margin="normal"
                InputLabelProps={{
                  shrink: true,
                }}
              />
              <TextField
                name="budget"
                label="Budget"
                type="number"
                value={editSite.budget}
                onChange={handleEditInputChange}
                required
                fullWidth
                margin="normal"
              />
            </form>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsModalOpen(false)}>Cancel</Button>
          <Button onClick={handleUpdate} color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ConstructionSites;
