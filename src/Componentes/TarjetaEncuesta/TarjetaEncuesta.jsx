// Importa useState para guardar y actualizar información dentro del componente
import { useState } from "react";

// Permite navegar entre páginas de la aplicación
import { Link } from "react-router-dom";

// Importa los iconos que se utilizan en la encuesta
import { Check, Lock, Trophy } from "lucide-react";

// Importa los componentes y funciones necesarios
import Boton from "../Boton/Boton.jsx";
import BarraResultado from "../BarraResultado/BarraResultado.jsx";

// Importa funciones para calcular dinero y votos
import { formatoDinero, opcionMasVotada, totalVotos } from "../../datos/formatos.js";

// Importa los estilos de la tarjeta
import "./TarjetaEncuesta.css";

// Componente que muestra una encuesta y permite votar
function TarjetaEncuesta({ encuesta, sesion, alVotar, alCerrar, alReabrir, alBorrar }) {

    // Guarda la opción que el usuario selecciona
    const [opcionElegida, setOpcionElegida] = useState(null);

    // Indica si el usuario está modificando un voto anterior
    const [cambiando, setCambiando] = useState(false);

    // Guarda los mensajes de error
    const [error, setError] = useState("");

    // Calcula la cantidad total de votos
    const total = totalVotos(encuesta);

    // Comprueba si el usuario tiene permisos de administrador
    const esAdmin = sesion !== null && sesion.rol === "admin";

    // Busca el voto del usuario utilizando su correo
    const miVoto = sesion ? encuesta.votantes[sesion.correo] : undefined;

    // Comprueba si el usuario ya votó
    const yaVoto = miVoto !== undefined;

    // Determina si se deben mostrar las opciones para votar
    const eligiendo = sesion !== null && !encuesta.cerrada && (!yaVoto || cambiando);

    // Obtiene la opción que tiene más votos
    const lider = opcionMasVotada(encuesta);

    // Busca la opción que fue registrada como ganadora
    const ganadora = encuesta.opciones.find((opcion) => opcion.id === encuesta.ganadoraId);

    // Inicialmente destaca la opción que lleva más votos
    let idDestacada = lider ? lider.id : null;

    // Si la encuesta está cerrada, destaca la ganadora definitiva
    if (encuesta.cerrada) {
        idDestacada = encuesta.ganadoraId;
    }

    // Función que registra el voto del usuario
    function votar() {

        // Comprueba que se haya seleccionado una opción
        if (opcionElegida === null) {
            setError("Elige una opción antes de votar.");
            return;
        }

        // Limpia los errores anteriores
        setError("");

        // Envía el identificador de la encuesta y la opción seleccionada
        alVotar(encuesta.id, opcionElegida);

        // Finaliza el proceso de cambio de voto
        setCambiando(false);
    }

    // Permite modificar un voto que ya se había realizado
    function empezarCambio() {

        // Marca como seleccionada la opción del voto anterior
        setOpcionElegida(miVoto);

        // Activa el modo de modificación
        setCambiando(true);
    }

    // Cancela la modificación del voto
    function cancelarCambio() {
        setError("");
        setCambiando(false);
    }

    // Convierte el costo de una opción a un texto en pesos
    function textoCosto(opcion) {

        // Si no existe un costo, no muestra información adicional
        if (opcion.costo === null) {
            return "";
        }

        // Muestra el precio indicando que es por persona
        return formatoDinero(opcion.costo) + " por persona";
    }

    // Estructura visual de la tarjeta
    return (
        <article className={encuesta.cerrada ? "tarjetaEncuesta cerrada" : "tarjetaEncuesta"}>

            {/* Muestra la categoría y el estado de la encuesta */}
            <div className="tarjetaEncuesta-etiquetas">
                <span className="etiqueta">{encuesta.categoria}</span>

                {/* Indica si la encuesta está cerrada o abierta */}
                {encuesta.cerrada ? (
                    <span className="etiqueta oscura"><Lock size={14} /> Cerrada</span>
                ) : (
                    <span className="etiqueta exito">Abierta</span>
                )}

                {/* Informa si el usuario ya realizó su voto */}
                {yaVoto && !encuesta.cerrada && (
                    <span className="etiqueta"><Check size={14} /> Ya votaste</span>
                )}
            </div>

            {/* Muestra el título de la encuesta */}
            <h3>{encuesta.titulo}</h3>

            {/* Muestra el resultado ganador cuando la encuesta está cerrada */}
            {encuesta.cerrada && ganadora && (
                <p className="tarjetaEncuesta-ganadora">
                    <Trophy size={22} />
                    <span>
                        <small>Ganadora</small>
                        <strong>{ganadora.texto}</strong>
                    </span>
                </p>
            )}

            {/* Si puede votar, muestra las opciones disponibles */}
            {eligiendo ? (
                <fieldset className="tarjetaEncuesta-opciones">

                    {/* Muestra instrucciones dependiendo de si está cambiando su voto */}
                    <legend>
                        {cambiando ? "Elige tu nueva opción" : "Elige una opción. Podrás cambiarla mientras siga abierta."}
                    </legend>

                    {/* Recorre todas las opciones disponibles */}
                    {encuesta.opciones.map((opcion) => (
                        <label key={opcion.id} className="tarjetaEncuesta-opcion">

                            {/* Botón circular para seleccionar una opción */}
                            <input
                                type="radio"
                                name={"encuesta-" + encuesta.id}
                                checked={opcionElegida === opcion.id}
                                onChange={() => setOpcionElegida(opcion.id)}
                            />

                            <span>
                                {opcion.texto}

                                {/* Muestra el costo si la opción tiene uno */}
                                {opcion.costo !== null && <small>{textoCosto(opcion)}</small>}
                            </span>
                        </label>
                    ))}
                </fieldset>
            ) : (

                /* Si no puede votar, muestra los resultados */
                <div className="tarjetaEncuesta-resultados">

                    {/* Recorre las opciones y muestra su cantidad de votos */}
                    {encuesta.opciones.map((opcion) => (
                        <BarraResultado
                            key={opcion.id}
                            texto={opcion.texto}
                            detalle={textoCosto(opcion)}
                            votos={opcion.votos}
                            total={total}
                            destacada={opcion.id === idDestacada}
                        >

                            {/* Señala cuál fue la opción elegida por el usuario */}
                            {miVoto === opcion.id && (
                                <span className="etiqueta exito"><Check size={14} /> Tu voto</span>
                            )}
                        </BarraResultado>
                    ))}
                </div>
            )}

            {/* Muestra los errores que ocurran al votar */}
            {error && <p className="mensaje-estado error" role="alert">{error}</p>}

            {/* Muestra el total de votos y quién lleva la delantera */}
            <p className="texto-suave">
                {total} {total === 1 ? "voto" : "votos"} en total
                {!encuesta.cerrada && lider && !eligiendo && " · Va ganando " + lider.texto}
                {encuesta.cerrada && encuesta.ganadoraId === null && " · Cerró sin votos, no hay ganadora"}
            </p>

            {/* Si no hay sesión iniciada, solicita iniciar sesión para votar */}
            {!sesion && !encuesta.cerrada && (
                <p className="mensaje-estado">
                    <Lock size={18} />
                    <span><Link to="/iniciosesion" state={{ desde: "/encuesta" }}>Inicia sesión</Link> para votar.</span>
                </p>
            )}

            {/* Botones para votar o modificar el voto */}
            <div className="acciones">

                {/* Permite registrar el voto */}
                {eligiendo && (
                    <Boton funcion={votar}>{cambiando ? "Guardar mi voto" : "Votar"}</Boton>
                )}

                {/* Permite cancelar el cambio de voto */}
                {cambiando && (
                    <Boton tipo="contorno" funcion={cancelarCambio}>Cancelar</Boton>
                )}

                {/* Permite cambiar el voto mientras la encuesta siga abierta */}
                {yaVoto && !encuesta.cerrada && !cambiando && (
                    <Boton tipo="secundario chico" funcion={empezarCambio}>Cambiar mi voto</Boton>
                )}
            </div>

            {/* Acciones exclusivas del comité organizador */}
            {esAdmin && (
                <div className="tarjetaEncuesta-comite">
                    <small>Solo comité</small>

                    <div className="acciones">

                        {/* Permite reabrir una encuesta cerrada o cerrarla si sigue abierta */}
                        {encuesta.cerrada ? (
                            <Boton tipo="contorno chico" funcion={() => alReabrir(encuesta.id)}>
                                Reabrir encuesta
                            </Boton>
                        ) : (
                            <Boton tipo="contorno chico" funcion={() => alCerrar(encuesta.id)}>
                                Cerrar encuesta
                            </Boton>
                        )}

                        {/* Permite eliminar la encuesta */}
                        <Boton tipo="peligro chico" funcion={() => alBorrar(encuesta.id)}>
                            Borrar
                        </Boton>
                    </div>
                </div>
            )}
        </article>
    );
}

// Exporta el componente para utilizarlo en otras páginas
export default TarjetaEncuesta;