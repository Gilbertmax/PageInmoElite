import React from 'react';
import { MapPin, DollarSign, Home } from 'lucide-react';

interface SearchFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

function Location({ value, onChange }: SearchFieldProps) {
  return (
    <div className="relative">
      <MapPin className="absolute left-3 top-3 text-gray-400" />
      <input
        type="text"
        placeholder="Ubicación"
        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

function Price({ value, onChange }: SearchFieldProps) {
  return (
    <div className="relative">
      <DollarSign className="absolute left-3 top-3 text-gray-400" />
      <select
        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        value={value}
        onChange={onChange}
      >
        <option value="">Precio</option>
        <option value="0-2000000">$0 - $2,000,000</option>
        <option value="2000000-4000000">$2,000,000 - $4,000,000</option>
        <option value="4000000-6000000">$4,000,000 - $6,000,000</option>
        <option value="6000000+">$6,000,000+</option>
      </select>
    </div>
  );
}

function Rooms({ value, onChange }: SearchFieldProps) {
  return (
    <div className="relative">
      <Home className="absolute left-3 top-3 text-gray-400" />
      <select
        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        value={value}
        onChange={onChange}
      >
        <option value="">Habitaciones</option>
        <option value="1">1 Habitación</option>
        <option value="2">2 Habitaciones</option>
        <option value="3">3 Habitaciones</option>
        <option value="4+">4+ Habitaciones</option>
      </select>
    </div>
  );
}

export const SearchField = {
  Location,
  Price,
  Rooms,
};