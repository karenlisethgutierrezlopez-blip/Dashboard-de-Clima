
import {
    buscarCiudades,
    obtenerClima
} from "../api/ClimaApi.js";

// Buscar ciudad
export async function buscarCiudad(nombre) {
    if (!nombre || nombre.trim().length < 2) {
        throw new Error("Escribe al menos 2 caracteres.");
    }

    const ciudades = await buscarCiudades(nombre.trim());

    if (ciudades.length === 0) {
        throw new Error("No se encontraron ciudades.");
    }

    return ciudades;
}

// Consultar clima
export async function consultarClima(ciudad) {
    const datos = await obtenerClima(
        ciudad.latitude,
        ciudad.longitude
    );

    if (!datos.current || !datos.hourly) {
        throw new Error("No se recibieron datos del clima.");
    }

    return {
        id: ciudad.id,
        ciudad: ciudad.name,
        region: ciudad.admin1 || "",
        pais: ciudad.country || "",
        latitud: ciudad.latitude,
        longitud: ciudad.longitude,
        temperatura: datos.current.temperature_2m,
        viento: datos.current.wind_speed_10m,
        humedad: datos.current.relative_humidity_2m,
        sensacion: datos.current.apparent_temperature,
        codigoClima: datos.current.weather_code,
        hora: datos.current.time,
        zonaHoraria: datos.timezone,
        temperaturas: datos.hourly.temperature_2m,
        horas: datos.hourly.time
    };
}