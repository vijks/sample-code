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
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';

const Material = () => {
  const [materials, setMaterials] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    supplier: '',
    cost: '',
    quantity: '',
  });
  const [editMaterial, setEditMaterial] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchMaterials();
    fetchVendors();
  }, []);

  const fetchMaterials = async () => {
    try {
      const response = await axios.get('/api/materials');
      setMaterials(response.data);
    } catch (error) {
      console.error('Error fetching materials:', error);
    }
  };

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
    setEditMaterial({ ...editMaterial, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/materials', formData);
      fetchMaterials();
      setFormData({
        name: '',
        supplier: '',
        cost: '',
        quantity: '',
      });
    } catch (error) {
      console.error('Error creating material:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/materials/${id}`);
      fetchMaterials();
    } catch (error) {
      console.error('Error deleting material:', error);
    }
  };

  const handleEdit = (material) => {
    setEditMaterial(material);
    setIsModalOpen(true);
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`/api/materials/${editMaterial._id}`, editMaterial);
      fetchMaterials();
      setIsModalOpen(false);
      setEditMaterial(null);
    } catch (error) {
      console.error('Error updating material:', error);
    }
  };

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Materials
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          name="name"
          label="Name"
          value={formData.name}
          onChange={handleInputChange}
          required
        />
        <FormControl>
          <InputLabel>Supplier</InputLabel>
          <Select
            name="supplier"
            value={formData.supplier}
            onChange={handleInputChange}
          >
            {vendors.map((vendor) => (
              <MenuItem key={vendor._id} value={vendor._id}>
                {vendor.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          name="cost"
          label="Cost"
          type="number"
          value={formData.cost}
          onChange={handleInputChange}
          required
        />
        <TextField
          name="quantity"
          label="Quantity"
          type="number"
          value={formData.quantity}
          onChange={handleInputChange}
          required
        />
        <Button type="submit" variant="contained" color="primary">
          Add Material
        </Button>
      </form>

      <TableContainer component={Paper} sx={{ marginTop: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Supplier</TableCell>
              <TableCell>Cost</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {materials.map((material) => (
              <TableRow key={material._id}>
                <TableCell>{material.name}</TableCell>
                <TableCell>{material.supplier ? material.supplier.name : ''}</TableCell>
                <TableCell>{material.cost}</TableCell>
                <TableCell>{material.quantity}</TableCell>
                <TableCell>
                  <Button onClick={() => handleEdit(material)}>Edit</Button>
                  <Button onClick={() => handleDelete(material._id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <DialogTitle>Edit Material</DialogTitle>
        <DialogContent>
          {editMaterial && (
            <form>
              <TextField
                name="name"
                label="Name"
                value={editMaterial.name}
                onChange={handleEditInputChange}
                required
                fullWidth
                margin="normal"
              />
              <FormControl fullWidth margin="normal">
                <InputLabel>Supplier</InputLabel>
                <Select
                  name="supplier"
                  value={editMaterial.supplier ? editMaterial.supplier._id : ''}
                  onChange={handleEditInputChange}
                >
                  {vendors.map((vendor) => (
                    <MenuItem key={vendor._id} value={vendor._id}>
                      {vendor.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                name="cost"
                label="Cost"
                type="number"
                value={editMaterial.cost}
                onChange={handleEditInputChange}
                required
                fullWidth
                margin="normal"
              />
              <TextField
                name="quantity"
                label="Quantity"
                type="number"
                value={editMaterial.quantity}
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

export default Material;
