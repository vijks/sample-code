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

const Vendors = () => {
  const [vendors, setVendors] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    phone: '',
    email: '',
  });
  const [editVendor, setEditVendor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      const response = await axios.get('/api/vendors');
      setVendors(response.data);
    } catch (error) {
      console.error('Error fetching vendors:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEditInputChange = (e) => {
    setEditVendor({ ...editVendor, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/vendors', formData);
      fetchVendors();
      setFormData({
        name: '',
        contactPerson: '',
        phone: '',
        email: '',
      });
    } catch (error) {
      console.error('Error creating vendor:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/vendors/${id}`);
      fetchVendors();
    } catch (error) {
      console.error('Error deleting vendor:', error);
    }
  };

  const handleEdit = (vendor) => {
    setEditVendor(vendor);
    setIsModalOpen(true);
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`/api/vendors/${editVendor._id}`, editVendor);
      fetchVendors();
      setIsModalOpen(false);
      setEditVendor(null);
    } catch (error) {
      console.error('Error updating vendor:', error);
    }
  };

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Vendors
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
          name="contactPerson"
          label="Contact Person"
          value={formData.contactPerson}
          onChange={handleInputChange}
        />
        <TextField
          name="phone"
          label="Phone"
          value={formData.phone}
          onChange={handleInputChange}
        />
        <TextField
          name="email"
          label="Email"
          value={formData.email}
          onChange={handleInputChange}
        />
        <Button type="submit" variant="contained" color="primary">
          Add Vendor
        </Button>
      </form>

      <TableContainer component={Paper} sx={{ marginTop: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Contact Person</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {vendors.map((vendor) => (
              <TableRow key={vendor._id}>
                <TableCell>{vendor.name}</TableCell>
                <TableCell>{vendor.contactPerson}</TableCell>
                <TableCell>{vendor.phone}</TableCell>
                <TableCell>{vendor.email}</TableCell>
                <TableCell>
                  <Button onClick={() => handleEdit(vendor)}>Edit</Button>
                  <Button onClick={() => handleDelete(vendor._id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <DialogTitle>Edit Vendor</DialogTitle>
        <DialogContent>
          {editVendor && (
            <form>
              <TextField
                name="name"
                label="Name"
                value={editVendor.name}
                onChange={handleEditInputChange}
                required
                fullWidth
                margin="normal"
              />
              <TextField
                name="contactPerson"
                label="Contact Person"
                value={editVendor.contactPerson}
                onChange={handleEditInputChange}
                fullWidth
                margin="normal"
              />
              <TextField
                name="phone"
                label="Phone"
                value={editVendor.phone}
                onChange={handleEditInputChange}
                fullWidth
                margin="normal"
              />
              <TextField
                name="email"
                label="Email"
                value={editVendor.email}
                onChange={handleEditInputChange}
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

export default Vendors;
