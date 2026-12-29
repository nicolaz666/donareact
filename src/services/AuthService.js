import axios from 'axios';

import { buildApiUrl } from '../config/api';

const API_URL = buildApiUrl('auth/');

// Instancia sin los interceptores globales: un 401 al iniciar sesión o al
// renovar el token no debe disparar otra renovación.
const authHttp = axios.create();

let renovacionEnCurso = null;

const guardarSesion = (sesion) => localStorage.setItem('user', JSON.stringify(sesion));

const AuthService = {
  async login(username, password) {
    const { data } = await authHttp.post(`${API_URL}login/`, { username, password });

    if (!data.access) throw new Error('Respuesta del servidor inválida');

    guardarSesion({ access: data.access, refresh: data.refresh, user: data.user });
    return data;
  },

  /**
   * Pide un nuevo token de acceso. Si varias peticiones fallan a la vez,
   * todas esperan la misma renovación.
   */
  refreshToken() {
    renovacionEnCurso ??= this._renovar().finally(() => { renovacionEnCurso = null; });
    return renovacionEnCurso;
  },

  async _renovar() {
    const refresh = this.getCurrentUser()?.refresh;
    if (!refresh) throw new SesionExpiradaError();

    let access;
    try {
      const { data } = await authHttp.post(`${API_URL}token/refresh/`, { refresh });
      access = data.access;
    } catch (error) {
      // Solo un rechazo del servidor cierra la sesión; un fallo de red, no.
      if ([400, 401, 422].includes(error.response?.status)) throw new SesionExpiradaError();
      throw error;
    }
    if (!access) throw new SesionExpiradaError();

    // La sesión pudo cerrarse o cambiar mientras se renovaba.
    const actual = this.getCurrentUser();
    if (actual?.refresh !== refresh) throw new SesionExpiradaError();

    guardarSesion({ ...actual, access });
    return access;
  },

  logout() {
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;

    try {
      return JSON.parse(userStr);
    } catch {
      localStorage.removeItem('user');
      return null;
    }
  },

  isAuthenticated() {
    return !!this.getAccessToken();
  },

  getAccessToken() {
    return this.getCurrentUser()?.access || null;
  }
};

export class SesionExpiradaError extends Error {
  constructor() {
    super('La sesión expiró');
    this.name = 'SesionExpiradaError';
  }
}

export default AuthService;
