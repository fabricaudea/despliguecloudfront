const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://desplieguecloudback.onrender.com';

interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean>;
}

export async function apiCall<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { params, ...fetchOptions } = options;

  let url = `${BASE_URL}${endpoint}`;

  // Agregar parámetros de query
  if (params) {
    const queryString = new URLSearchParams(
      Object.entries(params).map(([key, value]) => [key, String(value)])
    ).toString();
    if (queryString) {
      url += `?${queryString}`;
    }
  }

  // Headers por defecto
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...fetchOptions.headers,
  };

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`API Error: ${response.status} - ${error}`);
    }

    // Manejar respuestas vacías
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return {} as T;
    }

    const data = await response.json();
    return data as T;
  } catch (error) {
    console.error(`API call failed: ${endpoint}`, error);
    throw error;
  }
}

export function subscribeToVehicleUpdates(callback: (vehicle: any) => void): () => void {
  const eventSource = new EventSource(`${BASE_URL}/api/stream/vehicles`);

  eventSource.onmessage = (event) => {
    try {
      const vehicle = JSON.parse(event.data);
      callback(vehicle);
    } catch (error) {
      console.error('Error parsing SSE message:', error);
    }
  };

  eventSource.onerror = (error) => {
    console.error('SSE connection error:', error);
    eventSource.close();
  };

  // Retornar función para cerrar la conexión
  return () => {
    eventSource.close();
  };
}
