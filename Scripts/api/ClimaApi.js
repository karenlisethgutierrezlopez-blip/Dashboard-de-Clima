import { API_GEOCODING, API_CLIMA } from "../config.js";

export async function buscarCiudades(nombre) {
    const url =`${API_GEOCODING}?name=${encodeURIComponent(nombre)}&count=10&language=es&format=json`;

     const respuesta = await fetch(url);

     if (!respuesta.ok) {
        throw new Error("Error al buscar la ciudad");
     }

     const datos = await respuesta.json();

     return datos.results || [];
}

