import { Link, NavLink, useNavigate } from "react-router-dom"; // Importa herramientas de navegación
import {
    GraduationCap,
    House,
    LogOut,
    MapPin,
    Megaphone,
    MessageCircle,
    Ticket,
    UserRound,
    Vote
} from "lucide-react"; // Importa los iconos utilizados en el menú

import Avatar from "../Avatar/Avatar.jsx"; // Importa el componente de avatar
import { useSesion } from "../../contexto/SesionContexto.js"; // Importa el contexto de sesión
import "./Header.css"; // Importa los estilos del encabezado

// Lista de las secciones que aparecen en el menú de navegación
const SECCIONES = [
    { ruta: "/", texto: "Inicio", corto: "Inicio", icono: House },
    { ruta: "/informacion", texto: "Información", corto: "Info", icono: Megaphone },
    { ruta: "/lugares", texto: "Lugares", corto: "Lugares", icono: MapPin },
    { ruta: "/encuesta", texto: "Encuestas", corto: "Votar", icono: Vote },
    { ruta: "/chat", texto: "Chat", corto: "Chat", icono: MessageCircle },
    { ruta: "/boletos", texto: "Boletos", corto: "Boletos", icono: Ticket }
];

// Componente que muestra el encabezado y el menú de navegación
function Header() {
    const { sesion, cerrarSesion } = useSesion(); // Obtiene los datos del usuario y la función para salir
    const navigate = useNavigate(); // Permite cambiar de página

    // Función para cerrar la sesión del usuario
    function salir() {

        // Pide confirmación antes de cerrar la sesión
        if (!window.confirm("¿Cerrar sesión?")) {
            return;
        }

        cerrarSesion(); // Ejecuta el cierre de sesión
        navigate("/"); // Regresa a la página principal
    }

    return (
        <header className="header">
            <div className="header-contenido">

                {/* Logotipo y nombre de la plataforma */}
                <Link to="/" className="header-logo">
                    <GraduationCap size={26} />
                    GraduaCedi
                </Link>

                {/* Menú con las diferentes secciones */}
                <nav className="header-nav" aria-label="Secciones">
                    {SECCIONES.map((seccion) => (
                        <NavLink
                            key={seccion.ruta}
                            to={seccion.ruta}
                            end={seccion.ruta === "/"}
                            aria-label={seccion.texto}
                        >
                            <seccion.icono size={24} />
                            <span className="nombre-largo">{seccion.texto}</span>
                            <span className="nombre-corto">{seccion.corto}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Si existe una sesión, muestra los datos del usuario */}
                {sesion ? (
                    <div className="header-usuario">
                        <span className="header-nombre">

                            {/* Muestra las iniciales y el nombre del usuario */}
                            <Avatar nombre={sesion.nombre} correo={sesion.correo} chico />

                            <span className="header-nombre-texto">{sesion.nombre}</span>

                            {/* Identifica a los usuarios que pertenecen al comité */}
                            {sesion.rol === "admin" && <span className="etiqueta oscura">Comité</span>}
                        </span>

                        {/* Botón para cerrar sesión */}
                        <button type="button" className="header-salir" onClick={salir} aria-label="Cerrar sesión">
                            <LogOut size={18} />
                            <span className="header-salir-texto">Cerrar sesión</span>
                        </button>
                    </div>
                ) : (

                    /* Si no existe una sesión, muestra las opciones de acceso */
                    <div className="header-usuario">
                        <Link to="/iniciosesion" className="header-entrar">
                            <UserRound size={22} />
                            Iniciar sesión
                        </Link>

                        <Link to="/registro" className="header-registro">
                            Regístrate
                        </Link>
                    </div>
                )}
            </div>
        </header>
    );
}

export default Header; // Exporta el componente