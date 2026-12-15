import React, { useState } from 'react';
import { Users, Plus, X, Shield, UserCheck, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function TrustedCircle() {
  const { state, dispatch } = useAppContext();
  const [newContact, setNewContact] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (newContact.trim()) {
      dispatch({ type: 'ADD_TRUSTED_CONTACT', payload: newContact.trim() });
      setNewContact('');
      setShowAddForm(false);
    }
  };

  const handleRemoveContact = (contact: string) => {
    dispatch({ type: 'REMOVE_TRUSTED_CONTACT', payload: contact });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <Users className="w-8 h-8 text-green-400" />
          <h1 className="text-3xl font-bold text-white">Trusted Circle</h1>
        </div>
        <p className="text-gray-400">
          Manage your trusted contacts for enhanced threat verification and emergency coordination.
        </p>
      </div>

      {/* Trust Network Overview */}
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Circle Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">{state.trustedCircle.length}</div>
            <p className="text-gray-400 text-sm">Active Members</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">
              {Math.floor(state.trustedCircle.length * 0.8)}
            </div>
            <p className="text-gray-400 text-sm">Online Now</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-400 mb-2">94%</div>
            <p className="text-gray-400 text-sm">Trust Score</p>
          </div>
        </div>
      </div>

      {/* Scope Description */}
      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-6 h-6 text-blue-400 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-2">How Trusted Circles Work</h3>
            <div className="text-sm text-gray-300 space-y-2">
              <p>Your trusted circle enhances the threat verification process through:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Priority verification of your reports by trusted contacts</li>
                <li>Enhanced biometric cross-verification for critical alerts</li>
                <li>Direct emergency communication channels</li>
                <li>Coordinated response protocols during emergencies</li>
              </ul>
              <p className="mt-3 text-blue-300">
                <strong>Privacy:</strong> Your circle members can verify your reports but cannot access your personal data.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add New Contact */}
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Add Trusted Contact</h3>
          {!showAddForm && (
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Contact</span>
            </button>
          )}
        </div>

        {showAddForm && (
          <form onSubmit={handleAddContact} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Contact Name or ID
              </label>
              <input
                type="text"
                value={newContact}
                onChange={(e) => setNewContact(e.target.value)}
                placeholder="Enter name, email, or network ID..."
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400"
                autoFocus
              />
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors"
              >
                Add Contact
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setNewContact('');
                }}
                className="px-4 py-2 border border-gray-700 text-gray-300 rounded-lg text-sm hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Current Trusted Contacts */}
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Current Trusted Contacts</h3>
        
        {state.trustedCircle.length === 0 ? (
          <div className="text-center py-8">
            <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No trusted contacts yet</p>
            <p className="text-sm text-gray-500 mt-2">
              Add contacts to enhance your threat verification network
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {state.trustedCircle.map((contact) => (
              <div
                key={contact}
                className="flex items-center justify-between p-4 bg-gray-800 border border-gray-700 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <UserCheck className="w-8 h-8 text-green-400" />
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full ${
                      Math.random() > 0.3 ? 'bg-green-400' : 'bg-gray-600'
                    }`} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{contact}</h4>
                    <div className="flex items-center space-x-4 text-xs text-gray-400">
                      <span className={Math.random() > 0.3 ? 'text-green-400' : 'text-gray-400'}>
                        {Math.random() > 0.3 ? 'Online' : 'Offline'}
                      </span>
                      <span>Trust: {85 + Math.floor(Math.random() * 15)}%</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-blue-400" />
                  <button
                    onClick={() => handleRemoveContact(contact)}
                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Trust Verification Settings */}
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Verification Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-white font-medium">Require Circle Verification</h4>
              <p className="text-sm text-gray-400">Reports must be verified by at least 2 trusted contacts</p>
            </div>
            <input type="checkbox" defaultChecked className="toggle" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-white font-medium">Biometric Cross-Check</h4>
              <p className="text-sm text-gray-400">Enable enhanced biometric verification within circle</p>
            </div>
            <input type="checkbox" defaultChecked className="toggle" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-white font-medium">Emergency Auto-Notify</h4>
              <p className="text-sm text-gray-400">Automatically notify circle members during critical alerts</p>
            </div>
            <input type="checkbox" defaultChecked className="toggle" />
          </div>
        </div>
      </div>
    </div>
  );
}