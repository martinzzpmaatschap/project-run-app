import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Shield, 
  AlertTriangle, 
  Map, 
  Users, 
  CheckCircle, 
  ArrowRight,
  Menu,
  X,
  Signal,
  Activity
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const navigation = [
  { name: 'Dashboard', to: '/', icon: Shield },
  { name: 'Report Threat', to: '/report', icon: AlertTriangle },
  { name: 'Evacuation Map', to: '/evacuation', icon: Map },
  { name: 'Trusted Circle', to: '/trusted', icon: Users },
  { name: 'Verify Alert', to: '/verify', icon: CheckCircle },
  { name: "What's Next", to: '/roadmap', icon: ArrowRight },
];

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { state } = useAppContext();
  const location = useLocation();

  const getStatusColor = () => {
    switch (state.currentStatus) {
      case 'EMERGENCY': return 'text-red-400';
      case 'THREAT': return 'text-orange-400';
      default: return 'text-green-400';
    }
  };

  const getStatusBg = () => {
    switch (state.currentStatus) {
      case 'EMERGENCY': return 'bg-red-900/20 border-red-500/30';
      case 'THREAT': return 'bg-orange-900/20 border-orange-500/30';
      default: return 'bg-green-900/20 border-green-500/30';
    }
  };

  const getOrbColor = () => {
    switch (state.currentStatus) {
      case 'EMERGENCY': return '#ef4444';
      case 'THREAT': return '#f97316';
      default: return '#10b981';
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-gray-900 border-r border-gray-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:static lg:inset-0`}>
        
        {/* Simple Header with Status Orb */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-800">
          <div>
            <h1 className="text-lg font-bold text-white">RUN</h1>
            <p className="text-xs text-gray-400">Threat Response</p>
          </div>
          
          {/* System Status Orb in Header */}
          <div 
            className="flex items-center space-x-2"
            title={`System Status: ${state.currentStatus} | Last sync: ${state.meshNetwork.lastSync}`}
          >
            <div 
              className="w-3 h-3 rounded-full animate-pulse"
              style={{
                backgroundColor: getOrbColor(),
                boxShadow: `0 0 8px ${getOrbColor()}`
              }}
            />
            <span className="text-xs text-gray-400 hidden sm:inline">
              {state.currentStatus}
            </span>
          </div>
          
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Network Status */}
        <div className={`mx-4 mt-4 p-4 rounded-lg border ${getStatusBg()}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-300">Network Status</span>
            <div className="flex items-center space-x-1">
              <Signal className="w-4 h-4 text-blue-400 animate-pulse" />
              <div className="flex space-x-1">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-1 h-3 bg-blue-400 rounded-full animate-pulse" 
                       style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-1 text-xs text-gray-400">
            <div className="flex justify-between">
              <span>Signal:</span>
              <span className="text-blue-400">{state.meshNetwork.signalStrength}</span>
            </div>
            <div className="flex justify-between">
              <span>Nodes:</span>
              <span className="text-blue-400 animate-pulse">{state.meshNetwork.totalNetworkNodes}</span>
            </div>
            <div className="flex justify-between">
              <span>Status:</span>
              <span className={getStatusColor()}>{state.currentStatus}</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4 space-y-2 flex-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = location.pathname === item.to;
            const Icon = item.icon;
            
            return (
              <NavLink
                key={item.name}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-900/50 text-blue-400 border border-blue-500/30'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.name}
                {item.name === 'Verify Alert' && state.alerts.length > 0 && (
                  <span className="ml-auto bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                    {state.alerts.length}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* System Info */}
        <div className="p-4">
          <div className="p-3 bg-gray-800 rounded-lg border border-gray-700">
            <div className="flex items-center space-x-2 mb-2">
              <Activity className="w-4 h-4 text-green-400" />
              <span className="text-xs font-medium text-gray-300">System Active</span>
            </div>
            <div className="text-xs text-gray-400">
              Last sync: {state.meshNetwork.lastSync}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-72">
        {/* Mobile header */}
        <div className="sticky top-0 z-30 lg:hidden h-16 bg-gray-900 border-b border-gray-800 flex items-center px-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center justify-between w-full ml-4">
            <span className="text-lg font-bold text-white">RUN</span>
            
            {/* Mobile Status Orb */}
            <div 
              className="flex items-center space-x-2"
              title={`System Status: ${state.currentStatus}`}
            >
              <div 
                className="w-3 h-3 rounded-full animate-pulse"
                style={{
                  backgroundColor: getOrbColor(),
                  boxShadow: `0 0 8px ${getOrbColor()}`
                }}
              />
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="min-h-screen bg-gray-950">
          {children}
        </main>
      </div>
    </div>
  );
}