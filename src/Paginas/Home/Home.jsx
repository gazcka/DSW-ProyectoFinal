// Importa los iconos que se utilizan en la página
import { MapPin, Ticket, Vote } from "lucide-react";

// Importa la función para recuperar información guardada
import { leer } from "../../datos/almacenamiento.js";

// Importa la función que identifica la opción más votada
import { opcionMasVotada } from "../../datos/formatos.js";

// Importa los estilos de la página
import "./Home.css";

function Home() {
    // Recupera las encuestas, lugares y boletos guardados
    const encuestas = leer("encuestas");
    const lugares = leer("lugares");
    const boletos = leer("boletos");

    // Filtra las encuestas que todavía están abiertas
    const abiertas = encuestas.filter((encuesta) => !encuesta.cerrada);

    // Obtiene el resultado de cada encuesta
    function resultadoDe(encuesta) {

        // Si está cerrada, muestra la opción ganadora
        if (encuesta.cerrada) {
            const ganadora = encuesta.opciones.find(
                (opcion) => opcion.id === encuesta.ganadoraId
            );

            return ganadora ? ganadora.texto : "Sin votos";
        }

        // Si sigue abierta, muestra la opción que lleva más votos
        const lider = opcionMasVotada(encuesta);

        return lider ? lider.texto : "Aún sin votos";
    }

    return (
        <main className="pagina">

            {/* Imagen de portada de la graduación */}
            <img
                src="/imagenes/graduacion.png"
                alt="Graduación CEDI"
                className="inicio-imagen"
            />

            {/* Sección con el resumen de la organización */}
            <section className="seccion">
                <h2>Así vamos</h2>
                <p>Resumen del estado actual de la organización.</p>

                {/* Tarjetas con información general */}
                <div className="inicio-numeros">

                    {/* Cantidad de encuestas abiertas */}
                    <div className="tarjeta inicio-numero">
                        <span className="inicio-icono claro">
                            <Vote size={20} />
                        </span>
                        <strong>{abiertas.length}</strong>
                        <span>
                            {abiertas.length === 1 ? "encuesta abierta" : "encuestas abiertas"}
                        </span>
                    </div>

                    {/* Cantidad de lugares registrados */}
                    <div className="tarjeta inicio-numero">
                        <span className="inicio-icono claro">
                            <MapPin size={20} />
                        </span>
                        <strong>{lugares.length}</strong>
                        <span>
                            {lugares.length === 1 ? "lugar cotizado" : "lugares cotizados"}
                        </span>
                    </div>

                    {/* Estado de la venta de boletos */}
                    <div className="tarjeta inicio-numero">
                        <span className="inicio-icono claro">
                            <Ticket size={20} />
                        </span>
                        <strong>{boletos.habilitada ? "Abierta" : "Cerrada"}</strong>

                        <span>
                            {boletos.habilitada
                                ? "venta de boletos · " + boletos.nombreLugar
                                : "venta de boletos · falta que el comité apruebe la opción final"}
                        </span>
                    </div>
                </div>

                {/* Comprueba si hay encuestas publicadas */}
                {encuestas.length === 0 ? (
                    <p className="tarjeta vacio">
                        Todavía no hay encuestas publicadas.
                    </p>
                ) : (

                    /* Lista de resultados de las encuestas */
                    <ul className="tarjeta inicio-resultados">
                        {encuestas.map((encuesta) => (
                            <li key={encuesta.id}>

                                {/* Muestra la categoría */}
                                <span className="etiqueta">
                                    {encuesta.categoria}
                                </span>

                                <div>
                                    {/* Indica si es ganadora o va ganando */}
                                    <small>
                                        {encuesta.cerrada ? "Ganadora" : "Va ganando"}
                                    </small>

                                    {/* Muestra el resultado */}
                                    <strong>{resultadoDe(encuesta)}</strong>
                                </div>

                                {/* Muestra el estado de la encuesta */}
                                <span className={encuesta.cerrada ? "etiqueta oscura" : "etiqueta exito"}>
                                    {encuesta.cerrada ? "Cerrada" : "Abierta"}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    );
}

// Exporta el componente de inicio
export default Home;
