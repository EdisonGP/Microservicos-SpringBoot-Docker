import apiClient from './apiClient';

/**
 * Registra el resultado final de un partido de fútbol.
 * @param {Object} resultData - Marcador y detalles del partido.
 */
export const registerMatchResult = async (resultData) => {
    const response = await apiClient.post('/results', resultData);
    return response.data;
};

/**
 * Actualiza el resultado de un partido que ya ha sido registrado.
 * @param {number} id - ID del registro de resultado.
 * @param {Object} resultData - Nuevos datos del resultado.
 */
export const updateMatchResult = async (id, resultData) => {
    const response = await apiClient.put(`/results/${id}`, resultData);
    return response.data;
};

/**
 * Busca el resultado de un partido específico por su ID.
 * Si no existe (404), retorna null.
 * @param {number} matchId - ID del partido.
 */
export const getMatchResult = async (matchId) => {
    try {
        const response = await apiClient.get(`/results/match/${matchId}`);
        return response.data;
    } catch (error) {
        if(error.response && error.response.status === 404) return null;
        throw error;
    }
};

/**
 * Registra un evento ocurrido durante el partido (como goles o tarjetas).
 * @param {Object} eventData - Información detallada del evento.
 */
export const registerEvent = async (eventData) => {
    const response = await apiClient.post('/events', eventData);
    return response.data;
};

/**
 * Elimina un evento ocurrido durante el partido.
 * @param {number} eventId - ID del evento a eliminar.
 */
export const deleteEvent = async (eventId) => {
    const response = await apiClient.delete(`/events/${eventId}`);
    return response.data;
};

/**
 * Obtiene la cronología de eventos de un partido específico.
 * @param {number} matchId - ID del partido.
 */
export const getMatchEvents = async (matchId) => {
    const response = await apiClient.get(`/events/match/${matchId}`);
    return response.data;
};
