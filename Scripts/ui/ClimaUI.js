import {
    convertirTemperatura,
    obtenerDescripcion,
    calcularDiferencia
} from "../utils/climaUtils.js";

let unidad = "celsius";

// Establecer unidad
export function establecerUnidad(nuevaUnidad) {
    unidad = nuevaUnidad;
}

// Mostrar ciudades encontradas
export function mostrarCiudades(ciudades, seleccionarCiudad) {
    const resultados = document.getElementById("resultados");

    resultados.innerHTML = "";

    ciudades.forEach(ciudad => {
        const boton = document.createElement("button");

        boton.type = "button";

        boton.textContent =
            `${ciudad.name}, ${ciudad.admin1 || ""}, ${ciudad.country || ""}`;

        boton.addEventListener("click", () => {
            seleccionarCiudad(ciudad);
        });

        resultados.appendChild(boton);
    });
}

// Mostrar clima actual
export function mostrarClima(datos) {
    const informacion = document.getElementById("informacionClima");

    const temperatura = convertirTemperatura(
        datos.temperatura,
        unidad
    );

    const simbolo = unidad === "celsius" ? "°C" : "°F";

    informacion.innerHTML = `
        <h3>${datos.ciudad}</h3>
        <p>${datos.region}, ${datos.pais}</p>

        <h2>${temperatura.toFixed(1)} ${simbolo}</h2>

        <p>${obtenerDescripcion(datos.codigoClima)}</p>

        <p>Viento: ${datos.viento} km/h</p>

        <p>Humedad: ${datos.humedad}%</p>

        <p>
            Sensación térmica:
            ${convertirTemperatura(datos.sensacion, unidad).toFixed(1)}
            ${simbolo}
        </p>

        <p>Hora de la medición: ${datos.hora.slice(11, 16)}</p>
        <p>Zona horaria: ${datos.zonaHoraria}</p>
    `;

    mostrarComparacion(datos);
}

// Mostrar comparación de hace 24 horas
function mostrarComparacion(datos) {
    const contenedor = document.getElementById("temperaturaAnterior");
    
    if (!datos.horas || !datos.temperaturas) {
        contenedor.textContent =
            "No hay datos suficientes para comparar.";
        return;
    }

    // Buscar la hora actual en los datos horarios
    const horaActual = datos.hora.slice(0, 13);

    const indiceActual = datos.horas.findIndex(
        hora => hora.slice(0, 13) === horaActual
    );

    // Buscar el dato de hace 24 horas
    const indiceAnterior = indiceActual - 24;

    if (
        indiceActual === -1 ||
        indiceAnterior < 0 ||
        datos.temperaturas[indiceAnterior] == null
    ) {
        contenedor.textContent =
            "No hay datos suficientes para comparar.";
        return;
    }

    const temperaturaAnterior =
        datos.temperaturas[indiceAnterior];

    const diferencia = calcularDiferencia(
        datos.temperatura,
        temperaturaAnterior
    );

    const diferenciaConvertida = unidad === "fahrenheit"
        ? Math.abs(diferencia) * 9 / 5
        : Math.abs(diferencia);

    const simbolo = unidad === "celsius" ? "°C" : "°F";

    if (diferencia > 0) {
        contenedor.textContent =
            `La temperatura subió ${diferenciaConvertida.toFixed(1)} ${simbolo} respecto a hace 24 horas.`;

    } else if (diferencia < 0) {
        contenedor.textContent =
            `La temperatura bajó ${diferenciaConvertida.toFixed(1)} ${simbolo} respecto a hace 24 horas.`;

    } else {
        contenedor.textContent =
            "La temperatura se mantiene igual que hace 24 horas.";
    }
}

// Mostrar mensaje
export function mostrarMensaje(mensaje) {
    document.getElementById("mensaje").textContent = mensaje;
}

// Limpiar mensaje
export function limpiarMensaje() {
    document.getElementById("mensaje").textContent = "";
}

// Mostrar historial
export function mostrarHistorial(
    historial,
    seleccionarCiudad,
    eliminarCiudad
) {
    const lista = document.getElementById("listaHistorial");

    lista.innerHTML = "";

    historial.forEach(ciudad => {
        const elemento = document.createElement("div");

        const botonCiudad = document.createElement("button");

        botonCiudad.type = "button";

        botonCiudad.textContent =
            `${ciudad.name}, ${ciudad.country || ""}`;

        botonCiudad.addEventListener("click", () => {
            seleccionarCiudad(ciudad);
        });

        const botonEliminar = document.createElement("button");

        botonEliminar.type = "button";
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", () => {
            eliminarCiudad(ciudad.id);
        });

        elemento.appendChild(botonCiudad);
        elemento.appendChild(botonEliminar);

        lista.appendChild(elemento);
    });
}
