import { buscarCiudades, obtenerClima }  from "../api/ClimaApi";

export async function buscarCiudades (nombre) {
    if(!nombre || nombre.trim().length < 2) {
        throw new Error("Escriba al menos 2 caracteres.");
    }


    const ciudades = await buscarCiudades(nombre.trim());

    if(ciudades.length === 0) {
        throw new Error("No se encontraron ciudades.");
    }

    return ciudades;
}

export async function consultarClima(ciudad) {
    const datos = await obtenerClima(
        ciudad.latitude,
        ciudad.longitude
    );

    return {
        ciudad: ciudad.name,
        region: ciudad.admin1 || "",
        pais: ciudad.country || "",
        temperatura: datos.current.temperatura_2m,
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