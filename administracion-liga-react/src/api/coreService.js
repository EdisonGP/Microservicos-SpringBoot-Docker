import apiClient from './apiClient';

/**
 * Obtiene la lista completa de equipos registrados en la liga.
 */
export const getTeams = async () => {
    const response = await apiClient.get('/teams');
    return response.data;
};

/**
 * Obtiene la lista completa de todos los jugadores registrados.
 */
export const getPlayers = async () => {
    const response = await apiClient.get('/players');
    return response.data;
};

/**
 * Crea un nuevo equipo en el sistema.
 * @param {Object} teamData - Datos del equipo (nombre, ciudad, etc.)
 */
export const createTeam = async (teamData) => {
    const response = await apiClient.post('/teams', teamData);
    return response.data;
};

/**
 * Actualiza la información de un equipo existente.
 * @param {number} id - ID del equipo a actualizar.
 * @param {Object} teamData - Nuevos datos del equipo.
 */
export const updateTeam = async (id, teamData) => {
    const response = await apiClient.put(`/teams/${id}`, teamData);
    return response.data;
};

/**
 * Elimina un equipo del sistema.
 * @param {number} id - ID del equipo a eliminar.
 */
export const deleteTeam = async (id) => {
    const response = await apiClient.delete(`/teams/${id}`);
    return response.data;
};

/**
 * Obtiene la lista de jugadores pertenecientes a un equipo específico.
 * @param {number} teamId - ID del equipo.
 */
// Force rebuild
export const getPlayersByTeam = async (teamId) => {
    const response = await apiClient.get(`/teams/${teamId}/players`);
    return response.data;
};

/**
 * Registra un nuevo jugador y lo asigna a un equipo.
 * @param {number} teamId - ID del equipo al que pertenecerá.
 * @param {Object} playerData - Información del jugador.
 */
export const createPlayer = async (teamId, playerData) => {
    const response = await apiClient.post(`/teams/${teamId}/players`, playerData);
    return response.data;
};

/**
 * Genera el calendario de partidos (fixture) de forma automática.
 */
export const generateFixture = async () => {
    const response = await apiClient.post('/matches/generate-fixture');
    return response.data;
};

/**
 * Obtiene todos los partidos programados en la liga.
 */
export const getMatches = async () => {
    const response = await apiClient.get('/matches');
    return response.data;
};

/**
 * Actualiza un jugador existente.
 * @param {number} playerId - ID del jugador.
 * @param {Object} playerData - Nuevos datos del jugador.
 */
export const updatePlayer = async (playerId, playerData) => {
    const response = await apiClient.put(`/players/${playerId}`, playerData);
    return response.data;
};

/**
 * Elimina un jugador del sistema.
 * @param {number} playerId - ID del jugador.
 */
export const deletePlayer = async (playerId) => {
    const response = await apiClient.delete(`/players/${playerId}`);
    return response.data;
};

/**
 * Obtiene la lista completa de árbitros.
 */
export const getReferees = async () => {
    const response = await apiClient.get('/referees');
    return response.data;
};

/**
 * Crea un nuevo árbitro.
 * @param {Object} refereeData - Datos del árbitro (nombre).
 */
export const createReferee = async (refereeData) => {
    const response = await apiClient.post('/referees', refereeData);
    return response.data;
};

/**
 * Actualiza un árbitro existente.
 * @param {number} id - ID del árbitro.
 * @param {Object} refereeData - Nuevos datos del árbitro.
 */
export const updateReferee = async (id, refereeData) => {
    const response = await apiClient.put(`/referees/${id}`, refereeData);
    return response.data;
};

/**
 * Elimina un árbitro del sistema.
 * @param {number} id - ID del árbitro.
 */
export const deleteReferee = async (id) => {
    const response = await apiClient.delete(`/referees/${id}`);
    return response.data;
};
