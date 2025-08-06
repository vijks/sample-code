import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ConstructionSites from './pages/ConstructionSites';
import Vendors from './pages/Vendors';
import Addons from './pages/Addons';
import Material from './pages/Material';
import ProfitAndLoss from './pages/ProfitAndLoss';
import Reports from './pages/Reports';

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/construction-sites" element={<ConstructionSites />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/add-ons" element={<Addons />} />
          <Route path="/material" element={<Material />} />
          <Route path="/profit-and-loss" element={<ProfitAndLoss />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
