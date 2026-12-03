// Importa useState para controlar los campos del formulario
import { useState } from "react";

// Importa Link para regresar y useNavigate para redireccionar
import { Link, useNavigate } from "react-router-dom";

// Importa el icono para agregar opciones
import { Plus } from "lucide-react";

// Importa el componente personalizado de botones
import Boton from "../../Componentes/Boton/Boton.jsx";

// Importa las funciones de almacenamiento
import { leer, guardar, nuevoId } from "../../datos/almacenamiento.js";

// Importa las categorías disponibles
import { CATEGORIAS } from "../../datos/datosIniciales.js";

// Importa los estilos
import "./Encuesta.css";

// Componente que permite al comité crear encuestas
function NuevaEncuesta() {

    // Permite navegar a otra página
    const navigate = useNavigate();

    // Estados para guardar la pregunta y categoría
    const [titulo, setTitulo] = useState("");
    const [categoria, setCategoria] = useState(CATEGORIAS[0]);

    // Estado que contiene las opciones de respuesta
    const [opciones, setOpciones] = useState([
        { texto: "", costo: "" },
        { texto: "", costo: "" }
    ]);

    // Estado para mostrar errores
    const [error, setError] = useState("");

    // Modifica el texto o costo de una opción
    function cambiarOpcion(posicion, campo, valor) {
        setOpciones(
            opciones.map((opcion, i) =>
                i === posicion
                    ? { ...opcion, [campo]: valor }
                    : opcion
            )
        );
    }

    // Agrega una nueva opción al formulario
    function agregarOpcion() {
        setOpciones([...opciones, { texto: "", costo: "" }]);
    }

    // Elimina una opción seleccionada
    function quitarOpcion(posicion) {
        setOpciones(opciones.filter((opcion, i) => i !== posicion));
    }

    // Procesa el formulario cuando se envía
    function enviarFormulario(evento) {
        evento.preventDefault(); // Evita recargar la página

        // Comprueba que exista un título
        if (titulo.trim() === "") {
            setError("Escribe la pregunta de la encuesta.");
            return;
        }

        // Elimina las opciones que no tienen texto
        const opcionesLlenas = opciones.filter(
            (opcion) => opcion.texto.trim() !== ""
        );

        // Comprueba que existan al menos dos opciones
        if (opcionesLlenas.length < 2) {
            setError("La encuesta necesita por lo menos dos opciones.");
            return;
        }

        // Comprueba que ningún costo sea negativo
        if (opcionesLlenas.some((opcion) => Number(opcion.costo) < 0)) {
            setError("El costo no puede ser negativo.");
            return;
        }

        // Crea el objeto con toda la información de la encuesta
        const encuesta = {
            id: nuevoId(),
            titulo: titulo.trim(),
            categoria: categoria,
            cerrada: false,
            ganadoraId: null,
            votantes: {},

            // Convierte las opciones del formulario en objetos
            opciones: opcionesLlenas.map((opcion, i) => ({
                id: i + 1,
                texto: opcion.texto.trim(),
                costo: opcion.costo === "" ? null : Number(opcion.costo),
                votos: 0
            }))
        };

        // Guarda la nueva encuesta en localStorage
        if (!guardar("encuestas", [...leer("encuestas"), encuesta])) {
            setError("No se pudo guardar la encuesta en este navegador.");
            return;
        }

        // Regresa a la página de encuestas
        navigate("/encuesta");
    }

    return (
        <main className="pagina pagina-angosta">

            {/* Título e indicaciones */}
            <div className="encabezado-pagina">
                <div>
                    <h1>Subir nueva encuesta</h1>
                    <p>Los estudiantes podrán votar una sola vez.</p>
                </div>
            </div>

            {/* Formulario para crear la encuesta */}
            <form className="tarjeta formulario" onSubmit={enviarFormulario} noValidate>

                {/* Campo de pregunta */}
                <div className="campo">
                    <label htmlFor="encuesta-titulo">Pregunta o título</label>
                    <input
                        id="encuesta-titulo"
                        type="text"
                        placeholder="¿Qué decoración prefieres?"
                        value={titulo}
                        onChange={(evento) => setTitulo(evento.target.value)}
                    />
                </div>

                {/* Selección de categoría */}
                <div className="campo">
                    <label htmlFor="encuesta-categoria">Categoría</label>
                    <select
                        id="encuesta-categoria"
                        value={categoria}
                        onChange={(evento) => setCategoria(evento.target.value)}
                    >
                        {CATEGORIAS.map((nombre) => (
                            <option key={nombre} value={nombre}>
                                {nombre}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Grupo de opciones de respuesta */}
                <fieldset className="encuesta-opciones">
                    <legend>Opciones</legend>

                    {opciones.map((opcion, i) => (
                        <div className="encuesta-opcion" key={i}>

                            {/* Campo para escribir la opción */}
                            <div className="campo">
                                <label htmlFor={"opcion-texto-" + i}>
                                    Opción {i + 1}
                                </label>

                                <input
                                    id={"opcion-texto-" + i}
                                    type="text"
                                    value={opcion.texto}
                                    onChange={(evento) =>
                                        cambiarOpcion(i, "texto", evento.target.value)
                                    }
                                />
                            </div>

                            {/* Campo para agregar el costo opcional */}
                            <div className="campo">
                                <label htmlFor={"opcion-costo-" + i}>
                                    Costo por persona
                                </label>

                                <input
                                    id={"opcion-costo-" + i}
                                    type="number"
                                    min="0"
                                    step="any"
                                    placeholder="Opcional"
                                    value={opcion.costo}
                                    onChange={(evento) =>
                                        cambiarOpcion(i, "costo", evento.target.value)
                                    }
                                />
                            </div>

                            {/* Botón para quitar una opción */}
                            <Boton
                                tipo="peligro"
                                funcion={() => quitarOpcion(i)}
                                deshabilitado={opciones.length <= 2}
                            >
                                Quitar
                            </Boton>
                        </div>
                    ))}

                    {/* Botón para agregar más opciones */}
                    <div>
                        <Boton tipo="secundario" funcion={agregarOpcion}>
                            <Plus size={18} />
                            Agregar opción
                        </Boton>
                    </div>
                </fieldset>

                {/* Muestra los errores del formulario */}
                {error && (
                    <p className="mensaje-estado error" role="alert">
                        {error}
                    </p>
                )}

                {/* Botones para publicar o cancelar */}
                <div className="acciones">
                    <Boton type="submit">Publicar encuesta</Boton>
                    <Link to="/encuesta" className="boton contorno">
                        Cancelar
                    </Link>
                </div>
            </form>
        </main>
    );
}

// Exporta el componente
export default NuevaEncuesta;