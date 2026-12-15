import React, { useState, useEffect } from 'react';
import { AlertTriangle, Activity, Users, Signal, Zap } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import AlertCard from '../components/AlertCard';

export default function Dashboard() {
  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: 'UPDATE_NETWORK_SYNC' });
    }, 5000);

    return () => clearInterval(interval);
  }, [dispatch]);

  const handleSimulateThreat = async () => {
    setIsSimulating(true);
    dispatch({ type: 'START_SIMULATION' });
    
    // Show alert propagation animation
    setTimeout(() => {
      navigate('/verify');
      setIsSimulating(false);
    }, 2000);
  };

  const getStatusIcon = () => {
    switch (state.currentStatus) {
      case 'EMERGENCY': return <AlertTriangle className="w-8 h-8 text-red-400" />;
      case 'THREAT': return <AlertTriangle className="w-8 h-8 text-orange-400" />;
      default: return <Activity className="w-8 h-8 text-green-400" />;
    }
  };

  const getStatusMessage = () => {
    switch (state.currentStatus) {
      case 'EMERGENCY': return 'CRITICAL THREAT DETECTED';
      case 'THREAT': return 'THREAT MONITORING ACTIVE';
      default: return 'ALL SYSTEMS OPERATIONAL';
    }
  };

  return (
    <div className="main-content-area">
      {/* Dashboard Header - 3 Column Balanced Grid Layout */}
      <div className="dashboard-header">
        <div className="header-left">
          <a href="https://bolt.new" target="_blank" rel="noopener noreferrer">
            <img 
              src="/assets/logotext_poweredby_360w.png" 
              alt="Built with Bolt.new" 
              className="bolt-logo" 
            />
          </a>
        </div>
        <div className="header-center">
          <div className="run-title-group">
            <img 
              src="/assets/shield-logo2transparant backround.png" 
              alt="RUN Protocol Shield Logo" 
              className="run-shield-icon" 
            />
            <h1>RUN</h1>
          </div>
        </div>
        <div className="header-right">
          <a href="https://supabase.com" target="_blank" rel="noopener noreferrer">
            <img 
              src="/assets/image copy copy.png" 
              alt="Powered by Supabase" 
              className="supabase-logo" 
            />
          </a>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Status Header */}
        <div className="text-center py-8">
          <div className="flex justify-center mb-4">
            {getStatusIcon()}
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {getStatusMessage()}
          </h1>
          <p className="text-gray-400">
            Mesh network monitoring {state.meshNetwork.totalNetworkNodes} nodes
          </p>
        </div>

        {/* Network Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Signal className="w-6 h-6 text-blue-400 animate-pulse" />
              <h3 className="text-lg font-semibold text-white">Network Status</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Signal Strength:</span>
                <span className="text-blue-400">{state.meshNetwork.signalStrength}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Nearby Nodes:</span>
                <span className="text-blue-400">{state.meshNetwork.nearbyNodes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Last Sync:</span>
                <span className="text-green-400">{state.meshNetwork.lastSync}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-orange-400" />
              <h3 className="text-lg font-semibold text-white">Active Alerts</h3>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400 mb-2">
                {state.alerts.length}
              </div>
              <p className="text-gray-400 text-sm">Pending verification</p>
              {state.alerts.length > 0 && (
                <button
                  onClick={() => navigate('/verify')}
                  className="mt-3 w-full px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-sm transition-colors"
                >
                  Review Alerts
                </button>
              )}
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Users className="w-6 h-6 text-green-400" />
              <h3 className="text-lg font-semibold text-white">Trusted Circle</h3>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">
                {state.trustedCircle.length}
              </div>
              <p className="text-gray-400 text-sm">Active members</p>
              <button
                onClick={() => navigate('/trusted')}
                className="mt-3 w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors"
              >
                Manage Circle
              </button>
            </div>
          </div>
        </div>

        {/* Simulation Controls */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Threat Simulation</h3>
          <p className="text-gray-400 mb-4">
            Test the network response protocol by simulating a threat scenario.
          </p>
          <button
            onClick={handleSimulateThreat}
            disabled={isSimulating}
            className="flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
          >
            <Zap className="w-5 h-5" />
            <span>
              {isSimulating ? 'Distributing alert through network...' : 'Simulate Threat'}
            </span>
          </button>
          {isSimulating && (
            <div className="mt-4 p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                <span className="text-red-400">Alert propagating through mesh network...</span>
              </div>
            </div>
          )}
        </div>

        {/* Recent Alerts */}
        {state.alerts.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Recent Alerts</h3>
            <div className="space-y-4">
              {state.alerts.slice(0, 2).map((alert) => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}