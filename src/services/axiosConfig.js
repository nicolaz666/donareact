import axios from 'axios';
import AuthService, { SesionExpiradaError } from './AuthService';
import { limpiarCache } from './apiClient';

const esEscritura = (config) => !['get', 'head', 'options'].includes(config?.method?.toLowerCase() ?? 'get');

// Agrega el token a todas las peticiones
axios.interceptors.request.use((config) => {
  const token = AuthService.getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axios.interceptors.response.use(
  (response) => {
    if (esEscritura(response.config)) limpiarCache();
    return response;
  },
  async (error) => {
    const original = error.config;
    // Una escritura que falló pudo aplicarse igual en el servidor (p. ej. timeout)
    if (esEscritura(original)) limpiarCache();

    if (error.response?.status !== 401 || !original || original._retry) {
      return Promise.reject(error);
    }
    original._retry = true;

    try {
      // Si otra petición ya renovó el token, basta con repetir esta
      const usado = original.headers?.Authorization;
      const actual = AuthService.getAccessToken();
      if (!actual || usado === `Bearer ${actual}`) await AuthService.refreshToken();
    } catch (refreshError) {
      if (refreshError instanceof SesionExpiradaError) AuthService.logout();
      return Promise.reject(refreshError);
    }

    return axios(original);
  }
);

export default axios;
