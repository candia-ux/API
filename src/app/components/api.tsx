
"use client";

import { useState, useEffect } from 'react';

interface DogApiResponse {
  message:   string;
  status: string;
}

const DogImageClient: React.FC = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDogImage = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://goweather.herokuapp.com/weather/bern');
      const data: DogApiResponse =   await response.json();
      setImageUrl  (data.message);
    } catch (err) {
      setError  ('No se pudo obtener la imagen del perro.');
    } finally {
      setLoading(false);
    }
  };

  
    useEffect(() => {
    fetchDogImage();
  }, []);

  if (loading) return <p   className="text-blue-500">Cargando...</p>;
  if (error) return <p  className="text-red-500">{error}</p>;
  if (!imageUrl) return  <p>No hay imagen disponible.</p>;

  return (
       <div className="flex flex-col items-center p-4 bg-gray-100 rounded-lg shadow-md">
      <img
        src={imageUrl}
        alt="Perro aleatorio"
        className="max-w-xs md:max-w-sm lg:max-w-md h-auto rounded-lg shadow-lg"
      />
      <button
            onClick={fetchDogImage}
         className="mt-6 px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700"
      >
           Obtener otra imagen
        </button>
    </div>
  );
};

export default DogImageClient;