import React from 'react';
import { Heart, Bed, Bath, Square, MapPin } from 'lucide-react';
import { PropertyCardButton } from './ui/PropertyCardButton';
import { PropertyFeature } from './ui/PropertyFeature';
import { useInView } from '../hooks/useInView';

interface PropertyCardProps {
  image: string;
  title: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  area: number;
  delay?: number;
}

export default function PropertyCard({ 
  image, 
  title, 
  price, 
  location, 
  beds, 
  baths, 
  area,
  delay = 0
}: PropertyCardProps) {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <div 
      ref={ref}
      className={`bg-white rounded-xl shadow-md overflow-hidden hover-lift opacity-0 ${
        inView ? 'animate-scaleIn' : ''
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative group">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <PropertyCardButton />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="text-blue-600 text-xl font-bold mb-2 animate-float">
          {price}
        </p>
        <p className="text-gray-600 mb-4 flex items-center hover-scale">
          <MapPin className="w-4 h-4 mr-1" />
          {location}
        </p>
        
        <div className="flex justify-between text-gray-600">
          <PropertyFeature icon={<Bed className="w-4 h-4 mr-1" />} value={`${beds} hab`} />
          <PropertyFeature icon={<Bath className="w-4 h-4 mr-1" />} value={`${baths} baños`} />
          <PropertyFeature icon={<Square className="w-4 h-4 mr-1" />} value={`${area} m²`} />
        </div>
      </div>
    </div>
  );
}