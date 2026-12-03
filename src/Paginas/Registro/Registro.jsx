
// Importa useState para guardar y actualizar los datos del registro
import { useState } from "react";

// Importa herramientas para navegar entre las páginas
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";

// Importa las funciones para consultar usuarios y guardar información
import { leerUsuarios, guardar } from "../../datos/almacenamiento.js";

// Importa el contexto que controla las sesiones de los usuarios
import { useSesion } from "../../contexto/SesionContexto.js";

// Reutiliza los estilos de la página de inicio de sesión
import "../Iniciosesion/Iniciosesion.css";

function Registro() {

    // Estados para guardar los datos que ingresa el usuario
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [pass, setPass] = useState("");
    const [grupo, setGrupo] = useState("");
    const [error, setError] = useState("");

    // Obtiene la sesión actual y la función para iniciar sesión
    const { sesion, iniciarSesion } = useSesion();

    // Permite redirigir al usuario después de registrarse
    const navigate = useNavigate();

    // Obtiene información de la página desde la que llegó el usuario
    const ubicacion = useLocation();

    // Define a qué página será enviado el usuario después del registro
    const destino = ubicacion.state && ubicacion.state.desde ? ubicacion.state.desde : "/";

    // Función que se ejecuta cuando se envía el formulario
    function enviarFormulario(evento) {

        // Evita que el formulario recargue la página
        evento.preventDefault();

        // Elimina espacios y convierte el correo a minúsculas
        const correoLimpio = correo.trim().toLowerCase();

        // Comprueba que todos los campos obligatorios tengan información
        if (nombre.trim() === "" || correoLimpio === "" || pass === "" || grupo.trim() === "") {
            setError("Llena todos los campos.");
            return;
        }

        // Comprueba que el correo tenga un formato básico válido
        if (!correoLimpio.includes("@") || !correoLimpio.includes(".")) {
            setError("Escribe un correo válido, por ejemplo nombre@cedi.mx.");
            return;
        }

        // Comprueba que la contraseña tenga al menos seis caracteres
        if (pass.length < 6) {
            setError("La contraseña debe tener por lo menos 6 caracteres.");
            return;
        }

        // Obtiene la lista de usuarios registrados
        const usuarios = leerUsuarios();

        // Comprueba que no exista otra cuenta con el mismo correo
        if (usuarios.some((usuario) => usuario.correo === correoLimpio)) {
            setError("Ya existe una cuenta con ese correo. Inicia sesión.");
            return;
        }

        // Crea el objeto con la información del nuevo usuario
        // Todas las cuentas nuevas tienen el rol de estudiante
        const usuario = {
            nombre: nombre.trim(),
            correo: correoLimpio,
            password: pass,
            grupo: grupo.trim(),
            rol: "estudiante"
        };

        // Guarda el nuevo usuario junto con los usuarios anteriores
        // Si no se puede guardar, muestra un mensaje de error
        if (!guardar("usuarios", [...usuarios, usuario])) {
            setError("No se pudo guardar la cuenta en este navegador.");
            return;
        }

        // Inicia sesión automáticamente con la cuenta recién creada
        iniciarSesion(correoLimpio, pass);

        // Redirige al usuario a la página que le corresponde
        navigate(destino, { replace: true });
    }

    // Si el usuario ya tiene una sesión activa, lo redirige
    if (sesion) {
        return <Navigate to={destino} replace />;
    }

    return (
        // Contenedor principal de la página de registro
        <main className="pagina login">
            <div className="login-contenedor">

                {/* Pestañas para cambiar entre iniciar sesión y registrarse */}
                <div className="login-pestanas segmentos">
                    <Link to="/iniciosesion" state={ubicacion.state}>Iniciar sesión</Link>
                    <Link to="/registro" className="activo" state={ubicacion.state}>Registro</Link>
                </div>

                {/* Contenido principal del formulario de registro */}
                <div className="login-formulario">
                    <h1>Crea tu cuenta</h1>
                    <p>Regístrate para votar, chatear y comprar boletos</p>

                    {/* Formulario para crear una cuenta nueva */}
                    <form className="formulario" onSubmit={enviarFormulario} noValidate>

                        {/* Campo para ingresar el nombre completo */}
                        <div className="campo">
                            <label htmlFor="registro-nombre">Nombre Completo</label>
                            <input
                                id="registro-nombre"
                                type="text"
                                autoComplete="name"
                                value={nombre}
                                onChange={(evento) => setNombre(evento.target.value)}
                            />
                        </div>

                        {/* Campo para ingresar el correo electrónico */}
                        <div className="campo">
                            <label htmlFor="registro-correo">Correo electrónico</label>
                            <input
                                id="registro-correo"
                                type="email"
                                autoComplete="email"
                                value={correo}
                                onChange={(evento) => setCorreo(evento.target.value)}
                            />
                        </div>

                        {/* Campo para crear una contraseña */}
                        <div className="campo">
                            <label htmlFor="registro-pass">Contraseña</label>
                            <input
                                id="registro-pass"
                                type="password"
                                autoComplete="new-password"
                                value={pass}
                                onChange={(evento) => setPass(evento.target.value)}
                            />
                            <small>Mínimo 6 caracteres.</small>
                        </div>

                        {/* Campo para ingresar el grupo escolar */}
                        <div className="campo">
                            <label htmlFor="registro-grupo">Grupo</label>
                            <input
                                id="registro-grupo"
                                type="text"
                                placeholder="Ejemplo: 6°A"
                                value={grupo}
                                onChange={(evento) => setGrupo(evento.target.value)}
                            />
                        </div>

                        {/* Muestra un mensaje si hay algún problema con los datos */}
                        {error && <p className="mensaje-estado error" role="alert">{error}</p>}

                        {/* Botón para enviar el formulario y crear la cuenta */}
                        <button type="submit" className="boton primario">Crear cuenta</button>
                    </form>
                </div>
            </div>
        </main>
    );
}

// Exporta el componente para utilizarlo en la aplicación
export default Registro;
