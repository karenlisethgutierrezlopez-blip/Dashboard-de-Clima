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

