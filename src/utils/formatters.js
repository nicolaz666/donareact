// Crear un formateador Intl es costoso: se reutilizan entre celdas y renders.
const fechaLarga = new Intl.DateTimeFormat('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
const numero = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const precio = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 });

export const formatearFecha = (fechaISO) => {
  if (!fechaISO) return 'N/A';
  try {
    return fechaLarga.format(new Date(fechaISO));
  } catch {
    return 'Fecha inválida';
  }
};

export const formatearNumero = (num) => {
  if (num === null || num === undefined) return '0.00';
  return numero.format(num);
};

export const formatearPrecio = (price) => precio.format(price);
