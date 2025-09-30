import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Datos de ejemplo para propiedades
const propiedades = [
  {
    id: 1,
    titulo: "Casa Moderna en Zona Norte",
    descripcion: "Hermosa casa de 3 dormitorios con jardín privado",
    precio: 250000,
    ubicacion: "Zona Norte, Buenos Aires",
    tipo: "Casa",
    habitaciones: 3,
    banos: 2,
    superficie: 120,
    imagen: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500"
  },
  {
    id: 2,
    titulo: "Departamento en Palermo",
    descripcion: "Moderno departamento de 2 ambientes con balcón",
    precio: 180000,
    ubicacion: "Palermo, Buenos Aires",
    tipo: "Departamento",
    habitaciones: 2,
    banos: 1,
    superficie: 80,
    imagen: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500"
  },
  {
    id: 3,
    titulo: "Casa con Piscina",
    descripcion: "Espectacular casa de 4 dormitorios con piscina y jardín",
    precio: 350000,
    ubicacion: "Nordelta, Buenos Aires",
    tipo: "Casa",
    habitaciones: 4,
    banos: 3,
    superficie: 200,
    imagen: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500"
  }
];

// Rutas
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de InmoElite funcionando correctamente',
    version: '1.0.0',
    endpoints: {
      propiedades: '/api/propiedades',
      propiedadesPorId: '/api/propiedades/:id',
      buscar: '/api/propiedades/buscar?q=termino'
    }
  });
});

// Obtener todas las propiedades
app.get('/api/propiedades', (req, res) => {
  try {
    res.json({
      success: true,
      data: propiedades,
      total: propiedades.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener las propiedades',
      error: error.message
    });
  }
});

// Obtener propiedad por ID
app.get('/api/propiedades/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const propiedad = propiedades.find(p => p.id === id);
    
    if (!propiedad) {
      return res.status(404).json({
        success: false,
        mensaje: 'Propiedad no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: propiedad
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener la propiedad',
      error: error.message
    });
  }
});

// Buscar propiedades
app.get('/api/propiedades/buscar', (req, res) => {
  try {
    const { q, tipo, precioMin, precioMax } = req.query;
    let resultados = [...propiedades];
    
    // Filtrar por término de búsqueda
    if (q) {
      const termino = q.toLowerCase();
      resultados = resultados.filter(p => 
        p.titulo.toLowerCase().includes(termino) ||
        p.descripcion.toLowerCase().includes(termino) ||
        p.ubicacion.toLowerCase().includes(termino)
      );
    }
    
    // Filtrar por tipo
    if (tipo) {
      resultados = resultados.filter(p => p.tipo.toLowerCase() === tipo.toLowerCase());
    }
    
    // Filtrar por rango de precio
    if (precioMin) {
      resultados = resultados.filter(p => p.precio >= parseInt(precioMin));
    }
    
    if (precioMax) {
      resultados = resultados.filter(p => p.precio <= parseInt(precioMax));
    }
    
    res.json({
      success: true,
      data: resultados,
      total: resultados.length,
      filtros: { q, tipo, precioMin, precioMax }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      mensaje: 'Error al buscar propiedades',
      error: error.message
    });
  }
});

// Middleware para manejar rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    mensaje: 'Ruta no encontrada'
  });
});

// Middleware para manejo de errores
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({
    success: false,
    mensaje: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Error interno'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor InmoElite ejecutándose en puerto ${PORT}`);
  console.log(`📱 API disponible en: http://localhost:${PORT}`);
  console.log(`🔍 Documentación: http://localhost:${PORT}/`);
});

export default app;
