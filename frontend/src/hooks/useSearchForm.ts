import { useState, FormEvent } from 'react';

export function useSearchForm() {
  const [location, setLocation] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [rooms, setRooms] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocation(e.target.value);
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPriceRange(e.target.value);
  };

  const handleRoomsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRooms(e.target.value);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simular búsqueda
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Búsqueda realizada:', { location, priceRange, rooms });
    } catch (error) {
      console.error('Error en la búsqueda:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    location,
    priceRange,
    rooms,
    isLoading,
    handleLocationChange,
    handlePriceChange,
    handleRoomsChange,
    handleSubmit,
  };
}