import React, { useState } from 'react';
import { CheckCircle, X, Shield, Activity, Eye, ThumbsUp, ThumbsDown } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import AlertCard from '../components/AlertCard';

export default function VerifyAlert() {
  const { state, supabaseAlerts } = useAppContext();
  const [selectedAlert, setSelectedAlert] = useState(0);
  const [verification, setVerification] = useState<'verify' | 'flag' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentAlert = state.alerts[selectedAlert];

  const handleVerification = async (type: 'verify' | 'flag') => {
    if (!currentAlert) return;
    
    setVerification(type);
    setIsSubmitting(true);
    
    try {
      await supabaseAlerts.updateVerification(currentAlert.id, type === 'verify');
      
      setTimeout(() => {
        setIsSubmitting(false);
        setVerification(null);
        // Move to next alert if available
        if (selectedAlert < state.alerts.length - 1) {
          setSelectedAlert(selectedAlert + 1);
        }
      }, 2000);
    } catch (error) {
      console.error('Error updating verification:', error);
      setIsSubmitting(false);
      setVerification(null);
      alert('Failed to update verification. Please try again.');
    }
  };

  if (!currentAlert) {
    return (
      <div className="p-6">
        <div className="text-center py-16">
          <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">All Alerts Verified</h2>
          <p className="text-gray-400">No pending alerts require verification at this time.</p>
          {supabaseAlerts.loading && (
            <div className="mt-4">
              <div className="w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-gray-400 mt-2">Loading alerts...</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <CheckCircle className="w-8 h-8 text-blue-400" />
          <h1 className="text-3xl font-bold text-white">Verify Alert</h1>
        </div>
        <p className="text-gray-400">
          Review and verify threat reports from the mesh network to improve accuracy and trust.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alert List */}
        <div className="lg:col-span-1">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">
              Pending Alerts ({state.alerts.length})
            </h3>
            {supabaseAlerts.loading ? (
              <div className="text-center py-4">
                <div className="w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                <p className="text-gray-400 text-sm">Loading alerts...</p>
              </div>
            ) : (
              <div className="space-y-3">
                {state.alerts.map((alert, index) => (
                  <div
                    key={alert.id}
                    onClick={() => setSelectedAlert(index)}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedAlert === index
                        ? 'bg-blue-900/20 border-blue-500/30'
                        : 'bg-gray-800 border-gray-700 hover:bg-gray-750'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-white truncate">
                        {alert.alertType}
                      </h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        alert.severity === 'Critical' ? 'bg-red-900/30 text-red-400' :
                        alert.severity === 'High' ? 'bg-orange-900/30 text-orange-400' :
                        'bg-yellow-900/30 text-yellow-400'
                      }`}>
                        {alert.severity}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 truncate">{alert.location}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">
                        {alert.verifications}/{alert.totalVerifications} verified
                      </span>
                      <span className="text-xs text-green-400">{alert.confidence}%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Alert Details */}
        <div className="lg:col-span-2 space-y-6">
          <AlertCard alert={currentAlert} showVerification={true} />

          {/* Verification Interface */}
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Verification Actions</h3>
            
            {!verification && !isSubmitting && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => handleVerification('verify')}
                  className="flex items-center justify-center space-x-3 p-4 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                >
                  <ThumbsUp className="w-5 h-5" />
                  <span>Verify Alert</span>
                </button>
                <button
                  onClick={() => handleVerification('flag')}
                  className="flex items-center justify-center space-x-3 p-4 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  <ThumbsDown className="w-5 h-5" />
                  <span>Flag as False</span>
                </button>
              </div>
            )}

            {isSubmitting && (
              <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                  <span className="text-blue-400">
                    Processing {verification === 'verify' ? 'verification' : 'false alert flag'}...
                  </span>
                </div>
              </div>
            )}

            {verification && !isSubmitting && (
              <div className={`p-4 rounded-lg border ${
                verification === 'verify' 
                  ? 'bg-green-900/20 border-green-500/30' 
                  : 'bg-red-900/20 border-red-500/30'
              }`}>
                <div className="flex items-center space-x-2">
                  {verification === 'verify' ? (
                    <>
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-green-400">Alert verified successfully</span>
                    </>
                  ) : (
                    <>
                      <X className="w-5 h-5 text-red-400" />
                      <span className="text-red-400">Alert flagged as false</span>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Verification Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Activity className="w-6 h-6 text-blue-400" />
                <div>
                  <h4 className="text-white font-medium">Network Confidence</h4>
                  <p className="text-2xl font-bold text-blue-400">{currentAlert.confidence}%</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Eye className="w-6 h-6 text-green-400" />
                <div>
                  <h4 className="text-white font-medium">Verified By</h4>
                  <p className="text-2xl font-bold text-green-400">{currentAlert.verifications}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Shield className="w-6 h-6 text-orange-400" />
                <div>
                  <h4 className="text-white font-medium">Trust Score</h4>
                  <p className="text-2xl font-bold text-orange-400">A+</p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Context */}
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Verification Guidelines</h3>
            <div className="text-sm text-gray-300 space-y-2">
              <p><strong>Verify if:</strong> The alert appears credible, location is accurate, and timing makes sense.</p>
              <p><strong>Flag as false if:</strong> Information seems fabricated, location doesn't match, or multiple inconsistencies exist.</p>
              <p><strong>When in doubt:</strong> Consider the biometric indicators and source trust level before deciding.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}