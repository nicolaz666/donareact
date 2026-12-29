import axios from 'axios';

import { buildApiUrl } from '../config/api';
import { fetchAll } from './apiClient';

const API_URL = buildApiUrl('grupo-imagenes/');

const GrupoImagenesService = {
  
  getImagenesByProducto: async (productoId) => {
    return fetchAll(API_URL, { producto_id: productoId });
  },

  subirImagen: async (productoId, imagen, esPrincipal = false, descripcion = '') => {
    const formData = new FormData();
    formData.append('producto', productoId);
    formData.append('imagen', imagen);
    formData.append('es_principal', esPrincipal);
    formData.append('descripcion', descripcion);

    const response = await axios.post(API_URL, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  marcarPrincipal: async (imagenId) => {
    const response = await axios.patch(`${API_URL}${imagenId}/marcar_principal/`);
    return response.data;
  },

  eliminarImagen: async (imagenId) => {
    const response = await axios.delete(`${API_URL}${imagenId}/`);
    return response.data;
  },
};

export default GrupoImagenesService;