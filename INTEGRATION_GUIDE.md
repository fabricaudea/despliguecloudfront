# Guía de Integración del Frontend con Backend FleetGuard360

## Descripción General

El frontend ha sido adaptado para consumir los endpoints de la API REST del backend FleetGuard360 desplegado en Render. La aplicación utiliza React 19 con Vite, TypeScript, Tailwind CSS y Radix UI.

## Configuración de la API

### URL Base del Backend
- **Producción**: `https://desplieguecloudback.onrender.com`
- **Variable de entorno**: `VITE_API_BASE_URL`

La URL se configura automáticamente en `client/src/lib/api/vehicles.ts`:

```typescript
const BASE_URL = process.env.VITE_API_BASE_URL || 'https://desplieguecloudback.onrender.com';
```

## Endpoints Integrados

### Gestión de Vehículos

| Endpoint | Método | Descripción | Implementado |
|----------|--------|-------------|--------------|
| `/api/vehicles` | GET | Obtener todos los vehículos | ✅ |
| `/api/vehicles` | POST | Crear un nuevo vehículo | ✅ |
| `/api/vehicles/{id}` | GET | Obtener vehículo por ID | ✅ |
| `/api/vehicles/{id}` | PUT | Actualizar vehículo | ✅ |
| `/api/vehicles/{id}` | DELETE | Eliminar vehículo | ✅ |
| `/api/vehicles/{id}/location` | POST | Actualizar ubicación | ✅ |
| `/api/vehicles/{id}/status` | PATCH | Cambiar estado | ✅ |
| `/api/vehicles/status/{status}` | GET | Obtener vehículos por estado | ✅ |
| `/api/vehicles/available` | GET | Obtener vehículos disponibles | ✅ |
| `/api/stream/vehicles` | GET | Stream en tiempo real (SSE) | ✅ |

## Mapeo de Modelos

### Frontend (Vehicle)
```typescript
interface Vehicle {
  id: number;
  licensePlate: string;
  model: string;
  capacity: number;
  status: string;
  latitude?: number;
  longitude?: number;
  speed?: number;
  heading?: number;
  lastUpdate?: string;
}
```

### Backend (VehicleDTO)
```json
{
  "id": 1,
  "licensePlate": "ABC123",
  "model": "Toyota Coaster",
  "capacity": 32,
  "status": "AVAILABLE",
  "latitude": 4.7110,
  "longitude": -74.0721,
  "speed": 0,
  "heading": 0,
  "lastUpdate": "2025-11-26T01:54:00Z"
}
```

## Funcionalidades Implementadas

### 1. Gestión de Flota (`/fleet`)
- Listar todos los vehículos
- Crear nuevos vehículos
- Editar vehículos existentes
- Eliminar vehículos
- Cambiar estado de vehículos

### 2. Monitoreo en Tiempo Real (`/monitoring`)
- Visualización de vehículos en mapa
- Actualización automática de ubicaciones
- Alertas de velocidad
- Panel de información en tiempo real

### 3. Historial de Ubicaciones (`/history`)
- Consulta de rutas históricas
- Filtros por vehículo y fechas
- Dashboard de métricas
- Exportación de datos

### 4. Sistema de Alertas (`/alerts`)
- Alertas de velocidad
- Clasificación por severidad
- Panel de reconocimiento

## Archivos Modificados

### APIs
- `client/src/lib/api/vehicles.ts` - Integración con endpoints del backend

### Modelos
- `client/src/lib/models/vehicle.ts` - Actualizado para coincidir con DTOs del backend

### Componentes
- `client/src/components/VehicleTable.tsx` - Actualizado para usar `licensePlate`
- `client/src/components/VehicleForm.tsx` - Actualizado para usar `licensePlate`
- `client/src/components/SideBar.tsx` - Adaptado para Vite/Wouter
- `client/src/components/LocationHistory.tsx` - Actualizado para usar `licensePlate`

### Páginas
- `client/src/app/fleet/page.tsx` - Actualizado para usar `licensePlate`
- `client/src/app/history/page.tsx` - Actualizado para usar `licensePlate`

## Instalación y Ejecución

### Instalación de dependencias
```bash
pnpm install
```

### Desarrollo
```bash
pnpm dev
```

El servidor estará disponible en `http://localhost:3000`

### Build para producción
```bash
pnpm build
```

## Notas Importantes

1. **Persistencia**: El backend usa H2 en memoria, por lo que los datos se pierden al reiniciar
2. **CORS**: Asegúrate de que el backend esté configurado para aceptar requests desde el frontend
3. **SSE**: El endpoint `/api/stream/vehicles` usa Server-Sent Events para actualizaciones en tiempo real
4. **Autenticación**: Actualmente el frontend tiene un sistema de autenticación mock que puede ser reemplazado

## Próximos Pasos

1. Integrar autenticación real con el backend
2. Implementar manejo de errores más robusto
3. Agregar paginación para grandes listas de vehículos
4. Implementar caché de datos
5. Agregar pruebas unitarias e integración

## Troubleshooting

### Error: "Cannot fetch vehicles"
- Verifica que la URL del backend sea correcta
- Comprueba que el backend está corriendo en Render
- Revisa la consola del navegador para más detalles

### Error: "CORS error"
- Asegúrate de que el backend tiene CORS habilitado
- Verifica los headers de la solicitud

### Error: "Vehicle not found"
- Verifica que el ID del vehículo existe en el backend
- Comprueba que estás usando el ID correcto (número, no string)
