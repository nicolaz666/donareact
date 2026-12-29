import axios from 'axios';

const PAGE_SIZE = 100;      // máximo que acepta el backend
const PAGINAS_EN_PARALELO = 4;
const CACHE_MS = 30_000;

// url -> { promise, expira }. Guarda promesas para compartir también las
// peticiones que aún están en curso.
const cache = new Map();

const pedirPagina = async (url, params, page) => {
  const { data } = await axios.get(url, { params: { ...params, page, page_size: PAGE_SIZE } });
  return data;
};

async function descargarTodo(url, params) {
  const primera = await pedirPagina(url, params, 1);
  if (!Array.isArray(primera?.results)) return primera?.data ?? primera ?? [];
  if (!primera.next || primera.results.length === 0) return primera.results;

  // El tamaño real de página lo decide el servidor: puede ignorar page_size.
  const totalPaginas = Math.ceil(primera.count / primera.results.length);
  const registros = [...primera.results];

  for (let desde = 2; desde <= totalPaginas; desde += PAGINAS_EN_PARALELO) {
    const cantidad = Math.min(PAGINAS_EN_PARALELO, totalPaginas - desde + 1);
    const paginas = await Promise.all(
      Array.from({ length: cantidad }, (_, i) => pedirPagina(url, params, desde + i))
    );
    paginas.forEach(p => registros.push(...p.results));
  }

  // Si alguien crea un registro durante la descarga, las páginas se desplazan
  // y un mismo registro puede llegar dos veces.
  return [...new Map(registros.map(r => [r.id, r])).values()];
}

/**
 * Descarga todas las páginas de un listado.
 * El resultado se comparte entre pantallas: no se debe modificar.
 */
export function fetchAll(url, params = {}) {
  const clave = `${url}?${new URLSearchParams(params)}`;
  const guardado = cache.get(clave);
  if (guardado && guardado.expira > Date.now()) return guardado.promise;

  const entrada = { promise: descargarTodo(url, params), expira: Date.now() + CACHE_MS };
  cache.set(clave, entrada);
  entrada.promise.catch(() => {
    if (cache.get(clave) === entrada) cache.delete(clave);
  });
  return entrada.promise;
}

/** Se llama tras cada escritura (ver axiosConfig). */
export const limpiarCache = () => cache.clear();
