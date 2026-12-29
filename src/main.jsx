import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { PrimeReactProvider } from "primereact/api";
import 'primeicons/primeicons.css';
import Tailwind from 'primereact/passthrough/tailwind';
import './index.css'

// Tras un despliegue, una pestaña abierta puede pedir archivos que ya no
// existen: se recarga una vez para obtener la versión nueva.
window.addEventListener('vite:preloadError', (event) => {
  const ultima = Number(sessionStorage.getItem('recargaPorVersion') || 0);
  if (Date.now() - ultima < 60_000) return;
  event.preventDefault();
  sessionStorage.setItem('recargaPorVersion', String(Date.now()));
  window.location.reload();
});

createRoot(document.getElementById('root')).render(
  <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
   <StrictMode>
      <App />
    </StrictMode>
  </PrimeReactProvider>,
  )
