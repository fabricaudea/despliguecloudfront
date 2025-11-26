import { Vehicle, SpeedAlert } from '../types';

const SPEED_LIMIT = 60; // km/h

export function generateSpeedAlerts(vehicles: Vehicle[]): SpeedAlert[] {
  const alerts: SpeedAlert[] = [];

  vehicles.forEach((vehicle) => {
    if (vehicle.speed > SPEED_LIMIT) {
      const severity = vehicle.speed > SPEED_LIMIT * 1.5 ? 'critical' : 'warning';

      alerts.push({
        id: `alert-${vehicle.id}-${Date.now()}`,
        vehicleId: vehicle.id,
        licensePlate: vehicle.licensePlate,
        currentSpeed: vehicle.speed,
        speedLimit: SPEED_LIMIT,
        location: {
          latitude: vehicle.latitude,
          longitude: vehicle.longitude,
        },
        timestamp: new Date().toISOString(),
        severity,
        acknowledged: false,
      });
    }
  });

  return alerts;
}

export function getAlertColor(severity: 'warning' | 'critical'): string {
  return severity === 'critical' ? 'bg-red-600' : 'bg-yellow-600';
}

export function getAlertIcon(severity: 'warning' | 'critical'): string {
  return severity === 'critical' ? '⚠️' : '⚡';
}
