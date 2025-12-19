// Detectar automáticamente si estamos en localhost o IP de red
function getApiUrl(): string {
  const hostname = window.location.hostname;

  // Si es localhost, usar localhost
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:8000/api';
  }

  // Si es una IP de red (ej: 192.168.x.x), usar esa IP para el backend
  return `http://${hostname}:8000/api`;
}

export const environment = {
  production: false,
  apiUrl: getApiUrl(), // Configuración dinámica
  appName: 'Bacan City',
  defaultLanguage: 'es'
};
