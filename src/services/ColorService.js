import axios from 'axios';
import { buildApiUrl } from '../config/api';
import { fetchAll } from './apiClient';

const baseUrl = buildApiUrl('colores/');

const ColorService = {
  async getAllColores() {
    return fetchAll(baseUrl);
  },
  async crearColor(nombre) {
    const response = await axios.post(baseUrl, { nombre });
    return response.data;
  },
};

export default ColorService;
