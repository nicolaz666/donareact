import axios from 'axios';

import { buildApiUrl } from '../config/api';
import { fetchAll } from './apiClient';

const baseUrl = buildApiUrl('detalles-ventas/');

const detalleVentasService = {
  async getAllDetalleVentas() {
    try {
      return await fetchAll(baseUrl);
    } catch (error) {
      console.error('Error al obtener ventas:', error);
      throw error;
    }
  },

  async getDetallesByVenta(ventaId) {
    const detalles = await fetchAll(baseUrl, { venta: ventaId });
    // Filtra también aquí por si el servidor aún no soporta ?venta=
    return detalles.filter(d => Number(d.venta) === Number(ventaId));
  },

  async crearDetalleVenta(venta) {
    try {
      const response = await axios.post(baseUrl, venta);
      return response.data;
    } catch (error) {
      console.error('Error al crear venta:', error);
      throw error;
    }
  },

  async actualizarDetalleVenta(id, venta) {
    try {
      // Usar PUT para actualización completa
      const response = await axios.put(`${baseUrl}${id}/`, venta, {
        headers: {
          'Content-Type': 'application/json',
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error al actualizar venta:', error);
      throw error;
    }
  },

  // Nuevo método para actualización parcial (solo campos específicos)
  async actualizarEstadoDetalleVenta(id, estado, fechaEntrega = null) {
    try {
      const data = {
        estado: estado,
        ...(fechaEntrega && { fecha_entrega_real: fechaEntrega })
      };

      // Usar PATCH para actualización parcial
      const response = await axios.patch(`${baseUrl}${id}/`, data, {
        headers: {
          'Content-Type': 'application/json',
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error al actualizar estado de venta:', error);
      throw error;
    }
  },

  async eliminarDetalleVenta(id) {
    try {
      const response = await axios.delete(`${baseUrl}${id}/`);
      return response.data;
    } catch (error) {
      console.error('Error al eliminar venta:', error);
      throw error;
    }
  },

  async getDetallleVentaById(id) {
    try {
      const response = await axios.get(`${baseUrl}${id}/`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener venta por ID:', error);
      throw error;
    }
  },
};

export default detalleVentasService;