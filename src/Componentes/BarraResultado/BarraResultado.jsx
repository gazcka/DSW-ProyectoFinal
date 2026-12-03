import "./BarraResultado.css"; // Importa los estilos de la barra

// Componente que muestra los resultados de una opción de encuesta
function BarraResultado({ texto, detalle, votos, total, destacada = false, children }) {

    // Calcula el porcentaje de votos y evita dividir entre cero
    const porcentaje = total === 0 ? 0 : Math.round((votos / total) * 100);

    return (
        // Agrega una clase dependiendo de si la opción está destacada
        <div className={destacada ? "barraResultado destacada" : "barraResultado"}>

            {/* Relleno visual que aumenta según el porcentaje obtenido */}
            <div className="barraResultado-relleno" style={{ width: porcentaje + "%" }}></div>

            {/* Contenedor de la información de resultados */}
            <div className="barraResultado-datos">

                {/* Muestra el nombre y detalle de la opción */}
                <span className="barraResultado-texto">
                    <span>
                        {texto}
                        {children} {/* Permite agregar contenido adicional */}
                    </span>

                    {/* Muestra el detalle solamente si existe */}
                    {detalle && <small>{detalle}</small>}
                </span>

                {/* Muestra el porcentaje y la cantidad de votos */}
                <span className="barraResultado-numeros">
                    <strong>{porcentaje}%</strong>
                    <small>{votos} {votos === 1 ? "voto" : "votos"}</small>
                </span>
            </div>
        </div>
    );
}

export default BarraResultado; // Exporta el componente