import React from 'react';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import FeaturedProperties from '../components/FeaturedProperties';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-blue-600 to-blue-800">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80")',
            opacity: '0.3'
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Encuentra tu hogar ideal
          </h1>
          <p className="text-xl text-white/90 mb-12 max-w-2xl">
            Descubre las mejores propiedades en las ubicaciones más exclusivas
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <div className="relative z-10 px-4">
        <SearchBar />
      </div>

      {/* Featured Properties */}
      <FeaturedProperties />
    </div>
  );
};

export default Home;
