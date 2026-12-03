// Datos de ejemplo que se muestran cuando se abre la aplicación por primera vez

// Categorías disponibles para crear encuestas
export const CATEGORIAS = [
    "Lugar",
    "Comida",
    "Música",
    "Decoración",
    "Fotografía",
    "Otro"
];

// Servicios que pueden incluir las cotizaciones de los lugares
export const SERVICIOS = [
    "Comida",
    "Bebidas",
    "Música / DJ",
    "Decoración",
    "Mobiliario",
    "Meseros",
    "Fotografía",
    "Estacionamiento"
];

// Cantidad de asistentes que se utiliza para calcular el costo por persona
export const ASISTENTES_ESPERADOS = 150;

// Cuenta de demostración con permisos de administrador
export const CUENTA_DEMO = {
    nombre: "Demo CEDI",
    correo: "demo@cedi.com",
    password: "demo123",
    grupo: "Demo",
    rol: "admin"
};

// Objeto principal que contiene toda la información inicial
export const DATOS_INICIALES = {

    // Usuarios registrados y cuentas del comité
    usuarios: [
        CUENTA_DEMO,
        {
            nombre: "Comité Organizador",
            correo: "admin@cedi.mx",
            password: "admin123",
            grupo: "Comité",
            rol: "admin"
        }
    ],

    // Indica que inicialmente no hay una sesión iniciada
    sesion: null,

    // Lugares disponibles para la graduación
    lugares: [
        {
            id: 1,
            nombre: "Terraza Los Laureles",
            direccion: "Av. Las Palmas 245, Centro",
            tipoPrecio: "paquete",
            precio: 180000,
            capacidad: 200,
            incluye: ["Comida", "Bebidas", "Mobiliario", "Meseros", "Estacionamiento"],
            foto: "/imagenes/image.png",
            descripcion: "Terraza al aire libre con vista a la ciudad y pista de baile."
        },
        {
            id: 2,
            nombre: "Salón Real del Valle",
            direccion: "Blvd. Universidad 1020",
            tipoPrecio: "persona",
            precio: 1350,
            capacidad: 250,
            incluye: ["Comida", "Bebidas", "Música / DJ", "Decoración", "Mobiliario", "Meseros"],
            foto: "/imagenes/salon.jpg",
            descripcion: "Salón cerrado con aire acondicionado, DJ e iluminación incluidos."
        },
        {
            id: 3,
            nombre: "Jardín Hacienda San Miguel",
            direccion: "Carretera Nacional km 12",
            tipoPrecio: "paquete",
            precio: 141000,
            capacidad: 180,
            incluye: ["Música / DJ", "Decoración", "Mobiliario", "Estacionamiento"],
            foto: "/imagenes/hacienda.webp",
            descripcion: "Jardín con carpa y áreas verdes. La comida se contrata aparte."
        }
    ],

    // Encuestas de ejemplo con sus respectivas opciones y votos
    encuestas: [
        {
            id: 1,
            titulo: "¿En qué lugar hacemos la graduación?",
            categoria: "Lugar",
            cerrada: false,
            ganadoraId: null,
            votantes: {},
            opciones: [
                { id: 1, texto: "Terraza Los Laureles", costo: 1200, votos: 18 },
                { id: 2, texto: "Salón Real del Valle", costo: 1350, votos: 24 },
                { id: 3, texto: "Jardín Hacienda San Miguel", costo: 940, votos: 11 }
            ]
        },
        {
            id: 2,
            titulo: "¿Qué menú prefieres para la cena?",
            categoria: "Comida",
            cerrada: false,
            ganadoraId: null,
            votantes: {},
            opciones: [
                { id: 1, texto: "Taquiza", costo: 180, votos: 15 },
                { id: 2, texto: "Banquete de tres tiempos", costo: 320, votos: 9 },
                { id: 3, texto: "Buffet internacional", costo: 260, votos: 20 }
            ]
        },
        {
            id: 3,
            titulo: "¿Qué música quieres en la fiesta?",
            categoria: "Música",
            cerrada: true,
            ganadoraId: 3,
            votantes: {},
            opciones: [
                { id: 1, texto: "DJ", costo: 60, votos: 14 },
                { id: 2, texto: "Banda en vivo", costo: 150, votos: 8 },
                { id: 3, texto: "DJ + grupo versátil", costo: 120, votos: 27 }
            ]
        }
    ],

    // Avisos y comunicados publicados por el comité
    avisos: [
        {
            id: 1,
            titulo: "¡Bienvenidos a GraduaCedi!",
            fecha: "2026-11-10",
            texto: "Aquí vamos a publicar todo lo relacionado con la graduación: cotizaciones, encuestas y fechas importantes. Revisa cada sección y participa en las votaciones.",
            imagen: "/imagenes/aviso.svg"
        },
        {
            id: 2,
            titulo: "Las encuestas cierran el 5 de diciembre",
            fecha: "2026-11-18",
            texto: "Tienes hasta el 5 de diciembre para votar por el lugar y el menú. La opción más votada de cada categoría será la que se contrate.",
            imagen: ""
        }
    ],

    // Mensajes de ejemplo para la comunicación entre estudiantes y comité
    mensajes: [
        {
            id: 1,
            texto: "¡Hola a todos! Ya pueden votar en las encuestas.",
            usuario: "Comité Organizador",
            correo: "admin@cedi.mx",
            rol: "admin",
            hora: "2026-11-18T10:15:00"
        },
        {
            id: 2,
            texto: "¡Qué emoción! Yo ya voté por el salón 🎉",
            usuario: "Mariana Ríos",
            correo: "mariana@cedi.com",
            hora: "2026-11-18T10:32:00"
        },
        {
            id: 3,
            texto: "¿Alguien sabe si la terraza tiene techo por si llueve?",
            usuario: "Diego Herrera",
            correo: "diego@cedi.com",
            hora: "2026-11-18T11:04:00"
        },
        {
            id: 4,
            texto: "Sí tiene una parte techada, viene en la sección de Lugares.",
            usuario: "Mariana Ríos",
            correo: "mariana@cedi.com",
            hora: "2026-11-18T11:09:00"
        },
        {
            id: 5,
            texto: "Recuerden que cada quien puede llevar invitados 🙌",
            usuario: "Comité Organizador",
            correo: "admin@cedi.mx",
            rol: "admin",
            hora: "2026-11-20T09:40:00"
        },
        {
            id: 6,
            texto: "Usen la calculadora de Lugares para ver cuánto les toca pagar.",
            usuario: "Comité Organizador",
            correo: "admin@cedi.mx",
            rol: "admin",
            hora: "2026-11-20T09:41:00"
        },
        {
            id: 7,
            texto: "Perfecto, yo llevo a mis papás 🙌",
            usuario: "Diego Herrera",
            correo: "diego@cedi.com",
            hora: "2026-11-20T12:18:00"
        }
    ],

    // Configuración inicial de la venta de boletos
    // Comienza deshabilitada hasta que el comité apruebe un lugar
    boletos: {
        habilitada: false,
        lugarId: null,
        nombreLugar: "",
        precioBoleto: 0
    },

    // Lista inicialmente vacía donde se guardarán las compras
    compras: []
};