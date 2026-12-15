import React, { useState } from 'react';
import { AlertTriangle, Send, MapPin, Clock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { ThreatReport } from '../types';

export default function ReportThreat() {
  const { supabaseAlerts } = useAppContext();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [report, setReport] = useState<ThreatReport>({
    alertType: '',
    temporalCategory: 'Immediate',
    location: '',
    description: '',
    severity: 'Medium',
    scope: 'Local'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Create alert in Supabase
      await supabaseAlerts.createAlert({
        alert_type: report.alertType,
        temporal_category: report.temporalCategory,
        location: report.location,
        advice: generateAdvice(report),
        severity: report.severity,
        verifications: 1,
        total_verifications: 1,
        confidence: 75,
        biometric_hints: "Initial report submitted. Awaiting verification.",
        scope: report.scope,
        description: report.description
      });

      navigate('/verify');
    } catch (error) {
      console.error('Error submitting threat report:', error);
      alert('Failed to submit threat report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateAdvice = (report: ThreatReport): string => {
    const adviceMap: Record<string, string> = {
      'Natural Disaster': 'Seek immediate shelter. Follow evacuation routes if instructed.',
      'Infrastructure Failure': 'Use alternative routes. Conserve resources. Stay informed.',
      'AI System Malfunction': 'Disconnect smart devices. Use manual controls. Seek analog shelter.',
      'Chemical/Biological Hazard': 'Seal entrances. Activate air filtration. Await hazmat response.',
      'Security Breach': 'Change passwords. Enable 2FA. Monitor accounts for suspicious activity.',
      'Social Unrest': 'Avoid the area. Use alternate routes. Monitor official channels.',
      'Other': 'Follow local emergency protocols. Stay alert and informed.'
    };
    
    return adviceMap[report.alertType] || adviceMap['Other'];
  };

  const threatTypes = [
    'Natural Disaster',
    'Infrastructure Failure',
    'AI System Malfunction',
    'Chemical/Biological Hazard',
    'Security Breach',
    'Social Unrest',
    'Other'
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <AlertTriangle className="w-8 h-8 text-orange-400" />
          <h1 className="text-3xl font-bold text-white">Report Threat</h1>
        </div>
        <p className="text-gray-400">
          Submit a threat report to the mesh network for verification and distribution.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Threat Type */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <label className="block text-sm font-medium text-white mb-4">
            Threat Type
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {threatTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setReport({ ...report, alertType: type })}
                className={`p-3 text-sm rounded-lg border transition-colors ${
                  report.alertType === type
                    ? 'bg-orange-600 border-orange-500 text-white'
                    : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          {report.alertType === 'Other' && (
            <input
              type="text"
              placeholder="Specify threat type..."
              className="mt-3 w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400"
              onChange={(e) => setReport({ ...report, alertType: e.target.value })}
            />
          )}
        </div>

        {/* Temporal Category */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <label className="block text-sm font-medium text-white mb-4">
            <Clock className="w-4 h-4 inline mr-2" />
            Temporal Category
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['Immediate', 'PREDICTIVE', 'HISTORICAL'] as const).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setReport({ ...report, temporalCategory: category })}
                className={`p-3 text-sm rounded-lg border transition-colors ${
                  report.temporalCategory === category
                    ? 'bg-blue-600 border-blue-500 text-white'
                    : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="mt-3 text-xs text-gray-400">
            <div className="space-y-1">
              <div><strong>Immediate:</strong> Happening now or imminent</div>
              <div><strong>Predictive:</strong> Likely to occur based on analysis</div>
              <div><strong>Historical:</strong> Past event relevant to current situation</div>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <label className="block text-sm font-medium text-white mb-2">
            <MapPin className="w-4 h-4 inline mr-2" />
            Location
          </label>
          <input
            type="text"
            required
            value={report.location}
            onChange={(e) => setReport({ ...report, location: e.target.value })}
            placeholder="e.g., Downtown District, Sector 7, GPS coordinates..."
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400"
          />
        </div>

        {/* Severity and Scope */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <label className="block text-sm font-medium text-white mb-4">Severity Level</label>
            <div className="space-y-2">
              {(['Low', 'Medium', 'High', 'Critical'] as const).map((severity) => (
                <label key={severity} className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="severity"
                    value={severity}
                    checked={report.severity === severity}
                    onChange={(e) => setReport({ ...report, severity: e.target.value as ThreatReport["severity"] })}
                    className="text-orange-500"
                  />
                  <span className="text-gray-300">{severity}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <label className="block text-sm font-medium text-white mb-4">Scope</label>
            <div className="space-y-2">
              {(['Personal', 'Local', 'Regional', 'Global'] as const).map((scope) => (
                <label key={scope} className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="scope"
                    value={scope}
                    checked={report.scope === scope}
                    onChange={(e) => setReport({ ...report, scope: e.target.value as ThreatReport["scope"] })}
                    className="text-blue-500"
                  />
                  <span className="text-gray-300">{scope}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <label className="block text-sm font-medium text-white mb-2">
            Detailed Description
          </label>
          <textarea
            required
            value={report.description}
            onChange={(e) => setReport({ ...report, description: e.target.value })}
            placeholder="Provide detailed information about the threat, including what you observed, when it occurred, and any immediate actions taken..."
            rows={6}
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 resize-none"
          />
          <div className="mt-2 text-xs text-gray-400">
            Be as specific as possible. This information will be distributed to the network for verification.
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-6 py-3 border border-gray-700 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting || !report.alertType || !report.location || !report.description}
            className="flex items-center space-x-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
          >
            <Send className="w-5 h-5" />
            <span>
              {isSubmitting ? 'Submitting to Network...' : 'Submit Threat Report'}
            </span>
          </button>
        </div>

        {isSubmitting && (
          <div className="mt-4 p-4 bg-orange-900/20 border border-orange-500/30 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />
              <span className="text-orange-400">Encrypting and distributing report through mesh network...</span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}