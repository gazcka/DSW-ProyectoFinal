// Importa los datos iniciales que utiliza la aplicación
import { DATOS_INICIALES } from "./datosIniciales.js";

// Prefijo que se utiliza para identificar las claves de la aplicación
const PREFIJO = "graduacedi_";

// Función para leer información del almacenamiento local
export function leer(clave) {
    try {

        // Busca la información utilizando el prefijo y la clave
        const texto = localStorage.getItem(PREFIJO + clave);

        // Si no existe información guardada, utiliza los datos iniciales
        if (texto === null) {
            return DATOS_INICIALES[clave];
        }

        // Convierte el texto JSON nuevamente a un objeto de JavaScript
        return JSON.parse(texto);

    } catch {

        // Si ocurre un error, devuelve los datos iniciales
        return DATOS_INICIALES[clave];
    }
}

// Obtiene los usuarios registrados y agrega las cuentas fijas
export function leerUsuarios() {

    // Recupera los usuarios guardados
    const guardados = leer("usuarios");

    // Busca las cuentas fijas que todavía no aparecen en los usuarios guardados
    const fijos = DATOS_INICIALES.usuarios.filter(
        (fijo) => !guardados.some((usuario) => usuario.correo === fijo.correo)
    );

    // Combina las cuentas fijas con los usuarios registrados
    return [...fijos, ...guardados];
}

// Función para guardar información en el navegador
export function guardar(clave, valor) {
    try {

        // Convierte el valor a texto JSON y lo guarda
        localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));

        // Indica que se guardó correctamente
        return true;

    } catch {

        // Indica que ocurrió un error al guardar
        return false;
    }
}

// Genera un identificador utilizando la fecha y hora actual
export function nuevoId() {
    return Date.now();
}