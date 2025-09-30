# InmoElite - Sistema de Gestión Inmobiliaria

InmoElite es una plataforma web moderna diseñada para la gestión y búsqueda de propiedades inmobiliarias. El proyecto incluye un backend API RESTful desarrollado con Node.js/Express y un frontend reactivo construido con React y TypeScript.

## Características Principales

- **Búsqueda Avanzada**: Filtros por tipo de propiedad, ubicación y rango de precios
- **Interfaz Moderna**: Diseño responsive con Tailwind CSS
- **API RESTful**: Backend robusto con Express.js
- **Navegación Intuitiva**: Sistema de páginas con navegación fluida
- **Información Detallada**: Cards de propiedades con información completa

## Estructura del Proyecto

```
project InmoElite/
├── backend/                 # API Backend
│   ├── server.js           # Servidor principal
│   ├── package.json        # Dependencias del backend
│   └── env.example         # Variables de entorno de ejemplo
├── frontend/               # Aplicación Frontend
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── pages/          # Páginas de la aplicación
│   │   ├── styles/         # Estilos CSS
│   │   └── App.tsx         # Componente principal
│   ├── package.json        # Dependencias del frontend
│   └── vite.config.ts      # Configuración de Vite
└── README.md               # Este archivo
```

## Tecnologías Utilizadas

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web para Node.js
- **CORS** - Middleware para manejo de CORS
- **Helmet** - Middleware de seguridad
- **Morgan** - Logger de HTTP requests
- **dotenv** - Manejo de variables de entorno

### Frontend
- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Superset tipado de JavaScript
- **Vite** - Herramienta de build rápida
- **Tailwind CSS** - Framework de CSS utilitario
- **Lucide React** - Iconos modernos

##  Instalación y Configuración

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm (viene incluido con Node.js)

### 1. Clonar el Repositorio
```bash
git clone <url-del-repositorio>
cd project-InmoElite
```

### 2. Instalar Dependencias del Backend
```bash
cd backend
npm install
```

### 3. Instalar Dependencias del Frontend
```bash
cd ../frontend
npm install
```

### 4. Configurar Variables de Entorno
```bash
# En el directorio backend
cp env.example .env
```

Edita el archivo `.env` con tus configuraciones:
```env
PORT=3001
NODE_ENV=development
```

## Ejecutar la Aplicación

### Desarrollo

#### Backend
```bash
cd backend
npm run dev
```
El servidor se ejecutará en `http://localhost:3001`

#### Frontend
```bash
cd frontend
npm run dev
```
La aplicación se ejecutará en `http://localhost:5173`

### Producción

#### Backend
```bash
cd backend
npm start
```

#### Frontend
```bash
cd frontend
npm run build
npm run preview
```

##  API Endpoints

### Propiedades
- `GET /api/propiedades` - Obtener todas las propiedades
- `GET /api/propiedades/:id` - Obtener propiedad por ID
- `GET /api/propiedades/buscar` - Buscar propiedades con filtros

### Parámetros de Búsqueda
- `q` - Término de búsqueda (título, descripción, ubicación)
- `tipo` - Tipo de propiedad (casa, departamento)
- `precioMin` - Precio mínimo
- `precioMax` - Precio máximo

### Ejemplo de Uso
```bash
# Obtener todas las propiedades
curl http://localhost:3001/api/propiedades

# Buscar casas en Palermo
curl "http://localhost:3001/api/propiedades/buscar?q=Palermo&tipo=casa"

# Filtrar por rango de precio
curl "http://localhost:3001/api/propiedades/buscar?precioMin=200000&precioMax=300000"
```

## Páginas de la Aplicación

### 1. Inicio
- Hero section con imagen de fondo
- Barra de búsqueda principal
- Propiedades destacadas

### 2. Propiedades
- Lista completa de propiedades
- Filtros de búsqueda
- Grid responsivo de propiedades

### 3. Acerca de
- Información sobre InmoElite
- Misión y visión
- Características principales

### 4. Contacto
- Formulario de contacto
- Información de contacto
- Horarios de atención

## Scripts Disponibles

### Backend
- `npm start` - Ejecutar en producción
- `npm run dev` - Ejecutar en desarrollo con nodemon

### Frontend
- `npm run dev` - Servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run preview` - Vista previa de la build
- `npm run lint` - Ejecutar linter



## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request



## Soporte

Si tienes preguntas o necesitas ayuda, puedes contactarnos:

- **Email**: gilbertoglez1999@hotmail.com


**InmoElite** - Encuentra tu hogar ideal 
