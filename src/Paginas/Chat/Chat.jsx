// Importa las herramientas de React para manejar estados, referencias y efectos
import { useEffect, useRef, useState } from "react";

// Importa Link para navegar entre páginas sin recargar
import { Link } from "react-router-dom";

// Importa los iconos que utiliza el chat
import { Lock, MessagesSquare, Send, Trash2 } from "lucide-react";

// Importa el componente que muestra la foto o iniciales del usuario
import Avatar from "../../Componentes/Avatar/Avatar.jsx";

// Importa funciones para leer, guardar y crear identificadores
import { leer, guardar, nuevoId } from "../../datos/almacenamiento.js";

// Importa funciones para mostrar fechas y horas
import { formatoDia, soloHora } from "../../datos/formatos.js";

// Importa el contexto para conocer al usuario que inició sesión
import { useSesion } from "../../contexto/SesionContexto.js";

// Importa los estilos del chat
import "./chat.css";

// Establece el máximo de caracteres permitido
const LIMITE = 300;

function Chat() {
    // Obtiene los datos de la sesión actual
    const { sesion } = useSesion();

    // Comprueba si el usuario tiene permisos de administrador
    const esAdmin = sesion !== null && sesion.rol === "admin";

    // Estado que guarda lo que el usuario está escribiendo
    const [mensaje, setMensaje] = useState("");

    // Estado que recupera los mensajes guardados en localStorage
    const [mensajes, setMensajes] = useState(() => leer("mensajes"));

    // Referencia al contenedor de mensajes para controlar el desplazamiento
    const cajaMensajes = useRef(null);

    // Ejecuta esta función cuando cambia la cantidad de mensajes
    useEffect(() => {
        // Desplaza automáticamente el chat hasta el último mensaje
        cajaMensajes.current.scrollTop = cajaMensajes.current.scrollHeight;
    }, [mensajes.length]);

    // Detecta cambios realizados desde otra pestaña del navegador
    useEffect(() => {
        function alCambiarDatos() {
            // Vuelve a leer los mensajes actualizados
            setMensajes(leer("mensajes"));
        }

        // Escucha los cambios del almacenamiento local
        window.addEventListener("storage", alCambiarDatos);

        // Elimina el evento cuando el componente deja de utilizarse
        return () => window.removeEventListener("storage", alCambiarDatos);
    }, []);

    // Crea una lista de correos para contar participantes diferentes
    const participantes = [];

    mensajes.forEach((msg) => {
        // Comprueba que el correo todavía no esté registrado en la lista
        if (!participantes.includes(msg.correo)) {
            participantes.push(msg.correo);
        }
    });

    // Guarda los mensajes nuevos y actualiza la pantalla
    function actualizarMensajes(nuevosMensajes) {
        guardar("mensajes", nuevosMensajes);
        setMensajes(nuevosMensajes);
    }

    // Función que se ejecuta al enviar un mensaje
    function enviarMensaje(evento) {
        evento.preventDefault(); // Evita que la página se recargue

        // Comprueba que el mensaje no esté vacío
        if (mensaje.trim() === "") {
            return;
        }

        // Agrega el nuevo mensaje a la lista
        actualizarMensajes([
            ...mensajes, // Copia los mensajes anteriores
            {
                id: nuevoId(), // Crea un identificador único
                texto: mensaje.trim(), // Guarda el texto sin espacios externos
                usuario: sesion.nombre, // Guarda el nombre del usuario
                correo: sesion.correo, // Guarda su correo
                rol: sesion.rol, // Guarda su tipo de cuenta
                hora: new Date().toISOString() // Guarda la fecha y hora
            }
        ]);

        setMensaje(""); // Limpia el campo después de enviar
    }

    // Función para eliminar un mensaje
    function borrarMensaje(id) {
        // Pide confirmación antes de borrar
        if (!window.confirm("¿Borrar este mensaje?")) {
            return;
        }

        // Conserva todos los mensajes excepto el seleccionado
        actualizarMensajes(mensajes.filter((msg) => msg.id !== id));
    }

    return (
        <main className="pagina chat-container">
            <section className="chat">

                {/* Encabezado con el icono y la información del chat */}
                <div className="chat-encabezado">
                    <span className="chat-icono">
                        <MessagesSquare size={22} />
                    </span>

                    <div>
                        <h1>Chat de la generación</h1>

                        <p>
                            {participantes.length} {participantes.length === 1 ? "participante" : "participantes"} ·{" "}
                            {mensajes.length} {mensajes.length === 1 ? "mensaje" : "mensajes"}
                        </p>
                    </div>
                </div>

                {/* Área donde se muestran los mensajes */}
                <div className="chat-mensajes" aria-live="polite" ref={cajaMensajes}>

                    {/* Mensaje que aparece cuando todavía no hay conversaciones */}
                    {mensajes.length === 0 && (
                        <p className="chat-vacio">
                            Todavía no hay mensajes. ¡Escribe el primero!
                        </p>
                    )}

                    {/* Recorre todos los mensajes guardados */}
                    {mensajes.map((msg, posicion) => {

                        // Obtiene el mensaje anterior y el siguiente
                        const anterior = mensajes[posicion - 1];
                        const siguiente = mensajes[posicion + 1];

                        // Convierte la fecha del mensaje a un formato de día
                        const dia = formatoDia(msg.hora);

                        // Comprueba si el mensaje pertenece al usuario actual
                        const esMio = sesion !== null && msg.correo === sesion.correo;

                        // Comprueba si el mensaje inicia un día diferente
                        const nuevoDia = !anterior || formatoDia(anterior.hora) !== dia;

                        // Comprueba si comienza un grupo de mensajes
                        const inicioGrupo = nuevoDia || anterior.correo !== msg.correo;

                        // Comprueba si termina un grupo de mensajes
                        const finGrupo =
                            !siguiente || siguiente.correo !== msg.correo || formatoDia(siguiente.hora) !== dia;

                        // El usuario puede borrar sus mensajes o todos si es administrador
                        const puedeBorrar = esMio || esAdmin;

                        // Define las clases CSS iniciales
                        let clases = "mensaje-contenedor";

                        // Agrega una clase para los mensajes propios
                        if (esMio) {
                            clases = clases + " mio";
                        }

                        // Agrega una clase cuando termina un grupo
                        if (finGrupo) {
                            clases = clases + " fin-grupo";
                        }

                        return (
                            <div key={msg.id}>

                                {/* Muestra el separador cuando cambia el día */}
                                {nuevoDia && (
                                    <p className="chat-dia">
                                        <span>{dia}</span>
                                    </p>
                                )}

                                <div className={clases}>

                                    {/* Muestra el avatar únicamente en el último mensaje del grupo */}
                                    {!esMio && (
                                        <span className="chat-avatar">
                                            {finGrupo && (
                                                <Avatar nombre={msg.usuario} correo={msg.correo} chico />
                                            )}
                                        </span>
                                    )}

                                    <div className="mensaje-cuerpo">

                                        {/* Muestra el nombre al inicio de cada grupo */}
                                        {inicioGrupo && (
                                            <span className="usuario">
                                                {esMio ? "Tú" : msg.usuario}

                                                {/* Identifica a los usuarios administradores */}
                                                {msg.rol === "admin" && (
                                                    <span className="etiqueta">Comité</span>
                                                )}
                                            </span>
                                        )}

                                        {/* Burbuja que contiene el texto y la hora */}
                                        <div className="mensaje">
                                            <p>{msg.texto}</p>
                                            <time dateTime={msg.hora}>
                                                {soloHora(msg.hora)}
                                            </time>
                                        </div>
                                    </div>

                                    {/* Muestra el botón si el usuario tiene permiso para borrar */}
                                    {puedeBorrar && (
                                        <button
                                            type="button"
                                            className="chat-borrar"
                                            aria-label="Borrar mensaje"
                                            title="Borrar mensaje"
                                            onClick={() => borrarMensaje(msg.id)}
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Si hay sesión, permite escribir mensajes */}
                {sesion ? (
                    <form className="chat-formulario" onSubmit={enviarMensaje}>

                        {/* Campo de texto para escribir */}
                        <input
                            type="text"
                            aria-label="Mensaje"
                            placeholder="Escribe un mensaje..."
                            maxLength={LIMITE}
                            value={mensaje}
                            onChange={(evento) => setMensaje(evento.target.value)}
                        />

                        {/* Muestra el contador cuando quedan 50 caracteres o menos */}
                        {mensaje.length >= LIMITE - 50 && (
                            <span className="chat-contador">
                                {mensaje.length}/{LIMITE}
                            </span>
                        )}

                        {/* Botón para enviar el mensaje */}
                        <button
                            type="submit"
                            aria-label="Enviar"
                            disabled={mensaje.trim() === ""}
                        >
                            <Send size={20} />
                        </button>
                    </form>
                ) : (

                    /* Si no hay sesión, muestra un aviso para iniciar sesión */
                    <p className="chat-sinSesion">
                        <Lock size={18} />
                        <span>
                            <Link to="/iniciosesion" state={{ desde: "/chat" }}>
                                Inicia sesión
                            </Link> para escribir en el chat.
                        </span>
                    </p>
                )}
            </section>
        </main>
    );
}

// Exporta el componente para utilizarlo en App.jsx
export default Chat;