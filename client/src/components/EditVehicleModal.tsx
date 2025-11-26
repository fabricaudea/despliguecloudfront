import { useState, useEffect } from 'react';
import { Vehicle, UpdateVehicleDTO } from '../lib/types';
import * as vehiclesApi from '../lib/api/vehicles';

interface EditVehicleModalProps {
  isOpen: boolean;
  vehicle: Vehicle | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function EditVehicleModal({ isOpen, vehicle, onClose, onSuccess }: EditVehicleModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<UpdateVehicleDTO>({
    licensePlate: '',
    model: '',
    capacity: 0,
  });

  useEffect(() => {
    if (vehicle) {
      setFormData({
        licensePlate: vehicle.licensePlate,
        model: vehicle.model,
        capacity: vehicle.capacity,
      });
    }
  }, [vehicle]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'capacity' ? parseInt(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicle) return;

    setLoading(true);
    setError(null);

    try {
      // Validación básica
      if (formData.licensePlate && !formData.licensePlate.trim()) {
        throw new Error('La placa no puede estar vacía');
      }
      if (formData.model && !formData.model.trim()) {
        throw new Error('El modelo no puede estar vacío');
      }
      if (formData.capacity && formData.capacity <= 0) {
        throw new Error('La capacidad debe ser mayor a 0');
      }

      await vehiclesApi.updateVehicle(vehicle.id, formData);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar vehículo');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !vehicle) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md border border-gray-700">
        <h2 className="text-2xl font-bold mb-4 text-white">Editar Vehículo</h2>

        {error && (
          <div className="bg-red-900 border border-red-700 rounded-lg p-3 mb-4">
            <p className="text-red-200">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-2">
              Placa del Vehículo
            </label>
            <input
              type="text"
              name="licensePlate"
              value={formData.licensePlate || ''}
              onChange={handleChange}
              placeholder="Ej: ABC-123"
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-2">
              Modelo
            </label>
            <input
              type="text"
              name="model"
              value={formData.model || ''}
              onChange={handleChange}
              placeholder="Ej: Toyota Hilux"
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-2">
              Capacidad (unidades)
            </label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity || 0}
              onChange={handleChange}
              placeholder="Ej: 1000"
              min="1"
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-semibold py-2 px-4 rounded transition"
            >
              {loading ? 'Actualizando...' : 'Actualizar Vehículo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
