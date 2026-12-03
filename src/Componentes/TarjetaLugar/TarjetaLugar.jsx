// Importa useState para controlar el estado de la fotografía
import { useState } from "react";

// Importa iconos para mostrar información del lugar
import { ImageOff, MapPin, Users } from "lucide-react";

// Importa la cantidad de asistentes esperados
import { ASISTENTES_ESPERADOS } from "../../datos/datosIniciales.js";

// Importa funciones para calcular y mostrar precios
import { costoPorPersona, formatoDinero } from "../../datos/formatos.js";

// Importa los estilos de la tarjeta
import "./TarjetaLugar.css";

// Componente que muestra la información de una cotización
// children permite agregar botones u otros elementos al final
function TarjetaLugar({ lugar, children }) {

    // Indica si la fotografía no pudo cargarse
    const [fotoRota, setFotoRota] = useState(false);

    return (
        <article className="tarjetaLugar">

            {/* Si existe una foto y carga correctamente, la muestra */}
            {lugar.foto && !fotoRota ? (
                <img
                    src={lugar.foto}
                    alt={"Foto de " + lugar.nombre}
                    onError={() => setFotoRota(true)}
                />
            ) : (

                /* Si no hay foto, muestra un icono y un mensaje */
                <div className="tarjetaLugar-sinFoto">
                    <ImageOff size={32} />
                    Sin foto
                </div>
            )}

            <div className="tarjetaLugar-cuerpo">

                {/* Nombre del lugar */}
                <h3>{lugar.nombre}</h3>

                {/* Muestra la dirección solamente si existe */}
                {lugar.direccion && (
                    <p className="tarjetaLugar-dato">
                        <MapPin size={18} />
                        {lugar.direccion}
                    </p>
                )}

                {/* Muestra la capacidad del establecimiento */}
                <p className="tarjetaLugar-dato">
                    <Users size={18} />
                    Capacidad: {lugar.capacidad} personas
                </p>

                {/* Muestra la descripción si fue proporcionada */}
                {lugar.descripcion && <p className="tarjetaLugar-descripcion">{lugar.descripcion}</p>}

                {/* Sección de precios */}
                <div className="tarjetaLugar-precios">

                    <div>
                        {/* Indica si el precio corresponde a una persona o un paquete */}
                        <small>{lugar.tipoPrecio === "persona" ? "Precio por persona" : "Precio del paquete"}</small>

                        {/* Convierte el precio a formato de pesos mexicanos */}
                        <strong>{formatoDinero(lugar.precio)}</strong>
                    </div>

                    <div>
                        <small>Costo por persona*</small>

                        {/* Calcula cuánto pagaría cada asistente */}
                        <strong>{formatoDinero(costoPorPersona(lugar, ASISTENTES_ESPERADOS))}</strong>
                    </div>
                </div>

                {/* Lista de servicios incluidos en la cotización */}
                <div>
                    <small className="tarjetaLugar-titulo">Incluye</small>

                    {/* Si no hay servicios, muestra un mensaje */}
                    {lugar.incluye.length === 0 ? (
                        <p className="texto-suave">Solo la renta del lugar.</p>
                    ) : (

                        /* Recorre los servicios y los muestra como etiquetas */
                        <ul className="tarjetaLugar-incluye">
                            {lugar.incluye.map((servicio) => (
                                <li key={servicio} className="etiqueta">{servicio}</li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Permite agregar botones desde el componente que utiliza TarjetaLugar */}
                {children && <div className="acciones">{children}</div>}
            </div>
        </article>
    );
}

// Exporta el componente para utilizarlo en otras páginas
export default TarjetaLugar;