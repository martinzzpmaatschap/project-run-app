import { useState, useEffect } from 'react';
import { alertService, DatabaseAlert } from '../lib/supabase';
import { Alert } from '../types';

// Convert database alert to app alert format
function convertDatabaseAlert(dbAlert: DatabaseAlert): Alert {
  return {
    id: dbAlert.id,
    alertType: dbAlert.alert_type,
    temporalCategory: dbAlert.temporal_category,
    location: dbAlert.location,
    advice: dbAlert.advice,
    severity: dbAlert.severity,
    verifications: dbAlert.verifications,
    totalVerifications: dbAlert.total_verifications,
    confidence: dbAlert.confidence,
    biometricHints: dbAlert.biometric_hints || '',
    timestamp: new Date(dbAlert.created_at)
  };
}

export function useSupabaseAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load alerts from Supabase
  const loadAlerts = async () => {
    try {
      setLoading(true);
      const data = await alertService.getAlerts();
      const convertedAlerts = data.map(convertDatabaseAlert);
      setAlerts(convertedAlerts);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load alerts');
      console.error('Error loading alerts:', err);
    } finally {
      setLoading(false);
    }
  };

  // Create new alert
  const createAlert = async (alertData: Omit<DatabaseAlert, 'id' | 'created_at' | 'user_id'>) => {
    try {
      const newAlert = await alertService.createAlert(alertData);
      const convertedAlert = convertDatabaseAlert(newAlert);
      setAlerts(prev => [convertedAlert, ...prev]);
      return convertedAlert;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create alert');
      throw err;
    }
  };

  // Update alert verification
  const updateVerification = async (alertId: number, verify: boolean) => {
    try {
      const updatedAlert = await alertService.updateVerification(alertId, verify);
      const convertedAlert = convertDatabaseAlert(updatedAlert);
      
      setAlerts(prev => 
        prev.map(alert => 
          alert.id === alertId ? convertedAlert : alert
        )
      );
      
      return convertedAlert;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update verification');
      throw err;
    }
  };

  // Subscribe to real-time updates
  useEffect(() => {
    loadAlerts();

    const subscription = alertService.subscribeToAlerts((payload) => {
      console.log('Real-time alert update:', payload);
      
      if (payload.eventType === 'INSERT') {
        const newAlert = convertDatabaseAlert(payload.new);
        setAlerts(prev => [newAlert, ...prev]);
      } else if (payload.eventType === 'UPDATE') {
        const updatedAlert = convertDatabaseAlert(payload.new);
        setAlerts(prev => 
          prev.map(alert => 
            alert.id === updatedAlert.id ? updatedAlert : alert
          )
        );
      } else if (payload.eventType === 'DELETE') {
        setAlerts(prev => prev.filter(alert => alert.id !== payload.old.id));
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return {
    alerts,
    loading,
    error,
    createAlert,
    updateVerification,
    refetch: loadAlerts
  };
}