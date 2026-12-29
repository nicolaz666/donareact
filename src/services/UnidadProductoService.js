import axios from 'axios';

import { buildApiUrl } from '../config/api';
import { fetchAll } from './apiClient';

const baseUrl = buildApiUrl('unidadproductos/');

const UnidadProductoService = {
  async getAllUnidadProductos() {
    return fetchAll(baseUrl);
  },

  /** filtros: { producto, estado } */
  async getUnidades(filtros) {
    const unidades = await fetchAll(baseUrl, filtros);
    // Filtra también aquí por si el servidor aún no soporta los filtros
    return unidades.filter(u =>
      (!filtros.producto || Number(u.producto?.id ?? u.producto) === Number(filtros.producto)) &&
      (!filtros.estado || u.estado === filtros.estado)
    );
  },

  async crearUnidadProducto(unidad) {
    const response = await axios.post(baseUrl, unidad);
    return response.data;
  },

  async actualizarUnidadProducto(id, unidad) {
    const response = await axios.put(`${baseUrl}${id}/`, unidad);
    return response.data;
  },

  async eliminarUnidadProducto(id) {
    const response = await axios.delete(`${baseUrl}${id}/`);
    return response.data;
  },

  async getUnidadProductoById(id) {
    const response = await axios.get(`${baseUrl}${id}/`);
    return response.data;
  },

  async actualizarEstado(id, nuevoEstado) {
  try {
    
    const response = await axios.patch(`${baseUrl}${id}/`, {
      estado: nuevoEstado
    });
    
    return response.data;
  } catch (error) {
    console.error('❌ Error en actualizarEstado:', error.response?.data || error.message);
    
    // Si PATCH falla, intentar con PUT
    if (error.response?.status === 405) {
      const unidadActual = await this.getUnidadProductoById(id);
      const unidadActualizada = {
        ...unidadActual,
        estado: nuevoEstado
      };
      const responsePut = await axios.put(`${baseUrl}${id}/`, unidadActualizada);
      return responsePut.data;
    }
    
    throw error;
  }
}
};

export default UnidadProductoService;