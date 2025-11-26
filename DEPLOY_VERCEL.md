# Guía de Despliegue en Vercel

Esta guía te ayudará a desplegar el frontend en Vercel para que consuma el backend que está en Render.

## Requisitos Previos

- Cuenta en [GitHub](https://github.com)
- Cuenta en [Vercel](https://vercel.com) (puedes crearla con GitHub)
- El proyecto funcionando localmente

## Paso 1: Preparar el Proyecto Localmente

Asegúrate de que todo funciona:

```bash
npm install --legacy-peer-deps
npm run dev
```

Abre `http://localhost:5173` y verifica que la aplicación funciona correctamente.

## Paso 2: Crear un Repositorio en GitHub

### 2.1 Inicializar Git

En la carpeta del proyecto:

```bash
git init
```

### 2.2 Crear un Archivo .gitignore

Crea un archivo `.gitignore` en la raíz del proyecto:

```
node_modules/
dist/
.env.local
.env.*.local
*.log
.DS_Store
```

### 2.3 Hacer el Primer Commit

```bash
git add .
git commit -m "Initial commit: Frontend FleetGuard360"
```

### 2.4 Crear Repositorio en GitHub

1. Ve a [https://github.com/new](https://github.com/new)
2. Nombre del repositorio: `frontend_adaptation` (o el que prefieras)
3. Descripción: "Frontend para FleetGuard360 - Integración con Render"
4. Selecciona **"Public"** o **"Private"** según prefieras
5. Haz clic en **"Create repository"**

### 2.5 Conectar y Subir el Código

GitHub te mostrará los comandos. Ejecuta:

```bash
git remote add origin https://github.com/tu-usuario/frontend_adaptation.git
git branch -M main
git push -u origin main
```

Reemplaza `tu-usuario` con tu nombre de usuario de GitHub.

## Paso 3: Crear Cuenta en Vercel (Si No la Tienes)

1. Ve a [https://vercel.com](https://vercel.com)
2. Haz clic en **"Sign Up"**
3. Selecciona **"Continue with GitHub"**
4. Autoriza a Vercel para acceder a GitHub
5. Completa tu perfil

## Paso 4: Desplegar en Vercel

### Opción A: Dashboard de Vercel (Recomendado)

1. Ve a [https://vercel.com/dashboard](https://vercel.com/dashboard)
2. Haz clic en **"Add New..."** → **"Project"**
3. Selecciona tu repositorio `frontend_adaptation`
4. Vercel detectará automáticamente que es un proyecto **Vite**
5. En la sección **"Environment Variables"**, agrega:
   - **Name**: `VITE_API_BASE_URL`
   - **Value**: `https://desplieguecloudback.onrender.com`
6. Haz clic en **"Deploy"**

Espera a que termine el despliegue (generalmente 1-2 minutos).

### Opción B: Línea de Comandos

```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
vercel
```

Sigue las instrucciones interactivas. Cuando te pida variables de entorno, agrega:
```
VITE_API_BASE_URL=https://desplieguecloudback.onrender.com
```

## Paso 5: Configurar Variables de Entorno

Si no las configuraste durante el despliegue:

1. Ve a [https://vercel.com/dashboard](https://vercel.com/dashboard)
2. Haz clic en tu proyecto
3. Ve a **"Settings"** (en la barra superior)
4. Selecciona **"Environment Variables"** (en el menú izquierdo)
5. Haz clic en **"Add New"**
6. Completa:
   - **Name**: `VITE_API_BASE_URL`
   - **Value**: `https://desplieguecloudback.onrender.com`
   - **Environments**: Selecciona todos (Production, Preview, Development)
7. Haz clic en **"Save"**
8. Ve a **"Deployments"** y haz clic en el botón **"..."** del despliegue más reciente
9. Selecciona **"Redeploy"** para aplicar los cambios

## Paso 6: Verificar que Funciona

Una vez desplegado, Vercel te dará una URL como:
```
https://frontend-adaptation.vercel.app
```

Abre esa URL en tu navegador y verifica:

- ✅ La página carga correctamente
- ✅ Puedes ver la lista de vehículos
- ✅ Puedes crear vehículos
- ✅ Puedes editar vehículos
- ✅ Puedes eliminar vehículos
- ✅ El backend responde correctamente

### Si Ves Errores de CORS

Si ves errores en la consola del navegador (F12) como:
```
Access to XMLHttpRequest has been blocked by CORS policy
```

El backend en Render necesita ser configurado para aceptar requests desde Vercel. Contacta al equipo del backend para que agreguen:

```
https://frontend-adaptation.vercel.app
```

A la lista de orígenes permitidos en la configuración de CORS.

## Paso 7: Configurar Dominio Personalizado (Opcional)

Si tienes un dominio personalizado:

1. Ve a tu proyecto en Vercel
2. Ve a **"Settings"** → **"Domains"**
3. Agrega tu dominio personalizado
4. Sigue las instrucciones para configurar los registros DNS

## Despliegues Futuros

Cada vez que hagas cambios en el código:

```bash
# Hacer cambios en el código
# ...

# Commit y push
git add .
git commit -m "Descripción de los cambios"
git push

# Vercel se desplegará automáticamente
```

Vercel detectará automáticamente los cambios en GitHub y desplegará la nueva versión.

## Comandos Útiles

```bash
# Ver logs del despliegue
vercel logs

# Desplegar manualmente
vercel --prod

# Ver información del proyecto
vercel projects list

# Listar despliegues
vercel deployments
```

## Solución de Problemas

### Error: "Cannot fetch vehicles"

**Causa**: El frontend no puede conectarse al backend.

**Solución**:
1. Verifica que `VITE_API_BASE_URL` está configurada correctamente en Vercel
2. Comprueba que el backend en Render está corriendo
3. Abre la consola del navegador (F12) y revisa los errores

### Error: "CORS error"

**Causa**: El backend no permite requests desde Vercel.

**Solución**: El backend necesita ser configurado para aceptar requests desde `https://frontend-adaptation.vercel.app`

### Error: "Build failed"

**Causa**: Hay errores en el código.

**Solución**:
1. Ve a **"Deployments"** en Vercel
2. Haz clic en el despliegue fallido
3. Revisa los logs para ver el error
4. Corrige el error localmente
5. Haz `git push` para desplegar nuevamente

## Monitoreo y Análisis

Vercel proporciona herramientas útiles:

- **Analytics**: Ve a **"Analytics"** para ver métricas de rendimiento
- **Logs**: Ve a **"Deployments"** → haz clic en un despliegue → **"Logs"**
- **Performance**: Vercel monitorea automáticamente el rendimiento

## Resumen de URLs

| Componente | URL |
|-----------|-----|
| Frontend (Vercel) | `https://frontend-adaptation.vercel.app` |
| Backend (Render) | `https://desplieguecloudback.onrender.com` |
| API Base | `https://desplieguecloudback.onrender.com/api` |
| Documentación Swagger | `https://desplieguecloudback.onrender.com/swagger-ui/index.html` |

## Próximos Pasos

1. **Monitoreo**: Configura alertas en Vercel para notificaciones de errores
2. **Dominio personalizado**: Agrega tu dominio personalizado
3. **Optimización**: Revisa las recomendaciones de rendimiento en Analytics
4. **CI/CD**: Vercel ya tiene CI/CD integrado con GitHub

¡Listo! Tu frontend está desplegado en Vercel y consumiendo el backend en Render. 🚀
