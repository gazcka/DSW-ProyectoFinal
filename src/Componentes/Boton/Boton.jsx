import { useState } from "react";
import "./Boton.css";

function Boton({
    children,
    funcion,
    tipo = "primario",
    titulo = "¡Listo!",
    mensaje = "La acción se realizó correctamente.",
    textoModal = "Aceptar"
}) {
    const [mostrarModal, setMostrarModal] = useState(false);

    function presionar() {
        if (funcion) {
            funcion();
        }
        setMostrarModal(true);
    }

    return (
        <>
            <button className={"boton " + tipo} onClick={presionar}>
                {children}
            </button>

            {mostrarModal && (
                <div className="modalBoton">
                    <div className="contenidoModalBoton">
                        <div className="iconoModalBoton">✓</div>
                        <h2>{titulo}</h2>
                        <p>{mensaje}</p>
                        <button
                            className="boton primario"
                            onClick={() => setMostrarModal(false)}
                        >
                            {textoModal}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

export default Boton;
