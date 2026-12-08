
import {
    buscarCiudad,
    consultarClima
} from "./services/ClimaService.js";

import {
    obtenerHistorial,
    guardarHistorial,
    eliminarHistorial,
    obtenerUnidad,
    guardarUnidad
} from "./utils/storage.js";

import {
    mostrarCiudades,
    mostrarClima,
    mostrarMensaje,
    limpiarMensaje,
    mostrarHistorial,
    establecerUnidad
} from "./ui/ClimaUI.js";

// Elementos del HTML
const formulario = document.getElementById("formbusqueda");
const inputCiudad = document.getElementById("nombreCiudad");
const botonBuscar = document.getElementById("btnbuscar");

// Crear selector de temperatura
const selectorUnidad = document.createElement("select");

selectorUnidad.id = "selectorUnidad";

selectorUnidad.innerHTML = `
    <option value="celsius">°C</option>
    <option value="fahrenheit">°F</option>
`;

formulario.appendChild(selectorUnidad);

// Cargar unidad guardada
selectorUnidad.value = obtenerUnidad();

establecerUnidad(selectorUnidad.value);

let climaActual = null;

// Cambiar unidad de temperatura
selectorUnidad.addEventListener("change", () => {
    guardarUnidad(selectorUnidad.value);

    establecerUnidad(selectorUnidad.value);

    if (climaActual) {
        mostrarClima(climaActual);
    }
});

// Buscar ciudad
formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nombre = inputCiudad.value.trim();

    if (nombre.length < 2) {
        mostrarMensaje("Escribe al menos 2 caracteres.");
        return;
    }

    botonBuscar.disabled = true;
    botonBuscar.textContent = "Buscando...";

    mostrarMensaje("Buscando ciudades...");

    try {
        const ciudades = await buscarCiudad(nombre);

        mostrarCiudades(ciudades, seleccionarCiudad);

        limpiarMensaje();

    } catch (error) {
        mostrarMensaje(error.message);

    } finally {
        botonBuscar.disabled = false;
        botonBuscar.textContent = "Buscar";
    }
});

// Seleccionar ciudad
async function seleccionarCiudad(ciudad) {
    botonBuscar.disabled = true;
    botonBuscar.textContent = "Cargando...";

    mostrarMensaje("Consultando información del clima...");

    try {
        const datos = await consultarClima(ciudad);

        climaActual = datos;

        mostrarClima(datos);

        guardarHistorial(ciudad);

        actualizarHistorial();

        limpiarMensaje();

    } catch (error) {
        console.error(error);

        mostrarMensaje(
            "No fue posible obtener el clima. Intenta de nuevo."
        );

    } finally {
        botonBuscar.disabled = false;
        botonBuscar.textContent = "Buscar";
    }
}

// Actualizar historial
function actualizarHistorial() {
    mostrarHistorial(
        obtenerHistorial(),
        seleccionarCiudad,
        (id) => {
            eliminarHistorial(id);
            actualizarHistorial();
        }
    );
}

// Mostrar historial al iniciar
actualizarHistorial();
