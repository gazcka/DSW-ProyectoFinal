import { Link, Navigate, useLocation } from "react-router-dom"; // Importa herramientas para controlar las rutas
import { Lock } from "lucide-react"; // Importa el icono de candado
import { useSesion } from "../../contexto/SesionContexto.js"; // Importa el contexto de sesión

// Componente que protege páginas que requieren iniciar sesión
// También permite restringir páginas exclusivamente para administradores
function RutaProtegida({ children, soloAdmin = false }) {

    const { sesion } = useSesion(); // Obtiene la información de la sesión
    const ubicacion = useLocation(); // Obtiene la ruta en la que se encuentra el usuario

    // Si no hay una sesión activa, redirige al inicio de sesión
    if (!sesion) {
        return (
            <Navigate
                to="/iniciosesion"
                state={{ desde: ubicacion.pathname }} // Guarda la página que quería visitar
                replace
            />
        );
    }

    // Comprueba si la página es exclusiva para administradores
    if (soloAdmin && sesion.rol !== "admin") {
        return (
            <main className="pagina pagina-angosta">
                <div className="mensaje-estado error">
                    <Lock size={20} />
                    <p>
                        Esta página es solo para el comité organizador.{" "}
                        <Link to="/">Volver al inicio</Link>
                    </p>
                </div>
            </main>
        );
    }

    // Si cumple los requisitos, permite mostrar la página solicitada
    return children;
}

export default RutaProtegida; // Exporta el componente