import axios from 'axios';
import { buildApiUrl } from '../config/api';
import { fetchAll } from './apiClient';

const baseUrl = buildApiUrl('tipos-producto/');

const TipoProductoService = {
  async getAllTipos() {
    return fetchAll(baseUrl);
  },
  async crearTipo(nombre) {
    const response = await axios.post(baseUrl, { nombre });
    return response.data;
  },
};

export default TipoProductoService;
