import { SpeedAlert } from '../lib/types';
import { getAlertColor, getAlertIcon } from '../lib/utils/alerts';

interface AlertsPanelProps {
  alerts: SpeedAlert[];
  onAcknowledge: (alertId: string) => void;
}

export function AlertsPanel({ alerts, onAcknowledge }: AlertsPanelProps) {
  const unacknowledgedAlerts = alerts.filter((a) => !a.acknowledged);
  const criticalAlerts = unacknowledgedAlerts.filter((a) => a.severity === 'critical');

  if (unacknowledgedAlerts.length === 0) {
    return (
      <div className="bg-green-900 border border-green-700 rounded-lg p-4">
        <p className="text-green-200">✓ No hay alertas activas</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {criticalAlerts.length > 0 && (
        <div className="bg-red-900 border border-red-700 rounded-lg p-4">
          <p className="text-red-200 font-semibold mb-3">
            ⚠️ {criticalAlerts.length} Alerta(s) Crítica(s)
          </p>
          {criticalAlerts.map((alert) => (
            <div key={alert.id} className="bg-red-800 rounded p-2 mb-2 last:mb-0">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-red-100 font-semibold">{alert.licensePlate}</p>
                  <p className="text-red-200 text-sm">Velocidad: {alert.currentSpeed.toFixed(1)} km/h (Límite: {alert.speedLimit} km/h)</p>
                </div>
                <button
                  onClick={() => onAcknowledge(alert.id)}
                  className="bg-red-700 hover:bg-red-600 text-white px-2 py-1 rounded text-sm"
                >
                  Reconocer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {unacknowledgedAlerts.filter((a) => a.severity === 'warning').length > 0 && (
        <div className="bg-yellow-900 border border-yellow-700 rounded-lg p-4">
          <p className="text-yellow-200 font-semibold mb-3">
            ⚠️ {unacknowledgedAlerts.filter((a) => a.severity === 'warning').length} Advertencia(s)
          </p>
          {unacknowledgedAlerts
            .filter((a) => a.severity === 'warning')
            .map((alert) => (
              <div key={alert.id} className="bg-yellow-800 rounded p-2 mb-2 last:mb-0">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-yellow-100 font-semibold">{alert.licensePlate}</p>
                    <p className="text-yellow-200 text-sm">Velocidad: {alert.currentSpeed.toFixed(1)} km/h (Límite: {alert.speedLimit} km/h)</p>
                  </div>
                  <button
                    onClick={() => onAcknowledge(alert.id)}
                    className="bg-yellow-700 hover:bg-yellow-600 text-white px-2 py-1 rounded text-sm"
                  >
                    Reconocer
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
