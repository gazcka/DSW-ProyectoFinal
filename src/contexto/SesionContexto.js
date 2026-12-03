// Importa las funciones necesarias para crear y utilizar un contexto
import { createContext, useContext } from "react";

// Crea un contexto para compartir la sesión entre diferentes componentes
// Su valor inicial es null porque no hay ningún usuario conectado
export const SesionContexto = createContext(null);

// Función personalizada para acceder a los datos de la sesión
export function useSesion() {

    // Recupera la información almacenada en SesionContexto
    return useContext(SesionContexto);
}