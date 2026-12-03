
// Importa useState para guardar y actualizar información
import { useState } from "react";

// Importa Link para navegar entre páginas
import { Link } from "react-router-dom";

// Importa los íconos utilizados en la página
import { Calculator, MapPin, Plus } from "lucide-react";

// Importa los componentes de botones y tarjetas de lugares
import Boton from "../../Componentes/Boton/Boton.jsx";
import TarjetaLugar from "../../Componentes/TarjetaLugar/TarjetaLugar.jsx";

// Importa las funciones para leer y guardar información
import { leer, guardar } from "../../datos/almacenamiento.js";

// Importa los datos iniciales de asistentes y servicios
import { ASISTENTES_ESPERADOS, SERVICIOS } from "../../datos/datosIniciales.js";

// Importa funciones para calcular y mostrar cantidades de dinero
import { costoPorPersona, formatoDinero, pagoEstudiante } from "../../datos/formatos.js";

// Importa el contexto de sesión para conocer al usuario actual
import { useSesion } from "../../contexto/SesionContexto.js";

// Importa los estilos de la página
import "./Lugares.css";

function Lugares() {
    // Obtiene los datos de la sesión actual
    const { sesion } = useSesion();

    // Comprueba si el usuario tiene permisos de administrador
    const esAdmin = sesion !== null && sesion.rol === "admin";

    // Carga las cotizaciones de lugares guardadas en el almacenamiento
    const [lugares, setLugares] = useState(() => leer("lugares"));

    // Guarda los datos de la calculadora
    // Se almacenan como texto porque provienen de campos de entrada
    const [invitados, setInvitados] = useState("2");
    const [asistentes, setAsistentes] = useState(String(ASISTENTES_ESPERADOS));

    // Convierte los valores escritos por el usuario en números válidos
    const numInvitados = Math.max(0, Math.floor(Number(invitados)) || 0);
    const numAsistentes = Math.max(1, Math.floor(Number(asistentes)) || 1);

    // Función para eliminar una cotización de lugar
    function borrarLugar(lugar) {

        // Pide confirmación antes de eliminar el lugar
        if (!window.confirm('¿Borrar la cotización de "' + lugar.nombre + '"?')) {
            return;
        }

        // Crea una nueva lista sin el lugar seleccionado
        const nuevosLugares = lugares.filter((l) => l.id !== lugar.id);

        // Guarda la nueva lista y actualiza la información de la página
        guardar("lugares", nuevosLugares);
        setLugares(nuevosLugares);
    }

    return (
        // Contenedor principal de la página de lugares
        <main className="pagina">

            {/* Encabezado con el título y la descripción */}
            <div className="encabezado-pagina">
                <div>
                    <h1>Lugares</h1>
                    <p>Cotizaciones que consiguió el comité para la graduación.</p>
                </div>

                {/* Solo los administradores pueden agregar nuevos lugares */}
                {esAdmin && (
                    <Link to="/lugares/nuevo" className="boton primario">
                        <Plus size={20} />
                        Subir nuevo lugar
                    </Link>
                )}
            </div>

            {/* Comprueba si todavía no hay cotizaciones registradas */}
            {lugares.length === 0 ? (
                <div className="tarjeta vacio">
                    <MapPin size={32} />
                    <p>Todavía no hay cotizaciones. El comité las publicará aquí.</p>
                </div>
            ) : (
                <>
                    {/* Muestra las cotizaciones disponibles en forma de tarjetas */}
                    <div className="rejilla">
                        {lugares.map((lugar) => (
                            <TarjetaLugar key={lugar.id} lugar={lugar}>
                                {/* El administrador puede eliminar cada cotización */}
                                {esAdmin && (
                                    <Boton tipo="peligro chico" funcion={() => borrarLugar(lugar)}>
                                        Borrar
                                    </Boton>
                                )}
                            </TarjetaLugar>
                        ))}
                    </div>

                    {/* Explica cómo se calcula el precio por persona */}
                    <p className="texto-suave lugares-nota">
                        * En las cotizaciones por paquete, el costo por persona se calcula con{" "}
                        {ASISTENTES_ESPERADOS} asistentes esperados.
                    </p>

                    {/* Calculadora para conocer cuánto tendría que pagar cada estudiante */}
                    <section className="seccion">
                        <h2><Calculator size={22} /> ¿Cuánto pagaría yo?</h2>
                        <p>Pon cuántos invitados llevas y compara lo que pagarías con cada opción.</p>

                        <div className="tarjeta lugares-calculadora">

                            {/* Campos para ingresar la cantidad de invitados y asistentes */}
                            <div className="fila-campos">
                                <div className="campo">
                                    <label htmlFor="calc-invitados">Invitados que llevas</label>
                                    <input
                                        id="calc-invitados"
                                        type="number"
                                        min="0"
                                        max="20"
                                        value={invitados}
                                        onChange={(evento) => setInvitados(evento.target.value)}
                                    />
                                    <small>Sin contarte a ti.</small>
                                </div>

                                <div className="campo">
                                    <label htmlFor="calc-asistentes">Asistentes en total</label>
                                    <input
                                        id="calc-asistentes"
                                        type="number"
                                        min="1"
                                        value={asistentes}
                                        onChange={(evento) => setAsistentes(evento.target.value)}
                                    />
                                    <small>Graduados más invitados de toda la generación.</small>
                                </div>
                            </div>

                            {/* Explica las operaciones que realiza la calculadora */}
                            <div className="mensaje-estado lugares-regla">
                                <div>
                                    <strong>Cómo se calcula</strong>
                                    <ul>
                                        <li>
                                            <b>Por persona:</b> costo por persona = el precio cotizado.
                                        </li>
                                        <li>
                                            <b>Por paquete:</b> costo por persona = precio del paquete ÷ asistentes en total.
                                        </li>
                                        <li>
                                            <b>Tú pagas:</b> costo por persona × (1 + tus invitados). Ahora mismo:
                                            costo por persona × {1 + numInvitados}.
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            {/* Tabla que muestra cuánto costaría cada opción */}
                            <div className="tabla-contenedor">
                                <table>
                                    <thead>
                                        <tr>
                                            <th scope="col">Lugar</th>
                                            <th scope="col">Costo por persona</th>
                                            <th scope="col">Tú pagarías</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {/* Recorre los lugares y calcula los costos de cada uno */}
                                        {lugares.map((lugar) => (
                                            <tr key={lugar.id}>
                                                <th scope="row">
                                                    {lugar.nombre}

                                                    {/* Advierte si el número de asistentes supera la capacidad */}
                                                    {numAsistentes > lugar.capacidad && (
                                                        <small className="lugares-aviso">
                                                            Solo caben {lugar.capacidad} personas
                                                        </small>
                                                    )}
                                                </th>

                                                {/* Muestra el costo individual de cada lugar */}
                                                <td>{formatoDinero(costoPorPersona(lugar, numAsistentes))}</td>

                                                {/* Calcula cuánto pagaría el estudiante con sus invitados */}
                                                <td>
                                                    <strong>{formatoDinero(pagoEstudiante(lugar, numAsistentes, numInvitados))}</strong>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>
                </>
            )}
        </main>
    );
}

// Exporta el componente para utilizarlo en la aplicación
export default Lugares;
