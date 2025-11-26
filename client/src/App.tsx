import { useState, useEffect } from 'react';
import { Vehicle, SpeedAlert } from './lib/types';
import { useVehicles } from './lib/hooks/useVehicles';
import { generateSpeedAlerts } from './lib/utils/alerts';
import * as vehiclesApi from './lib/api/vehicles';
import { VehicleMap } from './components/VehicleMap';
import { VehicleTable } from './components/VehicleTable';
import { AlertsPanel } from './components/AlertsPanel';
import { CreateVehicleModal } from './components/CreateVehicleModal';
import { EditVehicleModal } from './components/EditVehicleModal';
import './App.css';

function App() {
  const { vehicles, loading, error, refetch } = useVehicles(15000);
  const [selectedVehicleId, setSelectedVehicleId] = useState<number | undefined>();
  const [alerts, setAlerts] = useState<SpeedAlert[]>([]);
  const [activeTab, setActiveTab] = useState<'map' | 'table'>('map');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Generar alertas basadas en velocidad
  useEffect(() => {
    const newAlerts = generateSpeedAlerts(vehicles);
    setAlerts((prevAlerts) => {
      // Mantener alertas reconocidas
      const acknowledgedAlerts = prevAlerts.filter((a) => a.acknowledged);
      return [...acknowledgedAlerts, ...newAlerts];
    });
  }, [vehicles]);

  const handleDeleteVehicle = async (vehicleId: number) => {
    if (confirm('¿Estás seguro de que deseas eliminar este vehículo?')) {
      try {
        await vehiclesApi.deleteVehicle(vehicleId);
        refetch();
        if (selectedVehicleId === vehicleId) {
          setSelectedVehicleId(undefined);
        }
      } catch (err) {
        alert('Error al eliminar vehículo');
      }
    }
  };

  const handleStatusChange = async (vehicleId: number, status: string) => {
    try {
      await vehiclesApi.updateVehicleStatus(vehicleId, {
        status: status as 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE',
      });
      refetch();
    } catch (err) {
      alert('Error al cambiar estado');
    }
  };

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts((prevAlerts) =>
      prevAlerts.map((alert) =>
        alert.id === alertId ? { ...alert, acknowledged: true } : alert
      )
    );
  };

  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId);
  const activeAlerts = alerts.filter((a) => !a.acknowledged);
  const criticalAlerts = activeAlerts.filter((a) => a.severity === 'critical');

  const handleEditVehicle = () => {
    if (selectedVehicle) {
      setIsEditModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">FleetGuard360</h1>
            <p className="text-gray-400">Sistema de Rastreo y Monitoreo de Flota en Tiempo Real</p>
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded transition"
          >
            + Nuevo Vehículo
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-400 text-sm">Total de Vehículos</p>
            <p className="text-3xl font-bold">{vehicles.length}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-400 text-sm">En Uso</p>
            <p className="text-3xl font-bold text-blue-400">
              {vehicles.filter((v) => v.status === 'IN_USE').length}
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-400 text-sm">Disponibles</p>
            <p className="text-3xl font-bold text-green-400">
              {vehicles.filter((v) => v.status === 'AVAILABLE').length}
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-400 text-sm">Alertas Activas</p>
            <p className={`text-3xl font-bold ${criticalAlerts.length > 0 ? 'text-red-400' : 'text-yellow-400'}`}>
              {activeAlerts.length}
            </p>
          </div>
        </div>

        {/* Alerts Section */}
        {activeAlerts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Alertas de Sistema</h2>
            <AlertsPanel alerts={activeAlerts} onAcknowledge={handleAcknowledgeAlert} />
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-900 border border-red-700 rounded-lg p-4 mb-8">
            <p className="text-red-200">Error: {error}</p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-8">
            <p className="text-gray-400">Cargando vehículos...</p>
          </div>
        )}

        {/* Main Content */}
        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Map or Table */}
            <div className="lg:col-span-2">
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => setActiveTab('map')}
                    className={`px-4 py-2 rounded transition ${
                      activeTab === 'map'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    Mapa
                  </button>
                  <button
                    onClick={() => setActiveTab('table')}
                    className={`px-4 py-2 rounded transition ${
                      activeTab === 'table'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    Tabla
                  </button>
                </div>

                {activeTab === 'map' ? (
                  <VehicleMap
                    vehicles={vehicles}
                    selectedVehicleId={selectedVehicleId}
                    onVehicleSelect={setSelectedVehicleId}
                  />
                ) : (
                  <VehicleTable
                    vehicles={vehicles}
                    selectedVehicleId={selectedVehicleId}
                    onVehicleSelect={setSelectedVehicleId}
                    onDelete={handleDeleteVehicle}
                    onStatusChange={handleStatusChange}
                  />
                )}
              </div>
            </div>

            {/* Right Column - Vehicle Details */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h2 className="text-xl font-bold mb-4">Detalles del Vehículo</h2>
              {selectedVehicle ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-400 text-sm">Placa</p>
                    <p className="text-lg font-semibold">{selectedVehicle.licensePlate}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Modelo</p>
                    <p className="text-lg">{selectedVehicle.model}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Capacidad</p>
                    <p className="text-lg">{selectedVehicle.capacity} unidades</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Velocidad Actual</p>
                    <p className="text-2xl font-bold text-blue-400">{selectedVehicle.speed.toFixed(1)} km/h</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Dirección</p>
                    <p className="text-lg">{selectedVehicle.heading.toFixed(0)}°</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Ubicación</p>
                    <p className="text-sm font-mono">
                      {selectedVehicle.latitude.toFixed(6)}, {selectedVehicle.longitude.toFixed(6)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Estado</p>
                    <select
                      value={selectedVehicle.status}
                      onChange={(e) => handleStatusChange(selectedVehicle.id, e.target.value)}
                      className="w-full mt-1 bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                    >
                      <option value="AVAILABLE">Disponible</option>
                      <option value="IN_USE">En Uso</option>
                      <option value="MAINTENANCE">Mantenimiento</option>
                    </select>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Última Actualización</p>
                    <p className="text-xs">{new Date(selectedVehicle.lastUpdate).toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <button
                      onClick={handleEditVehicle}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDeleteVehicle(selectedVehicle.id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-gray-400">Selecciona un vehículo para ver detalles</p>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modales */}
      <CreateVehicleModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={refetch}
      />
      <EditVehicleModal
        isOpen={isEditModalOpen}
        vehicle={selectedVehicle || null}
        onClose={() => setIsEditModalOpen(false)}
        onSuccess={refetch}
      />
    </div>
  );
}

export default App;
