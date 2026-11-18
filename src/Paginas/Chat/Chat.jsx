
import { useState } from "react";
import "./chat.css";

function Chat() {
      // Guarda el mensaje que el usuario está escribiendo
    const [mensaje, setMensaje] = useState("");
      // Guarda los mensajes del chat
    const [mensajes, setMensajes] = useState([]);
    // Función que se ejecuta cuando el usuario envía un mensaje
    function enviarMensaje(evento) {
        evento.preventDefault();
        //filtra los mensajes vacíos
        if (mensaje.trim() === "") {
            return;
        }
        // Agrega el mensaje a la lista de mensajes 
        setMensajes([
            ...mensajes, //operador spread copia todos los elementos del array mensajes
            {
                texto: mensaje, 
                usuario: "Tu"
            }
        ]);

        setMensaje(""); //actualiza el estado del mensaje a vacío para limpiar el input después de enviar el mensaje
    }

    return (
        <main className="chat">
            <h2>GraduaCedi</h2>

            <section className="chat-mensajes">
                {mensajes.map((msg, index) => ( //Recorre la lista y muestra cada mensaje 
                //msg representa cada mensaje y index es la posición del mensaje en la lista
                    // key ayuda a que React identifique cada elemento de la lista 
                    <div className="mensaje" key={index}> 
                        <strong>{msg.usuario}:</strong> 
                        <br />
                        <p>{msg.texto}</p>  
                    </div>
                ))}
            </section>
                {/* Formulario para enviar mensajes */}
            <form onSubmit={enviarMensaje}> 
                <input
                    type="text"
                    placeholder="Escribe un mensaje..."
                    value={mensaje}
                    onChange={(evento) =>
                        setMensaje(evento.target.value)
                    }
                />
 {/* Botón para enviar el mensaje */}
                <button type="submit">
                    Enviar
                </button>
            </form>
        </main>
    );
}

export default Chat;
