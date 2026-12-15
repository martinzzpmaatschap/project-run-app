import React from 'react';
import { AlertTriangle, Clock, MapPin, Shield, TrendingUp } from 'lucide-react';
import { Alert } from '../types';

interface AlertCardProps {
  alert: Alert;
  showVerification?: boolean;
}

export default function AlertCard({ alert, showVerification = false }: AlertCardProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-red-400 bg-red-900/20 border-red-500/30';
      case 'High': return 'text-orange-400 bg-orange-900/20 border-orange-500/30';
      case 'Medium': return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/30';
      default: return 'text-blue-400 bg-blue-900/20 border-blue-500/30';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'PREDICTIVE': return TrendingUp;
      case 'HISTORICAL': return Clock;
      default: return AlertTriangle;
    }
  };

  const CategoryIcon = getCategoryIcon(alert.temporalCategory);

  return (
    <div className={`p-6 rounded-lg border ${getSeverityColor(alert.severity)} backdrop-blur-sm`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <CategoryIcon className="w-6 h-6" />
          <div>
            <h3 className="text-lg font-semibold text-white">{alert.alertType}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(alert.severity)}`}>
                {alert.severity}
              </span>
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-700 text-gray-300">
                {alert.temporalCategory}
              </span>
            </div>
          </div>
        </div>
        {alert.timestamp && (
          <span className="text-xs text-gray-400">
            {alert.timestamp.toLocaleTimeString()}
          </span>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center space-x-2 text-gray-300">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{alert.location}</span>
        </div>

        <p className="text-gray-300 text-sm leading-relaxed">
          {alert.advice}
        </p>

        {showVerification && (
          <div className="mt-4 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-300">Verification Status</span>
              <span className="text-lg font-bold text-green-400">{alert.confidence}%</span>
            </div>
            
            <div className="w-full bg-gray-700 rounded-full h-2 mb-3">
              <div 
                className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${alert.confidence}%` }}
              />
            </div>

            <div className="flex justify-between text-xs text-gray-400 mb-3">
              <span>{alert.verifications} verified</span>
              <span>{alert.totalVerifications} total reports</span>
            </div>

            {alert.biometricHints && (
              <div className="mt-3 p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                <div className="flex items-center space-x-2 mb-1">
                  <Shield className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-medium text-blue-300">Biometric Analysis</span>
                </div>
                <p className="text-xs text-gray-300">{alert.biometricHints}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}