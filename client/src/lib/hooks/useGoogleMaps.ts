import { useEffect, useState } from 'react';

declare global {
  interface Window {
    google: any;
  }
}

// Variable global para rastrear si el script ya se está cargando
let googleMapsPromise: Promise<void> | null = null;

export function useGoogleMaps(apiKey: string) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Si Google Maps ya está cargado, no hacer nada
    if (window.google && window.google.maps) {
      setIsLoaded(true);
      return;
    }

    // Si el script ya se está cargando, esperar a que termine
    if (googleMapsPromise) {
      googleMapsPromise
        .then(() => setIsLoaded(true))
        .catch((err) => setError(err.message));
      return;
    }

    // Crear una promesa para cargar el script una sola vez
    googleMapsPromise = new Promise((resolve, reject) => {
      // Verificar si el script ya existe en el DOM
      const existingScript = document.querySelector(
        `script[src*="maps.googleapis.com"]`
      );
      
      if (existingScript) {
        // Si el script ya existe, esperar a que cargue
        const checkGoogle = setInterval(() => {
          if (window.google && window.google.maps) {
            clearInterval(checkGoogle);
            setIsLoaded(true);
            resolve();
          }
        }, 100);
        
        // Timeout de 10 segundos
        setTimeout(() => {
          clearInterval(checkGoogle);
          reject(new Error('Google Maps no cargó en tiempo'));
        }, 10000);
        return;
      }

      // Crear el script
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places,geometry`;
      script.async = true;
      script.defer = true;

      script.onload = () => {
        setIsLoaded(true);
        resolve();
      };

      script.onerror = () => {
        const errorMsg = 'Error al cargar Google Maps API';
        setError(errorMsg);
        reject(new Error(errorMsg));
      };

      document.head.appendChild(script);
    });

    googleMapsPromise
      .then(() => setIsLoaded(true))
      .catch((err) => {
        setError(err.message);
        // Reintentar después de 5 segundos
        setTimeout(() => {
          googleMapsPromise = null;
        }, 5000);
      });
  }, [apiKey]);

  return { isLoaded, error };
}
