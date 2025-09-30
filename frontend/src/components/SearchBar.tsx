import React from 'react';
import { Search } from 'lucide-react';
import { SearchField } from './ui/SearchField';
import { useSearchForm } from '../hooks/useSearchForm';

export default function SearchBar() {
  const { 
    location, 
    priceRange, 
    rooms, 
    handleLocationChange, 
    handlePriceChange, 
    handleRoomsChange,
    handleSubmit 
  } = useSearchForm();

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 transform -translate-y-1/2 animate-fadeIn">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <SearchField.Location value={location} onChange={handleLocationChange} />
        <SearchField.Price value={priceRange} onChange={handlePriceChange} />
        <SearchField.Rooms value={rooms} onChange={handleRoomsChange} />
        
        <button 
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-all duration-300 
                   hover:shadow-lg hover:-translate-y-0.5 focus-ring flex items-center justify-center gap-2"
        >
          <Search className="w-5 h-5" />
          <span>Buscar</span>
        </button>
      </form>
    </div>
  );
}