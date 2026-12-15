import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ReportThreat from './pages/ReportThreat';
import EvacuationMap from './pages/EvacuationMap';
import TrustedCircle from './pages/TrustedCircle';
import VerifyAlert from './pages/VerifyAlert';
import Roadmap from './pages/Roadmap';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/report" element={<ReportThreat />} />
            <Route path="/evacuation" element={<EvacuationMap />} />
            <Route path="/trusted" element={<TrustedCircle />} />
            <Route path="/verify" element={<VerifyAlert />} />
            <Route path="/roadmap" element={<Roadmap />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;