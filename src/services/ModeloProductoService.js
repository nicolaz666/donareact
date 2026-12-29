import axios from 'axios';
import { buildApiUrl } from '../config/api';
import { fetchAll } from './apiClient';

const baseUrl = buildApiUrl('modelos-producto/');

const ModeloProductoService = {
  async getAllModelos() {
    return fetchAll(baseUrl);
  },
  async crearModelo(nombre) {
    const response = await axios.post(baseUrl, { nombre });
    return response.data;
  },
};

export default ModeloProductoService;
