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

const Addons = () => {
  const [addons, setAddons] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    cost: '',
  });
  const [editAddon, setEditAddon] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchAddons();
  }, []);

  const fetchAddons = async () => {
    try {
      const response = await axios.get('/api/addons');
      setAddons(response.data);
    } catch (error) {
      console.error('Error fetching addons:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEditInputChange = (e) => {
    setEditAddon({ ...editAddon, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/addons', formData);
      fetchAddons();
      setFormData({
        name: '',
        description: '',
        cost: '',
      });
    } catch (error) {
      console.error('Error creating addon:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/addons/${id}`);
      fetchAddons();
    } catch (error) {
      console.error('Error deleting addon:', error);
    }
  };

  const handleEdit = (addon) => {
    setEditAddon(addon);
    setIsModalOpen(true);
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`/api/addons/${editAddon._id}`, editAddon);
      fetchAddons();
      setIsModalOpen(false);
      setEditAddon(null);
    } catch (error) {
      console.error('Error updating addon:', error);
    }
  };

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Add-ons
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
          name="description"
          label="Description"
          value={formData.description}
          onChange={handleInputChange}
        />
        <TextField
          name="cost"
          label="Cost"
          type="number"
          value={formData.cost}
          onChange={handleInputChange}
          required
        />
        <Button type="submit" variant="contained" color="primary">
          Add Add-on
        </Button>
      </form>

      <TableContainer component={Paper} sx={{ marginTop: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Cost</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {addons.map((addon) => (
              <TableRow key={addon._id}>
                <TableCell>{addon.name}</TableCell>
                <TableCell>{addon.description}</TableCell>
                <TableCell>{addon.cost}</TableCell>
                <TableCell>
                  <Button onClick={() => handleEdit(addon)}>Edit</Button>
                  <Button onClick={() => handleDelete(addon._id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <DialogTitle>Edit Add-on</DialogTitle>
        <DialogContent>
          {editAddon && (
            <form>
              <TextField
                name="name"
                label="Name"
                value={editAddon.name}
                onChange={handleEditInputChange}
                required
                fullWidth
                margin="normal"
              />
              <TextField
                name="description"
                label="Description"
                value={editAddon.description}
                onChange={handleEditInputChange}
                fullWidth
                margin="normal"
              />
              <TextField
                name="cost"
                label="Cost"
                type="number"
                value={editAddon.cost}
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

export default Addons;
