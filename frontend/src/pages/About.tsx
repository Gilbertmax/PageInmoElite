import React from 'react';
import Header from '../components/Header';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Acerca de InmoElite</h1>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 mb-6">
              InmoElite es una plataforma innovadora diseñada para revolucionar la forma en que 
              las personas buscan y encuentran propiedades inmobiliarias. Nuestra misión es 
              conectar a compradores, vendedores e inversores con las mejores oportunidades 
              del mercado inmobiliario.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Nuestra Visión</h2>
            <p className="text-gray-700 mb-6">
              Ser la plataforma líder en el mercado inmobiliario, ofreciendo herramientas 
              avanzadas de búsqueda, análisis de mercado y servicios personalizados que 
              faciliten cada transacción inmobiliaria.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Características Principales</h2>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>Búsqueda avanzada con filtros personalizables</li>
              <li>Base de datos actualizada con propiedades premium</li>
              <li>Interfaz intuitiva y fácil de usar</li>
              <li>Información detallada de cada propiedad</li>
              <li>Análisis de mercado en tiempo real</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Nuestro Equipo</h2>
            <p className="text-gray-700 mb-6">
              Contamos con un equipo de profesionales altamente capacitados en tecnología, 
              marketing inmobiliario y atención al cliente, comprometidos con brindar la 
              mejor experiencia a nuestros usuarios.
            </p>
            
            <div className="bg-blue-50 rounded-lg p-6 mt-8">
              <h3 className="text-xl font-semibold text-blue-900 mb-3">¿Por qué elegir InmoElite?</h3>
              <p className="text-blue-800">
                Porque entendemos que encontrar la propiedad perfecta no es solo una transacción, 
                es el inicio de una nueva etapa en tu vida. Por eso, nos esforzamos por ofrecer 
                herramientas y servicios que hagan este proceso más fácil, rápido y satisfactorio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
