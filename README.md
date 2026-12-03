# GraduaCedi

Plataforma para organizar la graduación del CEDI. Los estudiantes ven las propuestas
(lugar, comida, música, etc.) con sus costos, votan por su favorita y lo más votado de
cada categoría es lo que se contrata. La idea es que todo sea transparente: qué incluye
cada cotización y cuánto paga cada estudiante según sus invitados.

Es un prototipo escolar: no tiene servidor ni pagos reales. Todos los datos se guardan
en el `localStorage` del navegador.

## Tecnologías

- React 19 + Vite
- React Router 7
- lucide-react (íconos)

## Cómo instalar y correr

Se necesita tener instalado [Node.js](https://nodejs.org) (versión 20 o más nueva).

```bash
npm install     # instala las dependencias (solo la primera vez)
npm run dev     # abre la app en http://localhost:5173
```

Otros comandos:

```bash
npm run lint    # revisa el código con ESLint
npm run build   # genera la versión final en la carpeta dist
npm run preview # muestra la versión final ya construida
```

> Si la carpeta `node_modules` se copió desde otra computadora (por ejemplo de Windows
> a Mac) hay que borrarla y volver a correr `npm install`.

## Cuentas de prueba

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administrador (comité) | admin@cedi.mx | admin123 |
| Demo (puede probar todo) | demo@cedi.com | demo123 |
| Estudiante | Se crea en la página **Registro** | La que elijas |

## Roles

- **Estudiante:** se registra, ve la información, compara lugares, vota una vez en cada
  encuesta, usa el chat y compra boletos cuando la venta esté abierta.
- **Administrador (comité organizador):** publica, edita y borra avisos; sube lugares y
  encuestas; cierra encuestas; aprueba la opción final y habilita la venta de boletos.

## Secciones

| Sección | Ruta | Qué hace |
| --- | --- | --- |
| Inicio | `/` | Explica la app y muestra un resumen: qué va ganando en cada categoría, encuestas abiertas y estado de los boletos. |
| Información | `/informacion` | Avisos oficiales del comité. Solo el comité puede crear, editar y borrar. |
| Lugares | `/lugares` | Tarjetas de cada cotización, tabla comparativa y calculadora de cuánto pagaría cada estudiante. |
| Subir lugar | `/lugares/nuevo` | Formulario del comité para agregar una cotización. |
| Encuestas | `/encuesta` | Encuestas por categoría con resultados en barras. Un voto por estudiante, que puede cambiar mientras la encuesta siga abierta. El comité las cierra o las reabre. |
| Subir encuesta | `/encuesta/nueva` | Formulario del comité con opciones dinámicas y costo opcional. |
| Chat | `/chat` | Chat de la generación con nombre y hora de cada mensaje, separado por días. Cada quien puede borrar sus mensajes. |
| Boletos | `/boletos` | Compra simulada de boletos. Se habilita cuando el comité aprueba la opción final. |
| Inicio de sesión | `/iniciosesion` | Entra con una cuenta registrada o, con un clic, con la cuenta demo. |
| Registro | `/registro` | Crea una cuenta de estudiante. |

## Cómo se calculan los costos

- **Cotización por persona:** el costo por persona es el precio cotizado.
- **Cotización por paquete:** el costo por persona es el precio del paquete dividido
  entre los asistentes esperados (150 por defecto; en la calculadora se puede cambiar).
- **Lo que paga cada estudiante:** costo por persona × (1 + sus invitados).
- **Precio del boleto:** el costo por persona del lugar que aprobó el comité.

## Estructura del proyecto

```
src/
  App.jsx             Rutas de la app
  contexto/           Sesión del usuario (Context)
  datos/              Lectura y guardado en localStorage, datos de ejemplo y formatos
  Componentes/        Piezas reutilizables (Header, Boton, tarjetas, barra de resultados)
  Paginas/            Una carpeta por sección
public/imagenes/      Ilustraciones de los datos de ejemplo
```

## Reiniciar los datos

Para volver a los datos de ejemplo, abre las herramientas del navegador
(F12 → Aplicación → Almacenamiento local) y borra las claves que empiezan con
`graduacedi_`, o corre esto en la consola y recarga la página:

```js
Object.keys(localStorage)
  .filter((clave) => clave.startsWith("graduacedi_"))
  .forEach((clave) => localStorage.removeItem(clave));
```

## Limitaciones del prototipo

- Los datos viven en un solo navegador: lo que hace un usuario no lo ven los demás en
  otra computadora.
- Las contraseñas se guardan sin cifrar en `localStorage`. Sirve para la demostración,
  pero no para una app real.
- La compra de boletos es simulada: solo genera un comprobante en pantalla.
