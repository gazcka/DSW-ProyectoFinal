// Importa useState para guardar y actualizar información
import { useState } from "react";

// Importa Link para navegar entre páginas
import { Link } from "react-router-dom";

// Importa los iconos utilizados en la página
import { CircleCheck, Plus, Vote } from "lucide-react";

// Importa la tarjeta que muestra cada encuesta
import TarjetaEncuesta from "../../Componentes/TarjetaEncuesta/TarjetaEncuesta.jsx";

// Importa funciones para leer y guardar datos
import { leer, guardar } from "../../datos/almacenamiento.js";

// Importa la función que identifica la opción con más votos
import { opcionMasVotada } from "../../datos/formatos.js";

// Importa el contexto de sesión
import { useSesion } from "../../contexto/SesionContexto.js";

// Importa los estilos
import "./Encuesta.css";

function Encuesta() {
    // Obtiene la sesión del usuario actual
    const { sesion } = useSesion();

    // Comprueba si el usuario pertenece al comité
    const esAdmin = sesion !== null && sesion.rol === "admin";

    // Recupera las encuestas guardadas
    const [encuestas, setEncuestas] = useState(() => leer("encuestas"));

    // Guarda la categoría seleccionada en el filtro
    const [filtro, setFiltro] = useState("Todas");

    // Crea una lista de categorías disponibles
    const categorias = ["Todas"];

    encuestas.forEach((encuesta) => {
        // Agrega categorías que todavía no estén en la lista
        if (!categorias.includes(encuesta.categoria)) {
            categorias.push(encuesta.categoria);
        }
    });

    // Determina el orden en que aparecen las encuestas
    function orden(encuesta) {
        // Las encuestas cerradas aparecen al final
        if (encuesta.cerrada) {
            return 2;
        }

        // Las encuestas que el usuario ya votó aparecen después
        if (sesion && encuesta.votantes[sesion.correo] !== undefined) {
            return 1;
        }

        // Primero aparecen las encuestas pendientes de votar
        return 0;
    }

    // Filtra las encuestas por categoría y las ordena
    const encuestasVisibles = encuestas
        .filter((encuesta) => filtro === "Todas" || encuesta.categoria === filtro)
        .sort((a, b) => orden(a) - orden(b));

    // Obtiene todas las encuestas que siguen abiertas
    const abiertas = encuestas.filter((encuesta) => !encuesta.cerrada);

    // Identifica las encuestas en las que el usuario ya votó
    const votadas = abiertas.filter(
        (encuesta) => sesion && encuesta.votantes[sesion.correo] !== undefined
    );

    // Calcula cuántas encuestas faltan por votar
    const faltan = abiertas.length - votadas.length;

    // Guarda las encuestas nuevas y actualiza la pantalla
    function actualizarEncuestas(nuevasEncuestas) {
        guardar("encuestas", nuevasEncuestas);
        setEncuestas(nuevasEncuestas);
    }

    // Registra el voto del usuario
    function votar(idEncuesta, idOpcion) {
        // Recorre todas las encuestas para encontrar la seleccionada
        const nuevasEncuestas = encuestas.map((encuesta) => {

            // No modifica otras encuestas ni las que están cerradas
            if (encuesta.id !== idEncuesta || encuesta.cerrada) {
                return encuesta;
            }

            // Obtiene el voto anterior del usuario
            const votoAnterior = encuesta.votantes[sesion.correo];

            // Si seleccionó la misma opción, no realiza cambios
            if (votoAnterior === idOpcion) {
                return encuesta;
            }

            return {
                ...encuesta, // Copia los datos anteriores

                // Guarda la nueva opción elegida por el usuario
                votantes: { ...encuesta.votantes, [sesion.correo]: idOpcion },

                // Actualiza los votos de cada opción
                opciones: encuesta.opciones.map((opcion) => {

                    // Suma un voto a la opción seleccionada
                    if (opcion.id === idOpcion) {
                        return { ...opcion, votos: opcion.votos + 1 };
                    }

                    // Resta el voto anterior si el usuario cambió su elección
                    if (opcion.id === votoAnterior) {
                        return { ...opcion, votos: opcion.votos - 1 };
                    }

                    // Mantiene las opciones que no cambiaron
                    return opcion;
                })
            };
        });

        // Guarda los cambios realizados
        actualizarEncuestas(nuevasEncuestas);
    }

    // Cierra una encuesta para impedir que se sigan registrando votos
    function cerrar(idEncuesta) {
        // Solicita confirmación antes de cerrar
        if (!window.confirm("¿Cerrar la encuesta? Ya nadie podrá votar y la opción más votada quedará como ganadora.")) {
            return;
        }

        const nuevasEncuestas = encuestas.map((encuesta) => {
            if (encuesta.id !== idEncuesta) {
                return encuesta;
            }

            // Obtiene la opción que recibió más votos
            const ganadora = opcionMasVotada(encuesta);

            return {
                ...encuesta,
                cerrada: true,
                ganadoraId: ganadora ? ganadora.id : null
            };
        });

        actualizarEncuestas(nuevasEncuestas);
    }

    // Permite volver a abrir una encuesta cerrada
    function reabrir(idEncuesta) {
        if (!window.confirm("¿Reabrir la encuesta? Se podrá votar otra vez y dejará de tener ganadora.")) {
            return;
        }

        const nuevasEncuestas = encuestas.map((encuesta) =>
            encuesta.id === idEncuesta
                ? { ...encuesta, cerrada: false, ganadoraId: null }
                : encuesta
        );

        actualizarEncuestas(nuevasEncuestas);
    }

    // Elimina una encuesta y todos sus votos
    function borrar(idEncuesta) {
        if (!window.confirm("¿Borrar esta encuesta y todos sus votos?")) {
            return;
        }

        actualizarEncuestas(
            encuestas.filter((encuesta) => encuesta.id !== idEncuesta)
        );
    }

    return (
        <main className="pagina">

            {/* Encabezado de la página */}
            <div className="encabezado-pagina">
                <div>
                    <h1>Encuestas</h1>
                    <p>Tienes un voto por encuesta. Lo más votado es lo que se contrata.</p>
                </div>

                {/* Solo el comité puede publicar encuestas nuevas */}
                {esAdmin && (
                    <Link to="/encuesta/nueva" className="boton primario">
                        <Plus size={20} />
                        Subir nueva encuesta
                    </Link>
                )}
            </div>

            {/* Comprueba si todavía no existen encuestas */}
            {encuestas.length === 0 ? (
                <div className="tarjeta vacio">
                    <Vote size={32} />
                    <p>Todavía no hay encuestas. El comité las publicará aquí.</p>
                </div>
            ) : (
                <>
                    {/* Muestra el avance de votación del estudiante */}
                    {sesion && abiertas.length > 0 && (
                        <div className="tarjeta encuesta-avance">
                            <CircleCheck size={28} />

                            <div>
                                <strong>
                                    {faltan === 0
                                        ? "¡Ya votaste en todas las encuestas abiertas!"
                                        : faltan === 1
                                            ? "Te falta votar en 1 encuesta"
                                            : "Te falta votar en " + faltan + " encuestas"}
                                </strong>

                                <span>
                                    Llevas {votadas.length} de {abiertas.length}
                                </span>

                                {/* Barra que representa el porcentaje de avance */}
                                <div className="encuesta-avance-barra">
                                    <div style={{
                                        width: (votadas.length / abiertas.length) * 100 + "%"
                                    }}></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Botones para filtrar por categoría */}
                    <div className="encuesta-filtros segmentos" role="group" aria-label="Filtrar por categoría">
                        {categorias.map((categoria) => (
                            <button
                                key={categoria}
                                type="button"
                                className={filtro === categoria ? "activo" : ""}
                                aria-pressed={filtro === categoria}
                                onClick={() => setFiltro(categoria)}
                            >
                                {categoria}
                            </button>
                        ))}
                    </div>

                    {/* Muestra las encuestas filtradas */}
                    <div className="rejilla encuesta-rejilla">
                        {encuestasVisibles.map((encuesta) => (
                            <TarjetaEncuesta
                                key={encuesta.id}
                                encuesta={encuesta}
                                sesion={sesion}
                                alVotar={votar}
                                alCerrar={cerrar}
                                alReabrir={reabrir}
                                alBorrar={borrar}
                            />
                        ))}
                    </div>
                </>
            )}
        </main>
    );
}

// Exporta el componente
export default Encuesta;