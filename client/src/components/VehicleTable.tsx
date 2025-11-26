import { Vehicle } from '../lib/types';

interface VehicleTableProps {
  vehicles: Vehicle[];
  selectedVehicleId?: number;
  onVehicleSelect: (vehicleId: number) => void;
  onDelete: (vehicleId: number) => void;
  onStatusChange: (vehicleId: number, status: string) => void;
}

export function VehicleTable({
  vehicles,
  selectedVehicleId,
  onVehicleSelect,
  onDelete,
  onStatusChange,
}: VehicleTableProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return 'bg-green-100 text-green-800';
      case 'IN_USE':
        return 'bg-blue-100 text-blue-800';
      case 'MAINTENANCE':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-600">
            <th className="text-left py-3 px-4 font-semibold text-gray-300">Placa</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-300">Modelo</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-300">Capacidad</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-300">Velocidad</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-300">Estado</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-300">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((vehicle) => (
            <tr
              key={vehicle.id}
              onClick={() => onVehicleSelect(vehicle.id)}
              className={`border-b border-gray-700 cursor-pointer transition ${
                selectedVehicleId === vehicle.id ? 'bg-gray-700' : 'hover:bg-gray-750'
              }`}
            >
              <td className="py-3 px-4 font-semibold">{vehicle.licensePlate}</td>
              <td className="py-3 px-4">{vehicle.model}</td>
              <td className="py-3 px-4">{vehicle.capacity}</td>
              <td className="py-3 px-4">
                <span className={vehicle.speed > 60 ? 'text-red-400 font-semibold' : ''}>
                  {vehicle.speed.toFixed(1)} km/h
                </span>
              </td>
              <td className="py-3 px-4">
                <select
                  value={vehicle.status}
                  onChange={(e) => onStatusChange(vehicle.id, e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-white text-xs"
                >
                  <option value="AVAILABLE">Disponible</option>
                  <option value="IN_USE">En Uso</option>
                  <option value="MAINTENANCE">Mantenimiento</option>
                </select>
              </td>
              <td className="py-3 px-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(vehicle.id);
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
