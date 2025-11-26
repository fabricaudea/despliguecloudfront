import { apiCall } from './client';
import {
  Vehicle,
  CreateVehicleDTO,
  UpdateVehicleDTO,
  VehicleLocationUpdate,
  VehicleStatusUpdate,
} from '../types';

// Obtener todos los vehículos
export async function getAllVehicles(): Promise<Vehicle[]> {
  return apiCall<Vehicle[]>('/api/vehicles', {
    method: 'GET',
  });
}

// Obtener vehículo por ID
export async function getVehicleById(id: number): Promise<Vehicle> {
  return apiCall<Vehicle>(`/api/vehicles/${id}`, {
    method: 'GET',
  });
}

// Crear nuevo vehículo
export async function createVehicle(data: CreateVehicleDTO): Promise<Vehicle> {
  return apiCall<Vehicle>('/api/vehicles', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Actualizar vehículo
export async function updateVehicle(
  id: number,
  data: UpdateVehicleDTO
): Promise<Vehicle> {
  return apiCall<Vehicle>(`/api/vehicles/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// Eliminar vehículo
export async function deleteVehicle(id: number): Promise<void> {
  return apiCall<void>(`/api/vehicles/${id}`, {
    method: 'DELETE',
  });
}

// Actualizar ubicación del vehículo
export async function updateVehicleLocation(
  id: number,
  location: VehicleLocationUpdate
): Promise<void> {
  return apiCall<void>(`/api/vehicles/${id}/location`, {
    method: 'POST',
    body: JSON.stringify(location),
  });
}

// Cambiar estado del vehículo
export async function updateVehicleStatus(
  id: number,
  status: VehicleStatusUpdate
): Promise<Vehicle> {
  return apiCall<Vehicle>(`/api/vehicles/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify(status),
  });
}

// Obtener vehículos por estado
export async function getVehiclesByStatus(
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE'
): Promise<Vehicle[]> {
  return apiCall<Vehicle[]>(`/api/vehicles/status/${status}`, {
    method: 'GET',
  });
}

// Obtener vehículos disponibles
export async function getAvailableVehicles(): Promise<Vehicle[]> {
  return apiCall<Vehicle[]>('/api/vehicles/available', {
    method: 'GET',
  });
}
