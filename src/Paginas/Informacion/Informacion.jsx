// Importa useState para manejar los datos y campos
import { useState } from "react";

// Importa el icono de avisos
import { Megaphone } from "lucide-react";

// Importa el botón personalizado
import Boton from "../../Componentes/Boton/Boton.jsx";

// Importa el componente que muestra cada aviso
import EspacioInformacion from "../../Componentes/espacioInformacion/espacioInformacion.jsx";

// Importa funciones de almacenamiento
import { leer, guardar, nuevoId } from "../../datos/almacenamiento.js";

// Importa funciones para manejar fechas
import { fechaDeHoy, formatoFecha } from "../../datos/formatos.js";

// Importa el contexto de sesión
import { useSesion } from "../../contexto/SesionContexto.js";

// Importa los estilos
import "./Informacion.css";

function Informacion() {
    // Obtiene los datos de la sesión actual
    const { sesion } = useSesion();

    // Comprueba si el usuario es administrador
    const esAdmin = sesion !== null && sesion.rol === "admin";

    // Recupera los avisos guardados
    const [avisos, setAvisos] = useState(() => leer("avisos"));

    // Estados de los campos para crear o editar avisos
    const [titulo, setTitulo] = useState("");
    const [fecha, setFecha] = useState(fechaDeHoy());
    const [texto, setTexto] = useState("");
    const [imagen, setImagen] = useState("");

    // Guarda el identificador del aviso que se está editando
    const [idEditando, setIdEditando] = useState(null);

    // Estado para mostrar errores
    const [error, setError] = useState("");

    // Ordena los avisos del más reciente al más antiguo
    const avisosOrdenados = [...avisos].sort(
        (a, b) => b.fecha.localeCompare(a.fecha)
    );

    // Limpia todos los campos del formulario
    function limpiarFormulario() {
        setTitulo("");
        setFecha(fechaDeHoy());
        setTexto("");
        setImagen("");
        setIdEditando(null);
        setError("");
    }

    // Guarda un aviso nuevo o actualiza uno existente
    function guardarAviso() {

        // Comprueba que los campos obligatorios estén completos
        if (titulo.trim() === "" || texto.trim() === "" || fecha === "") {
            setError("Escribe el título, la fecha y el texto del aviso.");
            return false;
        }

        // Crea el objeto con los datos del aviso
        const aviso = {
            id: idEditando === null ? nuevoId() : idEditando,
            titulo: titulo.trim(),
            fecha: fecha,
            texto: texto.trim(),
            imagen: imagen.trim()
        };

        let nuevosAvisos;

        // Si no se está editando, agrega un aviso nuevo
        if (idEditando === null) {
            nuevosAvisos = [...avisos, aviso];
        } else {
            // Si se está editando, reemplaza el aviso anterior
            nuevosAvisos = avisos.map((a) =>
                a.id === idEditando ? aviso : a
            );
        }

        // Comprueba que los datos se puedan guardar
        if (!guardar("avisos", nuevosAvisos)) {
            setError("No se pudo guardar el aviso en este navegador.");
            return false;
        }

        // Actualiza la lista y limpia el formulario
        setAvisos(nuevosAvisos);
        limpiarFormulario();

        return true;
    }

    // Coloca los datos de un aviso en el formulario para modificarlo
    function editarAviso(aviso) {
        setTitulo(aviso.titulo);
        setFecha(aviso.fecha);
        setTexto(aviso.texto);
        setImagen(aviso.imagen);
        setIdEditando(aviso.id);
        setError("");

        // Desplaza la pantalla hasta el formulario
        window.scrollTo(0, 0);
    }

    // Elimina un aviso de la lista
    function borrarAviso(aviso) {

        // Pide confirmación antes de eliminarlo
        if (!window.confirm('¿Borrar el aviso "' + aviso.titulo + '"?')) {
            return;
        }

        // Crea una lista sin el aviso seleccionado
        const nuevosAvisos = avisos.filter((a) => a.id !== aviso.id);

        // Guarda y actualiza los avisos
        guardar("avisos", nuevosAvisos);
        setAvisos(nuevosAvisos);

        // Si se estaba editando el aviso eliminado, limpia el formulario
        if (idEditando === aviso.id) {
            limpiarFormulario();
        }
    }

    return (
        <main className="pagina informacion">

            {/* Encabezado de la página */}
            <div className="encabezado-pagina">
                <div>
                    <h1>Información</h1>
                    <p>Avisos oficiales del comité organizador.</p>
                </div>
            </div>

            {/* Solo el comité puede publicar y editar avisos */}
            {esAdmin && (
                <section className="tarjeta informacion-formulario">

                    {/* Cambia el título según la acción */}
                    <h2>
                        {idEditando === null ? "Publicar aviso" : "Editar aviso"}
                    </h2>

                    <div className="formulario">

                        {/* Campos de título y fecha */}
                        <div className="fila-campos">

                            <div className="campo">
                                <label htmlFor="aviso-titulo">Título</label>
                                <input
                                    id="aviso-titulo"
                                    type="text"
                                    value={titulo}
                                    onChange={(evento) => setTitulo(evento.target.value)}
                                />
                            </div>

                            <div className="campo">
                                <label htmlFor="aviso-fecha">Fecha</label>
                                <input
                                    id="aviso-fecha"
                                    type="date"
                                    value={fecha}
                                    onChange={(evento) => setFecha(evento.target.value)}
                                />
                            </div>
                        </div>

                        {/* Campo para escribir el contenido */}
                        <div className="campo">
                            <label htmlFor="aviso-texto">Texto</label>
                            <textarea
                                id="aviso-texto"
                                value={texto}
                                onChange={(evento) => setTexto(evento.target.value)}
                            />
                        </div>

                        {/* Campo opcional para agregar una imagen */}
                        <div className="campo">
                            <label htmlFor="aviso-imagen">Imagen (opcional)</label>
                            <input
                                id="aviso-imagen"
                                type="url"
                                placeholder="https://..."
                                value={imagen}
                                onChange={(evento) => setImagen(evento.target.value)}
                            />
                            <small>Pega la dirección (URL) de una imagen.</small>
                        </div>

                        {/* Muestra los errores si existen */}
                        {error && (
                            <p className="mensaje-estado error" role="alert">
                                {error}
                            </p>
                        )}

                        {/* Botones para guardar o cancelar */}
                        <div className="acciones">
                            <Boton
                                funcion={guardarAviso}
                                conModal
                                titulo="¡Aviso guardado!"
                                mensaje="El aviso ya aparece en la lista de Información."
                            >
                                {idEditando === null ? "Publicar aviso" : "Guardar cambios"}
                            </Boton>

                            {/* Solo aparece al editar un aviso */}
                            {idEditando !== null && (
                                <Boton tipo="contorno" funcion={limpiarFormulario}>
                                    Cancelar
                                </Boton>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {/* Comprueba si existen avisos publicados */}
            {avisosOrdenados.length === 0 ? (
                <div className="tarjeta vacio">
                    <Megaphone size={32} />
                    <p>Todavía no hay avisos. Cuando el comité publique uno aparecerá aquí.</p>
                </div>
            ) : (

                /* Muestra todos los avisos ordenados */
                <div className="informacion-lista">
                    {avisosOrdenados.map((aviso) => (
                        <EspacioInformacion
                            key={aviso.id}
                            titulo={aviso.titulo}
                            subtitulo={formatoFecha(aviso.fecha)}
                            contenido={aviso.texto}
                            imagen={aviso.imagen}
                        >
                            {/* Los botones de administración solo aparecen al comité */}
                            {esAdmin && (
                                <>
                                    <Boton tipo="contorno chico" funcion={() => editarAviso(aviso)}>
                                        Editar
                                    </Boton>

                                    <Boton tipo="peligro chico" funcion={() => borrarAviso(aviso)}>
                                        Borrar
                                    </Boton>
                                </>
                            )}
                        </EspacioInformacion>
                    ))}
                </div>
            )}
        </main>
    );
}

// Exporta el componente
export default Informacion;
