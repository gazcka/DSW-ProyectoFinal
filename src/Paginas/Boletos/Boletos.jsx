import { useState } from "react";
import { Link } from "react-router-dom";
import { CircleCheck, Lock, Ticket } from "lucide-react";
import Boton from "../../Componentes/Boton/Boton.jsx";
import { leer, guardar, nuevoId } from "../../datos/almacenamiento.js";
import { ASISTENTES_ESPERADOS } from "../../datos/datosIniciales.js";
import { costoPorPersona, formatoDinero, formatoHora } from "../../datos/formatos.js";
import { useSesion } from "../../contexto/SesionContexto.js";
import "./Boletos.css";

function Boletos() {
    const { sesion } = useSesion();
    const esAdmin = sesion !== null && sesion.rol === "admin";

    const lugares = leer("lugares");
    // Estado de la venta: si está habilitada, con qué lugar y a qué precio
    const [venta, setVenta] = useState(() => leer("boletos"));
    const [compras, setCompras] = useState(() => leer("compras"));

    // Panel del comité: lugar que se va a aprobar
    const [lugarElegido, setLugarElegido] = useState(lugares.length > 0 ? String(lugares[0].id) : "");
    // Compra del estudiante
    const [invitados, setInvitados] = useState("0");
    const [comprobante, setComprobante] = useState(null);
    const [error, setError] = useState("");

    const lugarAprobar = lugares.find((lugar) => String(lugar.id) === lugarElegido);
    const misCompras = sesion ? compras.filter((compra) => compra.correo === sesion.correo) : [];

    // Boletos = el estudiante + sus invitados
    const numInvitados = Math.floor(Number(invitados));
    const cantidad = 1 + numInvitados;
    const total = venta.precioBoleto * cantidad;

    // Resumen para el comité
    let boletosVendidos = 0;
    let totalRecaudado = 0;
    compras.forEach((compra) => {
        boletosVendidos = boletosVendidos + compra.cantidad;
        totalRecaudado = totalRecaudado + compra.total;
    });

    // El comité aprueba la opción final y abre la venta
    function habilitarVenta() {
        if (!lugarAprobar) {
            return;
        }
        // El precio del boleto se guarda fijo para que no cambie después de aprobar
        const precio = Math.round(costoPorPersona(lugarAprobar, ASISTENTES_ESPERADOS) * 100) / 100;
        const nuevaVenta = {
            habilitada: true,
            lugarId: lugarAprobar.id,
            nombreLugar: lugarAprobar.nombre,
            precioBoleto: precio
        };
        guardar("boletos", nuevaVenta);
        setVenta(nuevaVenta);
    }

    function cerrarVenta() {
        if (!window.confirm("¿Cerrar la venta de boletos? Las compras ya hechas se conservan.")) {
            return;
        }
        const nuevaVenta = { ...venta, habilitada: false };
        guardar("boletos", nuevaVenta);
        setVenta(nuevaVenta);
    }

    // Registra la compra y muestra el comprobante
    function comprar(evento) {
        evento.preventDefault();

        if (Number.isNaN(numInvitados) || numInvitados < 0 || numInvitados > 10) {
            setError("Puedes llevar de 0 a 10 invitados.");
            return;
        }
        setError("");

        const id = nuevoId();
        const compra = {
            id: id,
            folio: "GC-" + String(id).slice(-6),
            nombre: sesion.nombre,
            correo: sesion.correo,
            lugar: venta.nombreLugar,
            cantidad: cantidad,
            precioBoleto: venta.precioBoleto,
            total: total,
            fecha: new Date().toISOString()
        };
        const nuevasCompras = [...compras, compra];
        if (!guardar("compras", nuevasCompras)) {
            setError("No se pudo guardar la compra en este navegador.");
            return;
        }
        setCompras(nuevasCompras);
        setComprobante(compra);
        setInvitados("0");
    }

    return (
        <main className="pagina boletos">
            <div className="encabezado-pagina">
                <div>
                    <h1>Boletos</h1>
                    <p>Cada boleto cubre a una persona: tú o uno de tus invitados.</p>
                </div>
            </div>

            {/* Panel del comité para aprobar la opción final */}
            {esAdmin && (
                <section className="tarjeta boletos-panel">
                    <h2>Panel del comité</h2>

                    {venta.habilitada ? (
                        <>
                            <p>
                                Opción aprobada: <strong>{venta.nombreLugar}</strong> ·{" "}
                                {formatoDinero(venta.precioBoleto)} por boleto.
                            </p>
                            <p className="texto-suave">
                                {boletosVendidos} {boletosVendidos === 1 ? "boleto vendido" : "boletos vendidos"} ·{" "}
                                {formatoDinero(totalRecaudado)} en total.
                            </p>
                            <div className="acciones">
                                <Boton tipo="peligro" funcion={cerrarVenta}>Cerrar venta de boletos</Boton>
                            </div>
                        </>
                    ) : lugares.length === 0 ? (
                        <p className="mensaje-estado">
                            Primero sube por lo menos un lugar en la sección <Link to="/lugares">Lugares</Link>.
                        </p>
                    ) : (
                        <>
                            <div className="campo">
                                <label htmlFor="boletos-lugar">Opción final aprobada</label>
                                <select
                                    id="boletos-lugar"
                                    value={lugarElegido}
                                    onChange={(evento) => setLugarElegido(evento.target.value)}
                                >
                                    {lugares.map((lugar) => (
                                        <option key={lugar.id} value={lugar.id}>{lugar.nombre}</option>
                                    ))}
                                </select>
                                <small>
                                    Revisa en <Link to="/encuesta">Encuestas</Link> cuál fue el lugar ganador antes de aprobar.
                                </small>
                            </div>
                            {lugarAprobar && (
                                <p>
                                    Precio del boleto:{" "}
                                    <strong>{formatoDinero(costoPorPersona(lugarAprobar, ASISTENTES_ESPERADOS))}</strong>{" "}
                                    <span className="texto-suave">
                                        (costo por persona de la cotización
                                        {lugarAprobar.tipoPrecio === "paquete" &&
                                            ", repartida entre " + ASISTENTES_ESPERADOS + " asistentes"}
                                        )
                                    </span>
                                </p>
                            )}
                            <div className="acciones">
                                <Boton funcion={habilitarVenta}>Aprobar y habilitar venta</Boton>
                            </div>
                        </>
                    )}
                </section>
            )}

            {/* Venta deshabilitada mientras el comité no apruebe */}
            {!venta.habilitada && (
                <section className="tarjeta vacio">
                    <Lock size={36} />
                    <h2>La venta todavía no está abierta</h2>
                    <p>
                        Los boletos se habilitan cuando el comité organizador apruebe la opción final.
                        Mientras tanto puedes <Link to="/encuesta">votar en las encuestas</Link>.
                    </p>
                </section>
            )}

            {venta.habilitada && (
                <section className="tarjeta boletos-compra">
                    <h2><Ticket size={22} /> Comprar boletos</h2>
                    <p>
                        Graduación en <strong>{venta.nombreLugar}</strong> ·{" "}
                        {formatoDinero(venta.precioBoleto)} por boleto.
                    </p>

                    {sesion ? (
                        <form className="formulario" onSubmit={comprar} noValidate>
                            <div className="campo">
                                <label htmlFor="boletos-invitados">¿Cuántos invitados llevas?</label>
                                <input
                                    id="boletos-invitados"
                                    type="number"
                                    min="0"
                                    max="10"
                                    value={invitados}
                                    onChange={(evento) => setInvitados(evento.target.value)}
                                />
                                <small>Tu boleto ya está contado. Máximo 10 invitados.</small>
                            </div>

                            {!Number.isNaN(numInvitados) && numInvitados >= 0 && (
                                <div className="boletos-total">
                                    <span>
                                        {cantidad} {cantidad === 1 ? "boleto" : "boletos"} × {formatoDinero(venta.precioBoleto)}
                                    </span>
                                    <strong>{formatoDinero(total)}</strong>
                                </div>
                            )}

                            {error && <p className="mensaje-estado error" role="alert">{error}</p>}

                            <div className="acciones">
                                <Boton type="submit">Comprar boletos</Boton>
                            </div>
                        </form>
                    ) : (
                        <p className="mensaje-estado">
                            <Lock size={18} />
                            <span>
                                <Link to="/iniciosesion" state={{ desde: "/boletos" }}>Inicia sesión</Link> para comprar tus boletos.
                            </span>
                        </p>
                    )}
                </section>
            )}

            {/* Comprobante de la compra que se acaba de hacer */}
            {comprobante && (
                <section className="tarjeta boletos-comprobante" role="status">
                    <h2><CircleCheck size={22} /> ¡Compra registrada!</h2>
                    <dl>
                        <div><dt>Folio</dt><dd>{comprobante.folio}</dd></div>
                        <div><dt>Nombre</dt><dd>{comprobante.nombre}</dd></div>
                        <div><dt>Lugar</dt><dd>{comprobante.lugar}</dd></div>
                        <div><dt>Boletos</dt><dd>{comprobante.cantidad}</dd></div>
                        <div><dt>Total</dt><dd>{formatoDinero(comprobante.total)}</dd></div>
                        <div><dt>Fecha</dt><dd>{formatoHora(comprobante.fecha)}</dd></div>
                    </dl>
                </section>
            )}

            {misCompras.length > 0 && (
                <section className="seccion">
                    <h2>Mis compras</h2>
                    <div className="tabla-contenedor">
                        <table>
                            <thead>
                                <tr>
                                    <th scope="col">Folio</th>
                                    <th scope="col">Fecha</th>
                                    <th scope="col">Lugar</th>
                                    <th scope="col">Boletos</th>
                                    <th scope="col">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {misCompras.map((compra) => (
                                    <tr key={compra.id}>
                                        <td>{compra.folio}</td>
                                        <td>{formatoHora(compra.fecha)}</td>
                                        <td>{compra.lugar}</td>
                                        <td>{compra.cantidad}</td>
                                        <td>{formatoDinero(compra.total)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            )}
        </main>
    );
}

export default Boletos;
