import axios from "axios";

import { buildApiUrl } from "../config/api";
import { fetchAll } from './apiClient';

const baseUrl = buildApiUrl("abonos/");

const AbonoService = {

    async getAllAbonos(){
      return fetchAll(baseUrl);
    },

    async getAbonosByVenta(ventaId){
      const abonos = await fetchAll(baseUrl, { venta: ventaId });
      // Filtra también aquí por si el servidor aún no soporta ?venta=
      return abonos.filter(a => Number(a.venta) === Number(ventaId));
    },

    async crearAbono(abono){
      const response = await axios.post(baseUrl, abono);
      return response.data;

    },
    async editarAbono(id, abono){
      const response = await axios.put(`${baseUrl}${id}/`, abono)
      return response.data;
    },
    async eliminarAbono(id){
      const response = await axios.delete(`${baseUrl}${id}/`)
      return response.data;
    },
    async getAbono(id){
      const response = await axios.get(`${baseUrl}${id}/`)
      return response.data
    }
}

export default AbonoService;