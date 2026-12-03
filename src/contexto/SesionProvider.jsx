// Importa useState para guardar el estado de la sesión
import { useState } from "react";

// Importa el contexto donde se comparte la sesión
import { SesionContexto } from "./SesionContexto.js";

// Importa funciones para leer y guardar información
import { leer, leerUsuarios, guardar } from "../datos/almacenamiento.js";

// Componente que administra el inicio y cierre de sesión
function SesionProvider({ children }) {

    // Recupera la sesión guardada anteriormente en el navegador
    const [sesion, setSesion] = useState(() => leer("sesion"));

    // Función para comprobar los datos de inicio de sesión
    function iniciarSesion(correo, password) {

        // Obtiene todos los usuarios registrados
        const usuarios = leerUsuarios();

        // Busca un usuario que coincida con el correo y la contraseña
        const usuario = usuarios.find(
            (u) => u.correo === correo.trim().toLowerCase() && u.password === password
        );

        // Si no encuentra al usuario, devuelve false
        if (!usuario) {
            return false;
        }

        // Guarda los datos necesarios para mantener la sesión
        // No incluye la contraseña por seguridad
        const datosSesion = {
            nombre: usuario.nombre,
            correo: usuario.correo,
            grupo: usuario.grupo,
            rol: usuario.rol
        };

        // Guarda la sesión en el almacenamiento del navegador
        guardar("sesion", datosSesion);

        // Actualiza el estado de la sesión
        setSesion(datosSesion);

        // Indica que el inicio de sesión fue exitoso
        return true;
    }

    // Función para cerrar la sesión del usuario
    function cerrarSesion() {

        // Elimina la sesión guardada
        guardar("sesion", null);

        // Actualiza el estado para indicar que nadie está conectado
        setSesion(null);
    }

    // Comparte la sesión y las funciones con los componentes hijos
    return (
        <SesionContexto.Provider value={{ sesion, iniciarSesion, cerrarSesion }}>
            {children}
        </SesionContexto.Provider>
    );
}

// Exporta el proveedor para utilizarlo en la aplicación
export default SesionProvider;