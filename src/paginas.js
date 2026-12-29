import { lazy } from 'react';

// Cada pantalla se descarga por separado; así el arranque no carga,
// por ejemplo, los gráficos del dashboard al abrir el login.
const cargadores = {
  Home: () => import('./pages/Home'),
  Clientes: () => import('./pages/Clientes'),
  Categorias: () => import('./pages/Categorias/Categorias'),
  MostrarVentas: () => import('./pages/MostrarVentas'),
  Producto: () => import('./pages/Productos/Producto'),
  Banner: () => import('./pages/Banner/Banner'),
  Blog: () => import('./pages/Blog/Blog'),
};

export const Home = lazy(cargadores.Home);
export const Clientes = lazy(cargadores.Clientes);
export const Categorias = lazy(cargadores.Categorias);
export const MostrarVentas = lazy(cargadores.MostrarVentas);
export const Producto = lazy(cargadores.Producto);
export const Banner = lazy(cargadores.Banner);
export const Blog = lazy(cargadores.Blog);

/** Descarga el resto de pantallas en segundo plano para que navegar sea inmediato. */
export const precargarPaginas = () =>
  Promise.allSettled(Object.values(cargadores).map(cargar => cargar()));
