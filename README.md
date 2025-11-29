# DevFest GCP Quito Backend

Backend desarrollado con Strapi v4 y TypeScript, configurado para ejecutarse en Google Cloud Run.

## 🚀 Características

- Strapi v4 con TypeScript
- Configuración para Cloud SQL (PostgreSQL) o SQLite (desarrollo local)
- Endpoint de prueba: `GET /ping`
- CORS configurado con variable de entorno
- Dockerfile optimizado para producción
- Listo para desplegar en Google Cloud Run

## 📋 Requisitos Previos

- Node.js >= 18.0.0 y <= 20.x.x
- npm >= 6.0.0
- Docker (opcional, para contenedores)
- Google Cloud SDK (para despliegue en Cloud Run)

## 🛠️ Instalación

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copia el archivo de ejemplo y ajusta las variables según tu entorno:

```bash
cp env.example .env
```

Edita el archivo `.env` con tus configuraciones. Para desarrollo local, puedes usar SQLite (configuración por defecto).

## 🏃 Ejecución Local

### Con SQLite (por defecto)

El proyecto está configurado para usar SQLite por defecto en desarrollo local. Simplemente ejecuta:

```bash
npm run develop
```

El servidor estará disponible en `http://localhost:1337` y el panel de administración en `http://localhost:1337/admin`.

### Con PostgreSQL

Si deseas usar PostgreSQL localmente, configura las siguientes variables en tu `.env`:

```env
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=tu_usuario
DATABASE_PASSWORD=tu_contraseña
DATABASE_NAME=strapi
```

Luego ejecuta:

```bash
npm run develop
```

## 🐳 Construcción y Ejecución del Contenedor

### Construir la imagen Docker

```bash
docker build -t devfest-gcp-quito-backend .
```

### Ejecutar el contenedor localmente

```bash
docker run -p 8080:8080 \
  -e PORT=8080 \
  -e DATABASE_CLIENT=postgres \
  -e DATABASE_HOST=tu-host \
  -e DATABASE_PORT=5432 \
  -e DATABASE_USERNAME=tu-usuario \
  -e DATABASE_PASSWORD=tu-contraseña \
  -e DATABASE_NAME=strapi \
  -e FRONTEND_URL=https://tu-frontend.com \
  -e APP_KEYS=key1,key2,key3,key4 \
  devfest-gcp-quito-backend
```

O usando un archivo `.env`:

```bash
docker run -p 8080:8080 --env-file .env devfest-gcp-quito-backend
```

## ☁️ Despliegue en Google Cloud Run

### 1. Configurar Google Cloud SDK

Asegúrate de tener `gcloud` instalado y configurado:

```bash
gcloud auth login
gcloud config set project TU_PROJECT_ID
```

### 2. Habilitar APIs necesarias

```bash
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable sqladmin.googleapis.com
```

### 3. Construir y desplegar

#### Opción A: Despliegue directo desde código fuente

```bash
gcloud run deploy devfest-gcp-quito-backend \
  --source . \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars="DATABASE_CLIENT=postgres,DATABASE_HOST=TU_CLOUD_SQL_IP,DATABASE_PORT=5432,DATABASE_USERNAME=tu_usuario,DATABASE_PASSWORD=tu_contraseña,DATABASE_NAME=strapi,DATABASE_SSL=true,FRONTEND_URL=https://tu-frontend.com,APP_KEYS=key1,key2,key3,key4,NODE_ENV=production"
```

#### Opción B: Construir imagen y desplegar

Primero, construye la imagen en Google Container Registry o Artifact Registry:

```bash
# Configurar Docker para usar gcloud
gcloud auth configure-docker

# Construir y subir la imagen
gcloud builds submit --tag gcr.io/TU_PROJECT_ID/devfest-gcp-quito-backend

# Desplegar en Cloud Run
gcloud run deploy devfest-gcp-quito-backend \
  --image gcr.io/TU_PROJECT_ID/devfest-gcp-quito-backend \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars="DATABASE_CLIENT=postgres,DATABASE_HOST=TU_CLOUD_SQL_IP,DATABASE_PORT=5432,DATABASE_USERNAME=tu_usuario,DATABASE_PASSWORD=tu_contraseña,DATABASE_NAME=strapi,DATABASE_SSL=true,FRONTEND_URL=https://tu-frontend.com,APP_KEYS=key1,key2,key3,key4,NODE_ENV=production"
```

#### Opción C: Usar Secret Manager (Recomendado para producción)

Para mayor seguridad, almacena las credenciales en Secret Manager:

```bash
# Crear secretos
echo -n "tu_contraseña" | gcloud secrets create database-password --data-file=-
echo -n "key1,key2,key3,key4" | gcloud secrets create app-keys --data-file=-

# Desplegar con referencias a secretos
gcloud run deploy devfest-gcp-quito-backend \
  --source . \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars="DATABASE_CLIENT=postgres,DATABASE_HOST=TU_CLOUD_SQL_IP,DATABASE_PORT=5432,DATABASE_USERNAME=tu_usuario,DATABASE_NAME=strapi,DATABASE_SSL=true,FRONTEND_URL=https://tu-frontend.com,NODE_ENV=production" \
  --set-secrets="DATABASE_PASSWORD=database-password:latest,APP_KEYS=app-keys:latest"
```

### 4. Configurar Cloud SQL

Asegúrate de que tu instancia de Cloud SQL esté configurada y accesible desde Cloud Run:

```bash
# Conectar Cloud Run a Cloud SQL
gcloud run services update devfest-gcp-quito-backend \
  --add-cloudsql-instances=TU_PROJECT_ID:REGION:INSTANCE_NAME \
  --region us-central1
```

## 🧪 Endpoints

### Endpoint de prueba

```bash
GET /ping
```

Respuesta:
```json
{
  "message": "pong"
}
```

### Panel de administración

```
GET /admin
```

## 📝 Variables de Entorno

| Variable | Descripción | Por defecto |
|----------|-------------|-------------|
| `PORT` | Puerto del servidor | `1337` |
| `HOST` | Host del servidor | `0.0.0.0` |
| `DATABASE_CLIENT` | Cliente de BD (`sqlite` o `postgres`) | `sqlite` |
| `DATABASE_HOST` | Host de la base de datos | `localhost` |
| `DATABASE_PORT` | Puerto de la base de datos | `5432` |
| `DATABASE_USERNAME` | Usuario de la base de datos | - |
| `DATABASE_PASSWORD` | Contraseña de la base de datos | - |
| `DATABASE_NAME` | Nombre de la base de datos | `strapi` |
| `DATABASE_SSL` | Habilitar SSL para la conexión | `false` |
| `FRONTEND_URL` | URL del frontend para CORS | `http://localhost:3000` |
| `APP_KEYS` | Claves de aplicación (separadas por comas) | - |
| `NODE_ENV` | Entorno de ejecución | `development` |

## 🔒 Seguridad

- **Nunca** commitees el archivo `.env` al repositorio
- Usa Secret Manager de Google Cloud para credenciales en producción
- Genera `APP_KEYS` seguras usando: `openssl rand -base64 32`
- Configura CORS solo para dominios específicos en producción

## 📚 Recursos

- [Documentación de Strapi](https://docs.strapi.io)
- [Google Cloud Run Documentation](https://cloud.google.com/run/docs)
- [Cloud SQL Documentation](https://cloud.google.com/sql/docs)

## 📄 Licencia

MIT

