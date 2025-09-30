import React from 'react';
import PropertyCard from './PropertyCard';
import { useInView } from '../hooks';
import { FEATURED_PROPERTIES } from '../constants/properties';

export default function FeaturedProperties() {
  const { ref, inView } = useInView({ threshold: 0.1 });
  
  return (
    <section 
      ref={ref}
      className={`py-16 px-4 max-w-7xl mx-auto opacity-0 ${
        inView ? 'animate-fadeIn' : ''
      }`}
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        Propiedades Destacadas
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURED_PROPERTIES.map((property, index) => (
          <PropertyCard 
            key={index} 
            {...property} 
            delay={index * 200} 
          />
        ))}
      </div>
    </section>
  );
}