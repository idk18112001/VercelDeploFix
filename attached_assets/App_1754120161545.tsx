import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage';
import Indicators from './pages/Indicators';
import Metrics from './pages/Metrics';
import Explore from './pages/Explore';
import IndicatorDetail from './pages/IndicatorDetail';
import MetricDetail from './pages/MetricDetail';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0A0F29] text-[#FAFAF0] font-[Inter] overflow-x-hidden">
        <Navigation />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/indicators" element={<Indicators />} />
          <Route path="/indicators/:id" element={<IndicatorDetail />} />
          <Route path="/metrics" element={<Metrics />} />
          <Route path="/metrics/:id" element={<MetricDetail />} />
          <Route path="/explore" element={<Explore />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;