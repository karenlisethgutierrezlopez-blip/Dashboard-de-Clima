import {
    API_HISTORIAL,
    API_UNIDAD,
    MAX_HISTORIAL
} from "../config.js";

// Obtener historial
export function obtenerHistorial() {
    try {
        const historial = JSON.parse(
            localStorage.getItem(API_HISTORIAL)
        );

        return Array.isArray(historial) ? historial : [];

    } catch (error) {
        return [];
    }
}

// Guardar historial
export function guardarHistorial(ciudad) {
    let historial = obtenerHistorial();

    historial = historial.filter(
        item => item.id !== ciudad.id
    );

    historial.unshift(ciudad);

    historial = historial.slice(0, MAX_HISTORIAL);

    localStorage.setItem(
        API_HISTORIAL,
        JSON.stringify(historial)
    );
}

// Eliminar historial
export function eliminarHistorial(id) {
    const historial = obtenerHistorial().filter(
        ciudad => ciudad.id !== id
    );

    localStorage.setItem(
        API_HISTORIAL,
        JSON.stringify(historial)
    );
}

// Obtener unidad
export function obtenerUnidad() {
    try {
        const unidad = localStorage.getItem(API_UNIDAD);

        return unidad === "fahrenheit"
            ? "fahrenheit"
            : "celsius";

    } catch (error) {
        return "celsius";
    }
}

// Guardar unidad
export function guardarUnidad(unidad) {
    try {
        localStorage.setItem(API_UNIDAD, unidad);

    } catch (error) {
        console.error("No se pudo guardar la unidad.");
    }
}
