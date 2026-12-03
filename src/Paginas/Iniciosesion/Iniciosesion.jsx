
// Importa useState para guardar y actualizar los datos del formulario
import { useState } from "react";

// Importa herramientas para navegar entre páginas
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";

// Importa los íconos que se utilizan en la pantalla
import { GraduationCap, Sparkles } from "lucide-react";

// Importa el contexto que controla el inicio de sesión
import { useSesion } from "../../contexto/SesionContexto.js";

// Importa los datos de la cuenta de demostración
import { CUENTA_DEMO } from "../../datos/datosIniciales.js";

// Importa los estilos de esta página
import "./Iniciosesion.css";

function Iniciosesion() {
    // Guarda el correo, la contraseña y los posibles mensajes de error
    const [correo, setCorreo] = useState("");
    const [pass, setPass] = useState("");
    const [error, setError] = useState("");

    // Obtiene la sesión actual y la función para iniciar sesión
    const { sesion, iniciarSesion } = useSesion();

    // Permite cambiar de página después de iniciar sesión
    const navigate = useNavigate();

    // Obtiene información de la página desde la que llegó el usuario
    const ubicacion = useLocation();

    // Si llegó desde una página protegida, al entrar regresa a esa página
    const destino = ubicacion.state && ubicacion.state.desde ? ubicacion.state.desde : "/";

    // Función que se ejecuta cuando se envía el formulario
    function enviarFormulario(evento) {
        // Evita que la página se recargue al enviar el formulario
        evento.preventDefault();

        // Comprueba que el correo y la contraseña no estén vacíos
        if (correo.trim() === "" || pass === "") {
            setError("Escribe tu correo y tu contraseña.");
            return;
        }

        // Comprueba si los datos coinciden con una cuenta registrada
        // iniciarSesion regresa false si el correo o la contraseña no coinciden
        if (!iniciarSesion(correo, pass)) {
            setError("Correo o contraseña incorrectos. Si no tienes cuenta, regístrate.");
            return;
        }

        // Si los datos son correctos, lleva al usuario a la página correspondiente
        navigate(destino, { replace: true });
    }

    // Permite entrar rápidamente utilizando la cuenta de demostración
    function entrarConDemo() {
        iniciarSesion(CUENTA_DEMO.correo, CUENTA_DEMO.password);
        navigate(destino, { replace: true });
    }

    // Si el usuario ya inició sesión, lo redirige a la página principal
    if (sesion) {
        return <Navigate to={destino} replace />;
    }

    return (
        // Contenedor principal de la página
        <main className="pagina login">
            <div className="login-contenedor">

                {/* Pestañas para cambiar entre inicio de sesión y registro */}
                <div className="login-pestanas segmentos">
                    <Link to="/iniciosesion" className="activo" state={ubicacion.state}>Iniciar sesión</Link>
                    <Link to="/registro" state={ubicacion.state}>Registro</Link>
                </div>

                {/* Contenido del formulario de inicio de sesión */}
                <div className="login-formulario">

                    {/* Muestra el ícono de graduación y el título de bienvenida */}
                    <span className="login-logo"><GraduationCap size={30} /></span>
                    <h1>Bienvenido</h1>
                    <p>Inicia sesión con tu cuenta</p>

                    {/* Formulario para ingresar los datos del usuario */}
                    <form className="formulario" onSubmit={enviarFormulario} noValidate>

                        {/* Campo para escribir el correo electrónico */}
                        <div className="campo">
                            <label htmlFor="login-correo">Correo electrónico</label>
                            <input
                                id="login-correo"
                                type="email"
                                autoComplete="email"
                                value={correo}
                                onChange={(evento) => setCorreo(evento.target.value)}
                            />
                        </div>

                        {/* Campo para escribir la contraseña */}
                        <div className="campo">
                            <label htmlFor="login-pass">Contraseña</label>
                            <input
                                id="login-pass"
                                type="password"
                                autoComplete="current-password"
                                value={pass}
                                onChange={(evento) => setPass(evento.target.value)}
                            />
                        </div>

                        {/* Muestra un mensaje si ocurre algún error */}
                        {error && <p className="mensaje-estado error" role="alert">{error}</p>}

                        {/* Botón que envía los datos del formulario */}
                        <button type="submit" className="boton primario">Iniciar sesión</button>
                    </form>

                    {/* Separador entre el formulario y el acceso de demostración */}
                    <p className="login-separador"><span>o</span></p>

                    {/* Botón para ingresar con la cuenta demo */}
                    <button type="button" className="boton secundario" onClick={entrarConDemo}>
                        <Sparkles size={18} />
                        Entrar con la cuenta demo
                    </button>

                    {/* Muestra los datos de acceso de la cuenta demo */}
                    <p className="login-demo">
                        {CUENTA_DEMO.correo} · contraseña {CUENTA_DEMO.password}
                        <br />
                        Tiene permisos de comité para probar todas las secciones.
                    </p>
                </div>
            </div>
        </main>
    );
}

// Exporta el componente para utilizarlo en otras partes de la aplicación
export default Iniciosesion;
