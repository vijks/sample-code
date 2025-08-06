import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Construction Co.
        </Typography>
        <Button color="inherit" component={Link} to="/">Dashboard</Button>
        <Button color="inherit" component={Link} to="/construction-sites">Construction Sites</Button>
        <Button color="inherit" component={Link} to="/vendors">Vendors</Button>
        <Button color="inherit" component={Link} to="/add-ons">Add-ons</Button>
        <Button color="inherit" component={Link} a to="/material">Material</Button>
        <Button color="inherit" component={Link} to="/profit-and-loss">Profit and Loss</Button>
        <Button color="inherit" component={Link} to="/reports">Reports</Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
