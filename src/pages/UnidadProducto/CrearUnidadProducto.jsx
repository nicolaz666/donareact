import { Button } from 'primereact/button';
import UnidadProductoService from "../../services/UnidadProductoService";

const CrearUnidadProducto = ({ producto, onSuccess }) => {
  const guardar = async () => {
  try {
    await UnidadProductoService.crearUnidadProducto({
      estado: "disponible",
      producto: producto.id,
    });

    onSuccess();

  } catch (error) {
    console.error("❌ Error creando unidad:", error.response?.data || error);
  }
};


  return <div>
    <p><strong>Producto:</strong> {producto.id}</p>

      <Button
        label="Guardar Unidad"
        severity="success"
        onClick={guardar}
      />
  </div>
};

export default CrearUnidadProducto;