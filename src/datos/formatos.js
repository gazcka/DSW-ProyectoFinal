// Funciones para mostrar dinero, fechas, horas y realizar cálculos

// Nombres abreviados de los meses
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

// Convierte una cantidad al formato de pesos mexicanos
export function formatoDinero(cantidad) {
    return Number(cantidad).toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN"
    });
}

// Convierte una fecha de formato AAAA-MM-DD a un formato más legible
export function formatoFecha(fecha) {
    const partes = fecha.split("-");
    return Number(partes[2]) + " " + MESES[Number(partes[1]) - 1] + " " + partes[0];
}

// Obtiene la fecha actual en formato AAAA-MM-DD
export function fechaDeHoy() {
    const hoy = new Date();

    // Agrega ceros cuando el mes o día tienen un solo dígito
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");

    return hoy.getFullYear() + "-" + mes + "-" + dia;
}

// Convierte una fecha y hora a un formato más corto
export function formatoHora(fechaIso) {
    const fecha = new Date(fechaIso);

    // Obtiene la hora y los minutos
    const hora = String(fecha.getHours()).padStart(2, "0");
    const minutos = String(fecha.getMinutes()).padStart(2, "0");

    return fecha.getDate() + " " + MESES[fecha.getMonth()] + ", " + hora + ":" + minutos;
}

// Devuelve solamente la hora y los minutos
export function soloHora(fechaIso) {
    const fecha = new Date(fechaIso);
    const hora = String(fecha.getHours()).padStart(2, "0");
    const minutos = String(fecha.getMinutes()).padStart(2, "0");

    return hora + ":" + minutos;
}

// Determina si un mensaje fue enviado hoy, ayer o en otra fecha
export function formatoDia(fechaIso) {
    const fecha = new Date(fechaIso);
    const hoy = new Date();
    const ayer = new Date();

    // Calcula la fecha del día anterior
    ayer.setDate(hoy.getDate() - 1);

    // Comprueba si corresponde al día actual
    if (fecha.toDateString() === hoy.toDateString()) {
        return "Hoy";
    }

    // Comprueba si corresponde al día anterior
    if (fecha.toDateString() === ayer.toDateString()) {
        return "Ayer";
    }

    // Si es otra fecha, muestra el día y el mes
    return fecha.getDate() + " " + MESES[fecha.getMonth()];
}

// Obtiene las iniciales de un nombre
export function iniciales(nombre) {

    // Divide el nombre en palabras y elimina los espacios vacíos
    const palabras = nombre.trim().split(" ").filter((palabra) => palabra !== "");

    // Si no hay nombre, devuelve un signo de interrogación
    if (palabras.length === 0) {
        return "?";
    }

    // Si solo hay una palabra, devuelve su primera letra
    if (palabras.length === 1) {
        return palabras[0][0].toUpperCase();
    }

    // Si hay dos o más palabras, utiliza las iniciales de las primeras dos
    return (palabras[0][0] + palabras[1][0]).toUpperCase();
}

// REGLA PARA CALCULAR LOS COSTOS
// Si el precio es por persona, se utiliza directamente.
// Si es por paquete, se divide entre todos los asistentes esperados.

// Calcula el costo que le corresponde a cada asistente
export function costoPorPersona(lugar, asistentes) {

    // Comprueba si el precio ya está establecido por persona
    if (lugar.tipoPrecio === "persona") {
        return lugar.precio;
    }

    // Divide el costo total del paquete entre los asistentes
    return lugar.precio / asistentes;
}

// Calcula el pago de un estudiante incluyendo sus invitados
export function pagoEstudiante(lugar, asistentes, invitados) {
    return costoPorPersona(lugar, asistentes) * (1 + invitados);
}

// Suma los votos de todas las opciones de una encuesta
export function totalVotos(encuesta) {
    let total = 0;

    // Recorre las opciones y acumula sus votos
    encuesta.opciones.forEach((opcion) => {
        total = total + opcion.votos;
    });

    return total;
}

// Encuentra la opción que tiene más votos
export function opcionMasVotada(encuesta) {
    let mejor = null;

    // Compara los votos de todas las opciones
    encuesta.opciones.forEach((opcion) => {

        // Solo considera opciones con votos
        // Si hay empate, conserva la primera opción encontrada
        if (opcion.votos > 0 && (mejor === null || opcion.votos > mejor.votos)) {
            mejor = opcion;
        }
    });

    // Devuelve la opción ganadora o null si nadie votó
    return mejor;
}