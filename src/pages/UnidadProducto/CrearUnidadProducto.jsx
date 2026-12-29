import { useState } from 'react';
import { Button } from 'primereact/button';
import UnidadProductoService from "../../services/UnidadProductoService";

const CrearUnidadProducto = ({ producto, onSuccess }) => {
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  const guardar = async () => {
    setGuardando(true);
    setError('');
    try {
      await UnidadProductoService.crearUnidadProducto({
        estado: "disponible",
        producto: producto.id,
      });
      onSuccess();
    } catch (err) {
      console.error("Error creando unidad:", err.response?.data || err);
      setError('No se pudo guardar la unidad. Inténtalo de nuevo.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div>
      <p><strong>Producto:</strong> {producto.tipo} - {producto.modelo} (#{producto.id})</p>

      {error && <p role="alert" className="my-3 text-sm font-medium text-red-700">{error}</p>}

      <Button
        label={guardando ? "Guardando…" : "Guardar Unidad"}
        severity="success"
        onClick={guardar}
        disabled={guardando}
      />
    </div>
  );
};

export default CrearUnidadProducto;
