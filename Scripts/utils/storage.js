import { API_HISTORIAL, API_UNIDAD, MAX_HISTORIAL } from "../config";

export function obtenerHistorial() {
    try {
        const historial = JSON.parse(localStorage.getItem(API_HISTORIAL));

        return Array.isArray(historial)? historial : [];
    } catch (error) {
        return [];
    }
}