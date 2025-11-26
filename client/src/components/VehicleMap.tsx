import { useRef, useEffect, useState } from 'react';
import { Vehicle } from '../lib/types';
import { useGoogleMaps } from '../lib/hooks/useGoogleMaps';

interface VehicleMapProps {
  vehicles: Vehicle[];
  selectedVehicleId?: number;
  onVehicleSelect: (vehicleId: number) => void;
}

declare global {
  interface Window {
    google: any;
  }
}

const GOOGLE_MAPS_API_KEY = 'AIzaSyDmMYQfJi_SO01XiXvhxAlBNuPqVfI9rg0';

export function VehicleMap({
  vehicles,
  selectedVehicleId,
  onVehicleSelect,
}: VehicleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const { isLoaded, error } = useGoogleMaps(GOOGLE_MAPS_API_KEY);

  // Inicializar el mapa una vez que Google Maps esté cargado
  useEffect(() => {
    if (!isLoaded || !mapRef.current || mapInstance.current) return;

    try {
      mapInstance.current = new window.google.maps.Map(mapRef.current, {
        center: { lat: 4.6097, lng: -74.0817 }, // Bogotá
        zoom: 12,
        mapTypeId: 'roadmap',
        styles: [
          {
            elementType: 'geometry',
            stylers: [{ color: '#242f3e' }],
          },
          {
            elementType: 'labels.text.stroke',
            stylers: [{ color: '#242f3e' }],
          },
          {
            elementType: 'labels.text.fill',
            stylers: [{ color: '#746855' }],
          },
        ],
      });
    } catch (err) {
      console.error('Error al inicializar Google Maps:', err);
    }
  }, [isLoaded]);

  // Actualizar marcadores cuando cambian los vehículos
  useEffect(() => {
    if (!isLoaded || !mapInstance.current) return;

    // Limpiar marcadores anteriores
    markersRef.current.forEach((marker) => {
      try {
        marker.setMap(null);
      } catch (err) {
        console.warn('Error al limpiar marcador:', err);
      }
    });
    markersRef.current = [];

    // Crear nuevos marcadores
    vehicles.forEach((vehicle) => {
      try {
        const marker = new window.google.maps.Marker({
          position: { lat: vehicle.latitude, lng: vehicle.longitude },
          map: mapInstance.current,
          title: vehicle.licensePlate,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: selectedVehicleId === vehicle.id ? '#3b82f6' : '#ef4444',
            fillOpacity: 0.8,
            strokeColor: '#fff',
            strokeWeight: 2,
          },
        });

        marker.addListener('click', () => {
          onVehicleSelect(vehicle.id);
          mapInstance.current.panTo(marker.getPosition());
        });

        markersRef.current.push(marker);
      } catch (err) {
        console.warn('Error al crear marcador:', err);
      }
    });

    // Centrar en vehículo seleccionado
    if (selectedVehicleId) {
      const selected = vehicles.find((v) => v.id === selectedVehicleId);
      if (selected && mapInstance.current) {
        try {
          mapInstance.current.panTo({
            lat: selected.latitude,
            lng: selected.longitude,
          });
        } catch (err) {
          console.warn('Error al centrar mapa:', err);
        }
      }
    }
  }, [vehicles, selectedVehicleId, isLoaded, onVehicleSelect]);

  if (error) {
    return (
      <div className="w-full h-96 bg-gray-700 rounded-lg overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 font-semibold mb-2">Error al cargar Google Maps</p>
          <p className="text-gray-400 text-sm">{error}</p>
          <p className="text-gray-500 text-xs mt-2">Verifica que la API key sea válida</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-96 bg-gray-700 rounded-lg overflow-hidden">
      {isLoaded ? (
        <div ref={mapRef} className="w-full h-full" />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-400 mb-2">Cargando mapa...</p>
            <div className="w-8 h-8 border-4 border-gray-600 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
          </div>
        </div>
      )}
    </div>
  );
}
