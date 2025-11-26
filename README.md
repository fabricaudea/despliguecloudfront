# FleetGuard360 - Sistema de Rastreo y Monitoreo de Flota

Frontend completamente funcional para la aplicación FleetGuard360, desarrollado con React + TypeScript + Vite.

## 🚀 Características Implementadas

### ✅ Gestión de Flota
- **Listar vehículos** - Visualizar todos los vehículos en tiempo real
- **Crear vehículos** - Agregar nuevos vehículos al sistema
- **Editar vehículos** - Modificar información de vehículos existentes
- **Eliminar vehículos** - Remover vehículos del sistema
- **Cambiar estado** - Actualizar estado (Disponible/En Uso/Mantenimiento)

### 🗺️ Google Maps Integrado
- **Mapa interactivo** - Visualización de ubicación de vehículos en tiempo real
- **Marcadores personalizados** - Colores según estado del vehículo
- **Info windows** - Información detallada al hacer clic en marcador
- **Centrado automático** - Enfoque en vehículo seleccionado
- **Actualización en tiempo real** - Cada 15 segundos

### ⚠️ Sistema de Alertas
- **Alertas de velocidad** - Detecta cuando vehículos exceden límite (60 km/h)
- **Niveles de severidad** - Advertencia (amarillo) y Crítica (rojo)
- **Reconocimiento de alertas** - Marcar alertas como reconocidas
- **Estadísticas** - Contador de alertas activas

### 📊 Dashboard
- **Estadísticas en tiempo real**:
  - Total de vehículos
  - Vehículos en uso
  - Vehículos disponibles
  - Alertas activas
- **Detalles de vehículo seleccionado**:
  - Placa, modelo, capacidad
  - Velocidad actual
  - Dirección (heading)
  - Coordenadas GPS
  - Estado
  - Última actualización

### 📱 Interfaz Dual
- **Vista de Mapa** - Visualización geográfica de vehículos
- **Vista de Tabla** - Listado detallado de vehículos con opciones de acción

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Propósito |
|-----------|---------|----------|
| React | 19 | Framework UI |
| TypeScript | 5.6 | Tipado estático |
| Vite | 7.1 | Bundler y dev server |
| Tailwind CSS | 4 | Estilos |
| Google Maps API | Latest | Mapas interactivos |
| Fetch API | Native | HTTP client |

## 📋 Requisitos Previos

- **Node.js**: v18 o superior
- **npm**: v9 o superior (o pnpm/yarn)
- **Backend**: FleetGuard360 en `https://desplieguecloudback.onrender.com`

## 🚀 Instalación y Ejecución

### 1. Instalar Dependencias

```bash
npm install --legacy-peer-deps
```

### 2. Configurar Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```bash
VITE_API_BASE_URL=https://desplieguecloudback.onrender.com
```

### 3. Ejecutar en Desarrollo

```bash
npm run dev
```

El servidor estará disponible en `http://localhost:5173`

### 4. Compilar para Producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

## 📁 Estructura del Proyecto

```
frontend_adaptation/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   └── Dashboard.tsx          # Página principal
│   │   ├── components/
│   │   │   ├── VehicleMap.tsx         # Mapa de Google Maps
│   │   │   ├── VehicleTable.tsx       # Tabla de vehículos
│   │   │   └── AlertsPanel.tsx        # Panel de alertas
│   │   ├── lib/
│   │   │   ├── api/
│   │   │   │   ├── client.ts          # Cliente HTTP
│   │   │   │   └── vehicles.ts        # API de vehículos
│   │   │   ├── hooks/
│   │   │   │   └── useVehicles.ts     # Hook para obtener vehículos
│   │   │   ├── utils/
│   │   │   │   └── alerts.ts          # Utilidades de alertas
│   │   │   └── types.ts               # Tipos TypeScript
│   │   ├── App.tsx                    # Componente raíz
│   │   ├── App.css                    # Estilos globales
│   │   └── main.tsx                   # Punto de entrada
│   ├── index.html                     # HTML principal
│   └── public/                        # Archivos estáticos
├── package.json                       # Dependencias
├── vite.config.ts                     # Configuración de Vite
├── tsconfig.json                      # Configuración de TypeScript
└── .env.local                         # Variables de entorno
```

## 🔌 Endpoints Consumidos del Backend

| Endpoint | Método | Descripción |
|----------|--------|------------|
| `/api/vehicles` | GET | Obtener todos los vehículos |
| `/api/vehicles` | POST | Crear nuevo vehículo |
| `/api/vehicles/{id}` | GET | Obtener vehículo por ID |
| `/api/vehicles/{id}` | PUT | Actualizar vehículo |
| `/api/vehicles/{id}` | DELETE | Eliminar vehículo |
| `/api/vehicles/{id}/location` | POST | Actualizar ubicación |
| `/api/vehicles/{id}/status` | PATCH | Cambiar estado |
| `/api/vehicles/status/{status}` | GET | Obtener por estado |
| `/api/vehicles/available` | GET | Obtener disponibles |
| `/api/stream/vehicles` | GET | Stream SSE en tiempo real |

