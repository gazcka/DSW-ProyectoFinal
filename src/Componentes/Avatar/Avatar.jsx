import { iniciales } from "../../datos/formatos.js"; // Importa la función que obtiene las iniciales del nombre
import "./Avatar.css"; // Importa los estilos del avatar

// Lista de colores disponibles para los círculos
const COLORES = ["#7755d1", "#b4236c", "#0f766e", "#c2410c", "#1d64c8", "#5b6470"];

// Componente que muestra las iniciales de una persona dentro de un círculo
// El color depende del correo electrónico para que siempre sea el mismo
function Avatar({ nombre, correo = "", chico = false }) {
    let suma = 0; // Variable que almacena la suma de los caracteres del correo

    // Recorre cada letra del correo electrónico
    for (let i = 0; i < correo.length; i++) {
        suma = suma + correo.charCodeAt(i); // Obtiene el código de cada carácter y lo suma
    }

    const color = COLORES[suma % COLORES.length]; // Selecciona un color de la lista

    return (
        <span
            className={chico ? "avatar chico" : "avatar"} // Aplica el tamaño normal o pequeño
            style={{ backgroundColor: color }} // Asigna el color de fondo
            aria-hidden="true" // Indica que el elemento es decorativo
        >
            {iniciales(nombre)} {/* Muestra las iniciales de la persona */}
        </span>
    );
}

export default Avatar; // Permite utilizar este componente en otros archivos