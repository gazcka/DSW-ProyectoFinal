import { useState } from "react"; // Importa useState para controlar la imagen
import "./espacioInformacion.css"; // Importa los estilos

// Componente que crea una tarjeta para publicar avisos
function EspacioInformacion({ titulo, subtitulo, contenido, imagen, children }) {

    // Guarda si la imagen presentó algún error al cargar
    const [imagenRota, setImagenRota] = useState(false);

    return (
        <article className="espacioInformacion">

            {/* Muestra la imagen si existe y no ha presentado errores */}
            {imagen && !imagenRota && (
                <img
                    src={imagen}
                    alt=""
                    onError={() => setImagenRota(true)} // Oculta la imagen si no carga
                />
            )}

            <div className="textoInformacion">
                <h3>{titulo}</h3> {/* Título del aviso */}
                <h4>{subtitulo}</h4> {/* Subtítulo o fechas */}
                <p>{contenido}</p> {/* Descripción del aviso */}

                {/* Muestra botones adicionales si se proporcionan */}
                {children && <div className="accionesInformacion">{children}</div>}
            </div>
        </article>
    );
}

export default EspacioInformacion; // Exporta el componente