## 🔄 Flujo de Datos

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React)                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Dashboard.tsx                                              │
│  ├─ useVehicles() [Hook]                                   │
│  │  └─ getAllVehicles() [API]                              │
│  │     └─ apiCall('/api/vehicles') [Client HTTP]           │
│  │        └─ Backend: GET /api/vehicles                    │
│  │                                                          │
│  ├─ VehicleMap.tsx                                         │
│  │  └─ Renderiza marcadores en Google Maps                │
│  │                                                          │
│  ├─ VehicleTable.tsx                                       │
│  │  └─ Muestra tabla de vehículos                          │
│  │                                                          │
│  └─ AlertsPanel.tsx                                        │
│     └─ generateSpeedAlerts() [Utilidad]                    │
│        └─ Crea alertas basadas en velocidad               │
│                                                              │
└─────────────────────────────────────────────────────────────┘
        ↓
┌─────────────────────────────────────────────────────────────┐
│           Backend (Spring Boot - Render)                    │
├─────────────────────────────────────────────────────────────┤
│  https://desplieguecloudback.onrender.com                   │
│  - Base de datos H2 (en memoria)                            │
│  - Endpoints REST                                           │
│  - SSE para actualizaciones en tiempo real                  │
└─────────────────────────────────────────────────────────────┘
```

## ⚙️ Configuración Avanzada

### Google Maps API Key

Para usar Google Maps en producción:

1. Obtén una API Key en [Google Cloud Console](https://console.cloud.google.com)
2. Habilita las APIs:
   - Maps JavaScript API
   - Places API
   - Directions API
3. Actualiza el archivo `client/src/components/VehicleMap.tsx` línea 24:

```typescript
script.src = `https://maps.googleapis.com/maps/api/js?key=TU_API_KEY&libraries=places,geometry`;
```

### Intervalo de Actualización

Para cambiar el intervalo de actualización de vehículos (por defecto 15 segundos):

En `client/src/pages/Dashboard.tsx`:

```typescript
const { vehicles, loading, error, refetch } = useVehicles(30000); // 30 segundos
```

### Límite de Velocidad

Para cambiar el límite de velocidad para alertas (por defecto 60 km/h):

En `client/src/lib/utils/alerts.ts`:

```typescript
const SPEED_LIMIT = 80; // 80 km/h
```

## 🧪 Pruebas

### Verificar Conexión con Backend

```bash
curl https://desplieguecloudback.onrender.com/api/vehicles
```

### Verificar Compilación

```bash
npm run build
```

### Verificar Tipos TypeScript

```bash
npx tsc --noEmit
```

## 📱 Responsividad

El proyecto está optimizado para:
- 📱 Dispositivos móviles (320px+)
- 📱 Tablets (768px+)
- 🖥️ Escritorio (1024px+)

## 🌐 Despliegue en Vercel

### Paso 1: Subir a GitHub

```bash
git init
git add .
git commit -m "Frontend FleetGuard360"
git remote add origin https://github.com/tu-usuario/frontend_adaptation.git
git push -u origin main
```

### Paso 2: Conectar con Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Haz clic en "New Project"
3. Selecciona tu repositorio
4. Configura variables de entorno:
   ```
   VITE_API_BASE_URL=https://desplieguecloudback.onrender.com
   ```
5. Haz clic en "Deploy"

### Paso 3: Verificar Despliegue

Tu aplicación estará disponible en: `https://tu-proyecto.vercel.app`

## 🐛 Troubleshooting

### Error: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Error: "Port 5173 already in use"
```bash
npm run dev -- --port 3000
```

### Error: "Cannot fetch vehicles"
1. Verifica que el backend esté disponible
2. Abre la consola del navegador (F12)
3. Revisa los errores de red
4. Verifica que `VITE_API_BASE_URL` sea correcto

### Mapa en blanco
- Sin API Key: El mapa mostrará un fallback
- Con API Key: Verifica que esté correctamente configurada
- Verifica que las APIs de Google Maps estén habilitadas

## 📚 Documentación Adicional

- [Documentación de React](https://react.dev)
- [Documentación de Vite](https://vitejs.dev)
- [Documentación de Tailwind CSS](https://tailwindcss.com)
- [Documentación de Google Maps](https://developers.google.com/maps)
- [Documentación del Backend](https://github.com/fabricaudea/DespliegueCloudBack)

## 📝 Notas Importantes

1. **Persistencia de Datos**: El backend usa H2 en memoria, los datos se pierden al reiniciar
2. **CORS**: El backend debe tener CORS habilitado para el dominio del frontend
3. **Autenticación**: Actualmente sin autenticación (dummy auth)
4. **Alertas**: Se generan en el frontend basadas en velocidad

## 🎉 ¡Listo para Usar!

El proyecto está completamente funcional y listo para:
- ✅ Desarrollo local
- ✅ Despliegue en Vercel
- ✅ Integración con backend
- ✅ Extensión con nuevas funcionalidades

---

**Versión**: 1.0.0  
**Última actualización**: 26 de noviembre de 2025  
**Estado**: ✅ Producción lista  
**Autor**: Manus AI
