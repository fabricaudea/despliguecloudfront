// Tipos para la API del backend FleetGuard360

export interface Vehicle {
  id: number;
  licensePlate: string;
  model: string;
  capacity: number;
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE';
  latitude: number;
  longitude: number;
  speed: number;
  heading: number;
  lastUpdate: string;
}

export interface CreateVehicleDTO {
  licensePlate: string;
  model: string;
  capacity: number;
}

export interface UpdateVehicleDTO {
  licensePlate?: string;
  model?: string;
  capacity?: number;
}

export interface VehicleLocationUpdate {
  latitude: number;
  longitude: number;
  speed: number;
  heading: number;
}

export interface VehicleStatusUpdate {
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE';
}

export interface SpeedAlert {
  id: string;
  vehicleId: number;
  licensePlate: string;
  currentSpeed: number;
  speedLimit: number;
  location: {
    latitude: number;
    longitude: number;
  };
  timestamp: string;
  severity: 'warning' | 'critical';
  acknowledged: boolean;
}

export interface LocationHistoryPoint {
  id: string;
  vehicleId: number;
  latitude: number;
  longitude: number;
  speed: number;
  heading: number;
  timestamp: string;
}

export interface DashboardStats {
  totalVehicles: number;
  activeVehicles: number;
  averageSpeed: number;
  totalAlerts: number;
  criticalAlerts: number;
}
