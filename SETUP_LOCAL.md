# Guía de Ejecución Local del Frontend

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** v18 o superior
- **pnpm** v8 o superior (o npm/yarn como alternativa)
- **Git** (opcional, para clonar el repositorio)

## Pasos para Ejecutar en Local

### 1. Obtener el Código

**Opción A: Descargar desde el checkpoint**
```bash
# Descarga los archivos del checkpoint manus-webdev://a81905fb
# Extrae el archivo ZIP en tu máquina local
cd frontend_adaptation
```

**Opción B: Clonar desde Git**
```bash
git clone <URL-del-repositorio>
cd frontend_adaptation
```

### 2. Instalar Dependencias

```bash
pnpm install
```

Si usas npm:
```bash
npm install
```

### 3. Configurar Variables de Entorno (Opcional)

Crea un archivo `.env.local` en la raíz del proyecto:

```bash
VITE_API_BASE_URL=https://desplieguecloudback.onrender.com
```

**Nota**: Si no creas este archivo, el frontend usará la URL por defecto automáticamente.

### 4. Iniciar el Servidor de Desarrollo

```bash
pnpm dev
```

Verás un output similar a:

```
  VITE v7.1.9  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Abre tu navegador en `http://localhost:5173/`

### 5. (Opcional) Compilar para Producción

```bash
pnpm build
```

Los archivos compilados estarán en la carpeta `dist/`.

## Estructura del Proyecto

```
frontend_adaptation/
├── client/
│   ├── src/
│   │   ├── app/              # Páginas principales
│   │   │   ├── fleet/        # Gestión de flota
│   │   │   ├── monitoring/   # Monitoreo en tiempo real
│   │   │   ├── history/      # Historial de ubicaciones
│   │   │   └── alerts/       # Sistema de alertas
│   │   ├── components/       # Componentes reutilizables
│   │   ├── lib/
│   │   │   ├── api/          # Funciones de API
│   │   │   ├── models/       # Tipos e interfaces
│   │   │   └── auth/         # Sistema de autenticación
│   │   ├── pages/            # Páginas adicionales
│   │   ├── App.tsx           # Componente raíz
│   │   └── main.tsx          # Punto de entrada
│   ├── public/               # Archivos estáticos
│   └── index.html            # HTML principal
├── package.json              # Dependencias del proyecto
├── vite.config.ts            # Configuración de Vite
├── INTEGRATION_GUIDE.md       # Guía técnica de integración
└── SETUP_LOCAL.md            # Este archivo
```

## Funcionalidades Disponibles

### Gestión de Flota (`/fleet`)
- Listar todos los vehículos
- Crear nuevos vehículos
- Editar información de vehículos
- Eliminar vehículos
- Cambiar estado (Disponible/En Uso)

### Monitoreo en Tiempo Real (`/monitoring`)
- Visualización de vehículos en mapa
- Actualización automática de ubicaciones
- Información de velocidad y dirección
- Alertas en tiempo real

### Historial de Ubicaciones (`/history`)
- Consulta de rutas históricas
- Filtros por vehículo y fechas
- Dashboard de métricas
- Exportación de datos

### Alertas (`/alerts`)
- Alertas de velocidad excesiva
- Clasificación por severidad
- Panel de reconocimiento

## Comandos Útiles

```bash
# Iniciar desarrollo
pnpm dev

# Compilar para producción
pnpm build

# Previsualizar la build de producción
pnpm preview

# Linter (si está configurado)
pnpm lint
```

## Solución de Problemas

### Error: "Cannot find module"
```bash
# Elimina node_modules y reinstala
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Error: "Port 5173 already in use"
```bash
# Usa un puerto diferente
pnpm dev -- --port 3000
```

### Error: "Cannot fetch vehicles"
1. Verifica que el backend esté corriendo: `https://desplieguecloudback.onrender.com`
2. Abre la consola del navegador (F12) y revisa los errores
3. Comprueba que la URL del backend sea correcta en `.env.local`

### Error: "CORS error"
- Asegúrate de que el backend tiene CORS habilitado
- Verifica que estés usando la URL correcta del backend

## Configuración del Backend

El frontend está configurado para consumir el backend en:
```
https://desplieguecloudback.onrender.com
```

Si tu backend está en otra URL, actualiza la variable de entorno:
```bash
VITE_API_BASE_URL=https://tu-backend-url.com
```

## Endpoints del Backend Integrados

| Endpoint | Método | Descripción |
|----------|--------|------------|
| `/api/vehicles` | GET | Obtener todos los vehículos |
| `/api/vehicles` | POST | Crear vehículo |
| `/api/vehicles/{id}` | GET | Obtener vehículo por ID |
| `/api/vehicles/{id}` | PUT | Actualizar vehículo |
| `/api/vehicles/{id}` | DELETE | Eliminar vehículo |
| `/api/vehicles/{id}/location` | POST | Actualizar ubicación |
| `/api/vehicles/{id}/status` | PATCH | Cambiar estado |
| `/api/stream/vehicles` | GET | Stream en tiempo real |

## Notas Importantes

1. **Persistencia de Datos**: El backend usa H2 en memoria, por lo que los datos se pierden al reiniciar
2. **Autenticación**: El sistema de autenticación actual es mock y puede ser reemplazado
3. **SSE**: El endpoint de stream usa Server-Sent Events para actualizaciones en tiempo real
4. **Desarrollo**: El servidor de desarrollo se recarga automáticamente cuando cambias archivos

## Soporte

Si encuentras problemas:
1. Revisa la consola del navegador (F12)
2. Consulta el archivo `INTEGRATION_GUIDE.md` para detalles técnicos
3. Verifica que el backend esté corriendo correctamente

¡Listo para comenzar! 🚀
