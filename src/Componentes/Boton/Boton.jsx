import { useState } from "react"; // Importa el estado de React
import "./Boton.css"; // Importa los estilos del botón

// Componente de botón reutilizable con diferentes estilos y funciones
function Boton({
    children,
    funcion,
    tipo = "primario",
    type = "button",
    deshabilitado = false,
    conModal = false,
    titulo = "¡Listo!",
    mensaje = "La acción se realizó correctamente.",
    textoModal = "Aceptar"
}) {
    // Controla si el modal de confirmación está visible
    const [mostrarModal, setMostrarModal] = useState(false);

    // Función que se ejecuta cuando el usuario presiona el botón
    function presionar() {
        let resultado = true;

        // Ejecuta la función recibida si existe
        if (funcion) {
            resultado = funcion();
        }

        // Muestra el modal si está activado y la acción no falló
        if (conModal && resultado !== false) {
            setMostrarModal(true);
        }
    }

    return (
        <>
            {/* Botón principal con sus propiedades */}
            <button
                type={type}
                className={"boton " + tipo}
                onClick={presionar}
                disabled={deshabilitado}
            >
                {children}
            </button>

            {/* Muestra la ventana de confirmación solamente cuando está activa */}
            {mostrarModal && (
                <div className="modalBoton" role="dialog" aria-modal="true">
                    <div className="contenidoModalBoton">

                        {/* Icono de confirmación */}
                        <div className="iconoModalBoton">✓</div>

                        <h2>{titulo}</h2>
                        <p>{mensaje}</p>

                        {/* Botón que cierra el modal */}
                        <button
                            type="button"
                            className="boton primario"
                            onClick={() => setMostrarModal(false)}
                            autoFocus
                        >
                            {textoModal}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

export default Boton; // Exporta el componente