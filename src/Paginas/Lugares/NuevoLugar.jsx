
// Importa useState para guardar y actualizar los datos del formulario
import { useState } from "react";

// Importa Link para regresar a otra página y useNavigate para redirigir
import { Link, useNavigate } from "react-router-dom";

// Importa el componente de botón
import Boton from "../../Componentes/Boton/Boton.jsx";

// Importa las funciones para leer, guardar información y generar identificadores
import { leer, guardar, nuevoId } from "../../datos/almacenamiento.js";

// Importa la lista de servicios disponibles
import { SERVICIOS } from "../../datos/datosIniciales.js";

// Importa los estilos de la página de lugares
import "./Lugares.css";

// Formulario para subir una cotización nueva (solo el comité)
function NuevoLugar() {

    // Permite regresar a la página de lugares después de publicar
    const navigate = useNavigate();

    // Estados para guardar la información que escribe el usuario
    const [nombre, setNombre] = useState("");
    const [direccion, setDireccion] = useState("");
    const [tipoPrecio, setTipoPrecio] = useState("persona");
    const [precio, setPrecio] = useState("");
    const [capacidad, setCapacidad] = useState("");
    const [incluye, setIncluye] = useState([]);
    const [foto, setFoto] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [error, setError] = useState("");

    // Marca o desmarca un servicio de la lista de opciones
    function cambiarServicio(servicio) {

        // Comprueba si el servicio ya está seleccionado
        if (incluye.includes(servicio)) {

            // Si está seleccionado, lo elimina de la lista
            setIncluye(incluye.filter((s) => s !== servicio));
        } else {

            // Si no está seleccionado, lo agrega a la lista
            setIncluye([...incluye, servicio]);
        }
    }

    // Función que se ejecuta al enviar el formulario
    function enviarFormulario(evento) {

        // Evita que la página se recargue al enviar los datos
        evento.preventDefault();

        // Comprueba que el nombre del lugar no esté vacío
        if (nombre.trim() === "") {
            setError("Escribe el nombre del lugar.");
            return;
        }

        // Comprueba que el precio y la capacidad sean mayores a cero
        if (Number(precio) <= 0 || Number(capacidad) <= 0) {
            setError("El precio y la capacidad deben ser mayores a cero.");
            return;
        }

        // Crea un objeto con toda la información del nuevo lugar
        const lugar = {
            id: nuevoId(),
            nombre: nombre.trim(),
            direccion: direccion.trim(),
            tipoPrecio: tipoPrecio,
            precio: Number(precio),
            capacidad: Math.floor(Number(capacidad)),

            // Guarda los servicios seleccionados respetando el orden de la lista original
            incluye: SERVICIOS.filter((servicio) => incluye.includes(servicio)),

            foto: foto.trim(),
            descripcion: descripcion.trim()
        };

        // Guarda el nuevo lugar junto con las cotizaciones anteriores
        // Si ocurre un error al guardar, muestra un mensaje
        if (!guardar("lugares", [...leer("lugares"), lugar])) {
            setError("No se pudo guardar el lugar en este navegador.");
            return;
        }

        // Regresa a la página de lugares donde aparece la nueva cotización
        navigate("/lugares");
    }

    return (
        // Contenedor principal de la página
        <main className="pagina pagina-angosta">

            {/* Encabezado con el título y la descripción */}
            <div className="encabezado-pagina">
                <div>
                    <h1>Subir nuevo lugar</h1>
                    <p>Captura los datos de la cotización tal como te la dieron.</p>
                </div>
            </div>

            {/* Formulario para registrar los datos del lugar */}
            <form className="tarjeta formulario" onSubmit={enviarFormulario} noValidate>

                {/* Campo para escribir el nombre del lugar */}
                <div className="campo">
                    <label htmlFor="lugar-nombre">Nombre del lugar</label>
                    <input
                        id="lugar-nombre"
                        type="text"
                        value={nombre}
                        onChange={(evento) => setNombre(evento.target.value)}
                    />
                </div>

                {/* Campo opcional para ingresar la dirección */}
                <div className="campo">
                    <label htmlFor="lugar-direccion">Dirección (opcional)</label>
                    <input
                        id="lugar-direccion"
                        type="text"
                        value={direccion}
                        onChange={(evento) => setDireccion(evento.target.value)}
                    />
                </div>

                {/* Fila que contiene el tipo de precio y su cantidad */}
                <div className="fila-campos">

                    {/* Permite elegir si el precio es individual o por paquete */}
                    <div className="campo">
                        <label htmlFor="lugar-tipo">La cotización es</label>
                        <select
                            id="lugar-tipo"
                            value={tipoPrecio}
                            onChange={(evento) => setTipoPrecio(evento.target.value)}
                        >
                            <option value="persona">Por persona</option>
                            <option value="paquete">Por paquete (precio total)</option>
                        </select>
                    </div>

                    {/* Campo para ingresar el precio según el tipo seleccionado */}
                    <div className="campo">
                        <label htmlFor="lugar-precio">
                            {tipoPrecio === "persona" ? "Precio por persona ($)" : "Precio del paquete ($)"}
                        </label>
                        <input
                            id="lugar-precio"
                            type="number"
                            min="1"
                            step="any"
                            value={precio}
                            onChange={(evento) => setPrecio(evento.target.value)}
                        />
                    </div>
                </div>

                {/* Campo para ingresar la capacidad máxima del lugar */}
                <div className="campo">
                    <label htmlFor="lugar-capacidad">Capacidad (personas)</label>
                    <input
                        id="lugar-capacidad"
                        type="number"
                        min="1"
                        value={capacidad}
                        onChange={(evento) => setCapacidad(evento.target.value)}
                    />
                </div>

                {/* Lista de casillas para seleccionar los servicios incluidos */}
                <fieldset className="campo lugares-servicios">
                    <legend>¿Qué incluye?</legend>

                    {/* Recorre los servicios disponibles y crea una casilla para cada uno */}
                    {SERVICIOS.map((servicio) => (
                        <label key={servicio}>
                            <input
                                type="checkbox"
                                checked={incluye.includes(servicio)}
                                onChange={() => cambiarServicio(servicio)}
                            />
                            {servicio}
                        </label>
                    ))}
                </fieldset>

                {/* Campo opcional para agregar la dirección de una fotografía */}
                <div className="campo">
                    <label htmlFor="lugar-foto">Foto (opcional)</label>
                    <input
                        id="lugar-foto"
                        type="url"
                        placeholder="https://..."
                        value={foto}
                        onChange={(evento) => setFoto(evento.target.value)}
                    />
                    <small>Pega la dirección (URL) de una foto del lugar.</small>
                </div>

                {/* Campo opcional para escribir una descripción del lugar */}
                <div className="campo">
                    <label htmlFor="lugar-descripcion">Descripción (opcional)</label>
                    <textarea
                        id="lugar-descripcion"
                        value={descripcion}
                        onChange={(evento) => setDescripcion(evento.target.value)}
                    />
                </div>

                {/* Muestra un mensaje cuando existe algún error */}
                {error && <p className="mensaje-estado error" role="alert">{error}</p>}

                {/* Botones para publicar la cotización o cancelar */}
                <div className="acciones">
                    <Boton type="submit">Publicar lugar</Boton>
                    <Link to="/lugares" className="boton contorno">Cancelar</Link>
                </div>
            </form>
        </main>
    );
}

// Exporta el componente para utilizarlo en otras páginas
export default NuevoLugar;
