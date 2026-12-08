
import {
    API_GEOCODING,
    API_CLIMA
} from "../config.js";

// Buscar ciudades
export async function buscarCiudades(nombre) {
    const url = `${API_GEOCODING}?name=${encodeURIComponent(nombre)}&count=10&language=es&format=json`;

    try {
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Error al buscar la ciudad.");
        }

        const datos = await respuesta.json();

        return datos.results || [];

    } catch (error) {
        console.error("Error en buscarCiudades:", error);
        throw error;
    }
}

// Obtener clima
export async function obtenerClima(latitud, longitud) {
    const url = `${API_CLIMA}?latitude=${latitud}&longitude=${longitud}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=temperature_2m&past_days=1&forecast_days=1&timezone=auto`;

    try {
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Error al consultar el clima.");
        }

        return await respuesta.json();

    } catch (error) {
        console.error("Error en obtenerClima:", error);
        throw error;
    }
}
