import { useState, useEffect, useCallback } from 'react';
import { Vehicle } from '../types';
import * as vehiclesApi from '../api/vehicles';

export function useVehicles(refreshInterval: number = 15000) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVehicles = useCallback(async () => {
    try {
      setLoading(true);
      const data = await vehiclesApi.getAllVehicles();
      setVehicles(data);
      setError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error fetching vehicles';
      setError(message);
      console.error('Error fetching vehicles:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVehicles();

    const interval = setInterval(fetchVehicles, refreshInterval);
    return () => clearInterval(interval);
  }, [fetchVehicles, refreshInterval]);

  return { vehicles, loading, error, refetch: fetchVehicles };
}
