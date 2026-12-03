
// Importa Link para crear enlaces entre las páginas
import { Link } from "react-router-dom";

// Página que aparece cuando el usuario entra a una dirección que no existe
function NoEncontrada() {
    return (
        // Contenedor principal de la página de error
        <main className="pagina pagina-angosta">

            {/* Título que informa que la página no existe */}
            <h1>Página no encontrada</h1>

            {/* Explica que la dirección ingresada no es válida */}
            <p className="texto-suave" style={{ margin: "8px 0 20px" }}>
                La dirección que escribiste no existe en GraduaCedi.
            </p>

            {/* Enlace para regresar a la página principal */}
            <Link to="/" className="boton primario">Volver al inicio</Link>
        </main>
    );
}

// Exporta el componente para utilizarlo en la aplicación
export default NoEncontrada;
