import React, { useState } from 'react';
import { Map, Navigation, Shield, Home, Building2 } from 'lucide-react';

export default function EvacuationMap() {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  const safeZones = [
    { id: 'sz1', name: 'Central Command Bunker', type: 'Primary', capacity: 500, status: 'Active' },
    { id: 'sz2', name: 'Hospital Safe Wing', type: 'Medical', capacity: 200, status: 'Active' },
    { id: 'sz3', name: 'University Shelter', type: 'Secondary', capacity: 800, status: 'Active' },
    { id: 'sz4', name: 'Port Authority Building', type: 'Secondary', capacity: 300, status: 'Compromised' }
  ];

  const routes = [
    { from: 'Current Location', to: 'Central Command Bunker', distance: '0.8 km', eta: '12 min' },
    { from: 'Current Location', to: 'Hospital Safe Wing', distance: '1.2 km', eta: '18 min' },
    { from: 'Current Location', to: 'University Shelter', distance: '2.1 km', eta: '31 min' }
  ];

  const getZoneIcon = (type: string) => {
    switch (type) {
      case 'Primary': return Shield;
      case 'Medical': return Building2;
      default: return Home;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-400 bg-green-900/20 border-green-500/30';
      case 'Compromised': return 'text-red-400 bg-red-900/20 border-red-500/30';
      default: return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/30';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <Map className="w-8 h-8 text-green-400" />
          <h1 className="text-3xl font-bold text-white">Evacuation Map</h1>
        </div>
        <p className="text-gray-400">
          Real-time safe zone locations and optimal evacuation routes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Area */}
        <div className="lg:col-span-2">
          <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
            <div className="h-96 bg-gradient-to-br from-gray-800 to-gray-900 relative map-container">
              {/* User Location */}
              <div className="map-point user-location" title="Your Current Location">
                <div className="absolute -top-1 -left-1 w-4 h-4 bg-blue-400 rounded-full animate-ping opacity-75"></div>
              </div>
              
              {/* Danger Zone */}
              <div className="map-point danger-zone" title="Hazard Area - Avoid">
                <div className="absolute -top-2 -left-2 w-6 h-6 border-2 border-red-400 rounded-full animate-pulse"></div>
              </div>
              
              {/* Safe Zones */}
              <div className="map-point safe-zone" title="Central Command Bunker">
                <div className="absolute -top-1 -left-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              
              <div className="map-point safe-zone-2" title="Hospital Safe Wing">
                <div className="absolute -top-1 -left-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              
              <div className="map-point safe-zone-3" title="University Shelter">
                <div className="absolute -top-1 -left-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
              </div>

              {/* Evacuation Routes */}
              <div className="map-route-line route-1"></div>
              <div className="map-route-line route-2"></div>
              <div className="map-route-line route-3"></div>

              {/* Location Labels */}
              <div className="absolute top-[45%] left-[15%] text-xs text-blue-300 font-medium bg-gray-900/80 px-2 py-1 rounded">
                YOU
              </div>
              <div className="absolute top-[25%] left-[40%] text-xs text-red-300 font-medium bg-gray-900/80 px-2 py-1 rounded">
                HAZARD
              </div>
              <div className="absolute top-[65%] left-[75%] text-xs text-green-300 font-medium bg-gray-900/80 px-2 py-1 rounded">
                SAFE
              </div>

              {/* Overlay elements */}
              <div className="absolute top-4 left-4 bg-blue-900/80 backdrop-blur-sm border border-blue-500/30 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Navigation className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-blue-300">Live Navigation Active</span>
                </div>
              </div>

              {/* Network Status */}
              <div className="absolute top-4 right-4 bg-green-900/80 backdrop-blur-sm border border-green-500/30 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-300">Mesh Network Online</span>
                </div>
              </div>

              {/* Route indicators with arrows */}
              <div className="absolute top-[52%] left-[35%] text-blue-400 animate-pulse">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
            </div>

            <div className="p-4 border-t border-gray-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-300">Safe Zone</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-300">Hazard Area</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
                    <span className="text-sm text-gray-300">Your Location</span>
                  </div>
                </div>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors">
                  Center on Me
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          {/* Safe Zones */}
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Safe Zones</h3>
            <div className="space-y-3">
              {safeZones.map((zone) => {
                const Icon = getZoneIcon(zone.type);
                return (
                  <div
                    key={zone.id}
                    onClick={() => setSelectedZone(selectedZone === zone.id ? null : zone.id)}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedZone === zone.id 
                        ? 'bg-blue-900/20 border-blue-500/30' 
                        : 'bg-gray-800 border-gray-700 hover:bg-gray-750'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="w-5 h-5 text-gray-400" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium text-white">{zone.name}</h4>
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(zone.status)}`}>
                            {zone.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-gray-400">{zone.type}</span>
                          <span className="text-xs text-gray-400">Cap: {zone.capacity}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Evacuation Routes */}
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Optimal Routes</h3>
            <div className="space-y-3">
              {routes.map((route, index) => (
                <div key={index} className="p-3 bg-gray-800 rounded-lg border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-white">{route.to}</span>
                    <span className="text-xs text-green-400">{route.eta}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{route.distance}</span>
                    <button className="text-xs text-blue-400 hover:text-blue-300">
                      Navigate →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Emergency Contacts</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Central Command:</span>
                <span className="text-green-400">ONLINE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Medical Response:</span>
                <span className="text-green-400">ONLINE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Emergency Services:</span>
                <span className="text-yellow-400">DEGRADED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}