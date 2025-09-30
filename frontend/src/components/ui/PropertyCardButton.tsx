import React from 'react';
import { Heart } from 'lucide-react';

export function PropertyCardButton() {
  return (
    <button 
      className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
      aria-label="Añadir a favoritos"
    >
      <Heart className="w-5 h-5 text-gray-600" />
    </button>
  );
}